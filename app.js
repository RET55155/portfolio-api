const express = require('express');
const logger = require('./middleware/logger');
const profileRoutes = require('./routes/profileRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(logger);

app.use('/api/profiles', profileRoutes);

app.get('/api/test-error', (req, res) => {
  throw new Error('Test error');
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.message);

  if (err.status === 400) {
    return res.status(400).json({ error: 'Invalid request data' });
  }

  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
