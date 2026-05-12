const http = require('http');
const url = require('url');

const conversionRates = {
  usd: 1500,
  eur: 1700,
  cny: 2000,
};

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url.startsWith('/convert')) {
    const parsedUrl = url.parse(req.url, true);
    const query = parsedUrl.query;

    const amount = parseFloat(query.amount);
    const currency = query.currency;

    // Validation
    if (!query.amount || isNaN(amount)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Invalid or missing amount' }));
      return;
    }

    if (!currency || !['usd', 'eur', 'cny'].includes(currency.toLowerCase())) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Invalid or missing currency. Supported: usd, eur, cny' }));
      return;
    }

    const convertedAmount = amount * conversionRates[currency.toLowerCase()];

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      input: {
        amount: amount,
        currency: currency.toLowerCase()
      },
      convertedAmount: convertedAmount,
      unit: 'RWF'
    }));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Endpoint not found' }));
  }
});

const PORT = 2000;
server.listen(PORT, () => {
  console.log(`HTTP Server running on port ${PORT}`);
});