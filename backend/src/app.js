const express = require('express');
const cors = require('cors');
const { config } = require('./config/env');
const apiRoutes = require('./routes');

const app = express();

app.use(cors({ origin: config.frontendUrl }));
app.use(express.json({ limit: '1mb' }));
app.use('/api', apiRoutes);

app.use((error, _req, res, _next) => {
  const status = error.status || 500;
  res.status(status).json({ message: error.message || 'Internal server error' });
});

module.exports = app;
