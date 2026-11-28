const crypto = require('crypto');

function genKey() {
  const seg = () => crypto.randomBytes(2).toString('hex').toUpperCase();
  return `ARZ-${seg()}-${seg()}-${seg()}`;
}

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') return { statusCode: 200, headers, body: '' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers, body: '{}' };

  let body;
  try { body = JSON.parse(event.body); }
  catch { return { statusCode: 400, headers, body: JSON.stringify({ error: 'bad json' }) }; }

  const ACCESS_KEY = process.env.ACCESS_KEY || "190912";
  const { mode, access_key, ad_token } = body;

  if (mode === 'direct') {
    if (access_key !== ACCESS_KEY) {
      return { statusCode: 403, headers, body: JSON.stringify({ error: 'akses ditolak' }) };
    }
    return { statusCode: 200, headers, body: JSON.stringify({ key: genKey() }) };
  }

  if (mode === 'ad') {
    if (!ad_token || ad_token.length < 8) {
      return { statusCode: 403, headers, body: JSON.stringify({ error: 'iklan belum selesai' }) };
    }
    return { statusCode: 200, headers, body: JSON.stringify({ key: genKey() }) };
  }

  return { statusCode: 400, headers, body: JSON.stringify({ error: 'mode tidak dikenal' }) };
};
