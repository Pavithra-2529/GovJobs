/**
 * GovJobs India — Government Job Portal
 * Express Server
 * Run: node server.js
 * Visit: http://localhost:3000
 */

const express = require('express');
const path    = require('path');
const fs      = require('fs');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Serve static files ─────────────────────────
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// ── Security: Only allow official gov domains ──
const ALLOWED_DOMAINS = [
  'gov.in', 'nic.in', 'ssc.gov.in', 'upsc.gov.in',
  'tnpsc.gov.in', 'indianrailways.gov.in', 'ibps.in',
  'sbi.co.in', 'rbi.org.in', 'uidai.gov.in'
];

function isOfficialUrl(url) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    return ALLOWED_DOMAINS.some(d => host === d || host.endsWith('.' + d));
  } catch {
    return false;
  }
}

// ── API: Get all jobs ──────────────────────────
app.get('/api/jobs', (req, res) => {
  try {
    const dataPath = path.join(__dirname, 'data', 'jobs.json');
    const raw = fs.readFileSync(dataPath, 'utf-8');
    const jobs = JSON.parse(raw);

    // Filter out any jobs with unofficial links (safety net)
    const verified = jobs.filter(j => isOfficialUrl(j.applyLink));

    res.json(verified);
  } catch (err) {
    console.error('Error reading jobs:', err);
    res.status(500).json({ error: 'Failed to load job data' });
  }
});

// ── API: Validate a URL ────────────────────────
app.get('/api/validate-url', (req, res) => {
  const { url } = req.query;
  if (!url) return res.status(400).json({ valid: false, reason: 'No URL provided' });
  const valid = isOfficialUrl(url);
  res.json({ valid, reason: valid ? 'Verified official domain' : 'Not an official government domain' });
});

// ── Catch-all: serve index.html ────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Start server ───────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('  ╔═══════════════════════════════════════╗');
  console.log('  ║     GovJobs India — Job Portal        ║');
  console.log('  ╠═══════════════════════════════════════╣');
  console.log(`  ║  Local:   http://localhost:${PORT}       ║`);
  console.log(`  ║  Network: http://0.0.0.0:${PORT}         ║`);
  console.log('  ║                                       ║');
  console.log('  ║  Press Ctrl+C to stop                 ║');
  console.log('  ╚═══════════════════════════════════════╝');
  console.log('');
});
