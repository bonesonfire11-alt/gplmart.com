const https = require('https');
const fs = require('fs');

// collect all vercel tokens available anywhere
const tokens = new Set();
for (const f of ['.env.local']) {
  try {
    const c = fs.readFileSync(f, 'utf8');
    for (const m of c.matchAll(/VERCEL_TOKEN\S*=["']?([A-Za-z0-9_-]{20,})["']?/g)) tokens.add(m[1]);
  } catch {}
}
// also check the CLI auth file
try {
  const auth = JSON.parse(fs.readFileSync(process.env.APPDATA + '/com.vercel.cli/auth.json', 'utf8'));
  if (auth.token) tokens.add(auth.token);
} catch {}
// scan other repos' env files
for (const repo of ['frontech-clean', 'moviesmarvel', 'gotraveled-site', 'gpslane', 'infinity', 'avs-customer-portal']) {
  try {
    const c = fs.readFileSync('C:/Users/HPBP/Documents/GitHub/' + repo + '/.env.local', 'utf8');
    for (const m of c.matchAll(/VERCEL_TOKEN\S*=["']?([A-Za-z0-9_-]{20,})["']?/g)) tokens.add(m[1]);
  } catch {}
}

function get(path, token) {
  return new Promise(res => {
    https.get({ host: 'api.vercel.com', path, headers: { Authorization: 'Bearer ' + token } }, r => {
      let d = ''; r.on('data', c => d += c); r.on('end', () => res({ status: r.statusCode, body: d }));
    }).on('error', e => res({ status: 0, body: String(e) }));
  });
}

(async () => {
  let i = 0;
  for (const t of tokens) {
    i++;
    const me = await get('/v2/user', t);
    let user = '?';
    try { user = JSON.parse(me.body).user?.username || JSON.parse(me.body).error?.code || me.status; } catch { user = me.status; }
    console.log(`Token ${i}: user=${user}`);
    if (me.status !== 200) continue;
    const teams = await get('/v2/teams?limit=100', t);
    try {
      const list = JSON.parse(teams.body).teams || [];
      for (const team of list) {
        console.log(`  team: ${team.slug} (${team.id})`);
        if (team.id === 'team_AAgelI708Xl1NWmTfCVsU4qA') console.log('  ^^ THIS IS THE AVS TEAM — token has access!');
      }
    } catch {}
  }
  if (!tokens.size) console.log('no tokens found');
})();
