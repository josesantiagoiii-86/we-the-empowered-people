export const config = {
  runtime: 'edge',
};

export default async function handler(request) {
  const { searchParams } = new URL(request.url);
  const address = searchParams.get('address');

  if (!address) {
    return new Response(JSON.stringify({ error: 'Address parameter is required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const apiToken = process.env.FIVECALLS_API_TOKEN;

  if (!apiToken) {
    return new Response(
      JSON.stringify({ error: 'API token not configured. Add FIVECALLS_API_TOKEN to your Vercel environment variables.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    // 5 Calls API: supports full address, zip, zip+4, lat/lng
    const url = `https://api.5calls.org/v1/representatives?location=${encodeURIComponent(address)}`;
    const response = await fetch(url, {
      headers: {
        'X-5Calls-Token': apiToken,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      return new Response(
        JSON.stringify({ error: `Representative lookup failed: ${response.status}` }),
        { status: response.status, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const representatives = data.representatives || [];

    const reps = {
      federal: [],
      state: [],
      local: [],
    };

    representatives.forEach((rep) => {
      const level = classifyRep(rep);
      const email = extractEmail(rep);
      const phone = extractPhone(rep);
      const party = parseParty(rep.party);

      reps[level].push({
        name: rep.name || '',
        title: rep.area || rep.reason || '',
        party,
        email,
        phone,
        photoUrl: rep.photoURL || '',
      });
    });

    return new Response(JSON.stringify(reps), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 's-maxage=3600, stale-while-revalidate',
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: 'Failed to fetch representatives. Please try again.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

function classifyRep(rep) {
  const area = (rep.area || '').toLowerCase();
  const reason = (rep.reason || '').toLowerCase();

  // Federal
  if (
    area.includes('united states') ||
    area.includes('u.s.') ||
    reason.includes('house') ||
    reason.includes('senate') ||
    reason.includes('congress')
  ) {
    return 'federal';
  }

  // State
  if (
    area.includes('governor') ||
    area.includes('secretary of state') ||
    area.includes('attorney general') ||
    reason.includes('governor') ||
    reason.includes('secretary') ||
    reason.includes('attorney general') ||
    reason.includes('state')
  ) {
    return 'state';
  }

  // Check by field names from 5 Calls
  const field = (rep.field || '').toLowerCase();
  if (field === 'house' || field === 'senate') return 'federal';
  if (field === 'governor' || field === 'secretaryofstate' || field === 'attorneygeneral') return 'state';

  return 'local';
}

function extractEmail(rep) {
  // 5 Calls may include contact info in various fields
  if (rep.email) return rep.email;
  if (rep.contactForm) return rep.contactForm;
  // Check offices for email
  if (rep.offices) {
    for (const office of rep.offices) {
      if (office.email) return office.email;
    }
  }
  return '';
}

function extractPhone(rep) {
  if (rep.phone) return rep.phone;
  if (rep.offices && rep.offices.length > 0) {
    return rep.offices[0].phone || '';
  }
  return '';
}

function parseParty(partyStr) {
  if (!partyStr) return 'NP';
  const p = partyStr.toLowerCase();
  if (p.includes('democrat') || p === 'd') return 'D';
  if (p.includes('republican') || p === 'r') return 'R';
  if (p.includes('libertarian') || p === 'l') return 'L';
  if (p.includes('green') || p === 'g') return 'G';
  if (p.includes('independent') || p === 'i') return 'I';
  if (p.includes('nonpartisan') || p.includes('non-partisan')) return 'NP';
  return 'NP';
}
