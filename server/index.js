/**
 * PinboardU API – single entry point. Stub routes for Phase 1.
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173', credentials: true }));

// Webhook must get raw body for Svix; all other routes get JSON
app.use('/api/webhooks/clerk', express.raw({ type: 'application/json' }));
app.use((req, res, next) => {
  if (req.path === '/api/webhooks/clerk') return next();
  express.json()(req, res, next);
});

// Stub routes
app.get('/api/jobs', (req, res) => {
  res.json({ jobs: [], message: 'Stub: GET /api/jobs' });
});

app.post('/api/jobs', (req, res) => {
  res.status(201).json({ id: 'stub', message: 'Stub: POST /api/jobs' });
});

app.post('/api/apply/:jobId', (req, res) => {
  res.status(201).json({ message: 'Stub: POST /api/apply/:jobId', jobId: req.params.jobId });
});

app.get('/api/applications/:studentId', (req, res) => {
  res.json({ applications: [], message: 'Stub: GET /api/applications/:studentId', studentId: req.params.studentId });
});

app.get('/api/applicants/:jobId', (req, res) => {
  res.json({ applicants: [], message: 'Stub: GET /api/applicants/:jobId', jobId: req.params.jobId });
});

app.post('/api/webhooks/clerk', (req, res) => {
  // Stub: real implementation would verify with Svix and @clerk/clerk-sdk-node
  res.status(200).json({ received: true });
});

app.listen(PORT, () => {
  console.log(`PinboardU API on http://localhost:${PORT}`);
});
