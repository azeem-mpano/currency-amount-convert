const express = require('express');
const { validateConversion } = require('./validation');

const app = express();

// Middleware to parse JSON (though not needed for query params)
app.use(express.json());

// Route with validation middleware
app.get('/convert', validateConversion, (req, res) => {
  const { amount, currency, convertedAmount } = req.conversionData;

  res.json({
    input: {
      amount: amount,
      currency: currency
    },
    convertedAmount: convertedAmount,
    unit: 'RWF'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

const PORT = 2000;
app.listen(PORT, () => {
  console.log(`Express Server running on port ${PORT}`);
});