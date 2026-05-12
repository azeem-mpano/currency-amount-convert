const conversionRates = {
  usd: 1500,
  eur: 1700,
  cny: 2000,
};

function validateConversion(req, res, next) {
  const { amount, currency } = req.query;

  if (!amount || isNaN(parseFloat(amount))) {
    return res.status(400).json({ error: 'Invalid or missing amount' });
  }

  if (!currency || !['usd', 'eur', 'cny'].includes(currency.toLowerCase())) {
    return res.status(400).json({ error: 'Invalid or missing currency. Supported: usd, eur, cny' });
  }

  // Attach parsed values
  req.conversionData = {
    amount: parseFloat(amount),
    currency: currency.toLowerCase(),
    convertedAmount: parseFloat(amount) * conversionRates[currency.toLowerCase()]
  };

  next();
}

module.exports = { validateConversion, conversionRates };