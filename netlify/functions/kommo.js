exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  };
  if (event.httpMethod === 'OPTIONS') return { statusCode: 200, headers, body: '' };
  const { domain, token, path } = event.queryStringParameters || {};
  if (!domain || !token || !path) return { statusCode: 400, headers, body: JSON.stringify({ error: 'Parâmetros ausentes' }) };
  try {
    const response = await fetch(`https://${domain}.kommo.com/api/v4${path}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await response.json();
    return { statusCode: response.status, headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify(data) };
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) };
  }
};
