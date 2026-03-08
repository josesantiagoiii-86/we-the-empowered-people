export default async function handler(req, res) {
  // Only allow GET requests
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { address } = req.query;

  if (!address) {
    return res.status(400).json({ error: 'Address parameter is required' });
  }

  const apiKey = process.env.GOOGLE_CIVIC_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured. Add GOOGLE_CIVIC_API_KEY to your Vercel environment variables.' });
  }

  try {
    const url = `https://www.googleapis.com/civicinfo/v2/representatives?key=${apiKey}&address=${encodeURIComponent(address)}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      return res.status(data.error.code || 400).json({
        error: data.error.message || 'Failed to look up representatives',
      });
    }

    // Transform the Google API response into our app's format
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

    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate');

    return res.status(200).json(reps);
  } catch (err) {
    console.error('Civic API error:', err);
    return res.status(500).json({ error: 'Failed to fetch representatives' });
  }
}

function classifyLevel(office) {
  const levels = office.levels || [];
  const roles = office.roles || [];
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

  // Fallback: guess from office name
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
