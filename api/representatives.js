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

  const apiKey = process.env.GOOGLE_CIVIC_API_KEY;

  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: 'API key not configured. Add GOOGLE_CIVIC_API_KEY to your Vercel environment variables.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const url = `https://www.googleapis.com/civicinfo/v2/representatives?key=${apiKey}&address=${encodeURIComponent(address)}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      return new Response(
        JSON.stringify({ error: data.error.message || 'Failed to look up representatives' }),
        { status: data.error.code || 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const officials = data.officials || [];
    const offices = data.offices || [];

    const reps = {
      federal: [],
      state: [],
      local: [],
    };

    offices.forEach((office) => {
      const level = classifyLevel(office);
      const indices = office.officialIndices || [];

      indices.forEach((idx) => {
        const official = officials[idx];
        if (!official) return;

        const email = (official.emails && official.emails[0]) || '';
        const phone = (official.phones && official.phones[0]) || '';
        const party = parseParty(official.party);
        const photoUrl = official.photoUrl || '';

        reps[level].push({
          name: official.name,
          title: office.name,
          party,
          email,
          phone,
          photoUrl,
        });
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

function classifyLevel(office) {
  const levels = office.levels || [];
  const name = (office.name || '').toLowerCase();

  if (levels.includes('country') || levels.includes('national')) return 'federal';
  if (levels.includes('administrativeArea1') || levels.includes('regional')) return 'state';
  if (
    levels.includes('administrativeArea2') ||
    levels.includes('locality') ||
    levels.includes('subLocality1') ||
    levels.includes('subLocality2')
  )
    return 'local';

  if (
    name.includes('u.s. senator') ||
    name.includes('u.s. representative') ||
    name.includes('president') ||
    name.includes('vice president')
  )
    return 'federal';
  if (name.includes('governor') || name.includes('state ')) return 'state';

  return 'local';
}

function parseParty(partyStr) {
  if (!partyStr) return 'NP';
  const p = partyStr.toLowerCase();
  if (p.includes('democrat')) return 'D';
  if (p.includes('republican')) return 'R';
  if (p.includes('libertarian')) return 'L';
  if (p.includes('green')) return 'G';
  if (p.includes('independent')) return 'I';
  if (p.includes('nonpartisan') || p.includes('non-partisan')) return 'NP';
  return 'NP';
}
