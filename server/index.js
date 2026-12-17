import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();
const app = express();
const PORT = Number(process.env.PORT || 4000);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',').map(x => x.trim()) || false }));
app.use(express.json({ limit: '20kb' }));
app.use('/api/enquiries', rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: 'draft-7', legacyHeaders: false }));

function clean(value, max = 2000) {
  return String(value ?? '').trim().slice(0, max);
}

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.post('/api/enquiries', async (req, res) => {
  try {
    const { name, email, phone, company, service, budget, message, website } = req.body || {};
    // Honeypot: silently accept automated spam without sending an email.
    if (clean(website, 200)) return res.status(200).json({ ok: true });
    const lead = {
      name: clean(name, 120),
      email: clean(email, 254),
      phone: clean(phone, 40),
      company: clean(company, 120),
      service: clean(service, 100),
      budget: clean(budget, 80),
      message: clean(message, 4000)
    };
    if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) || lead.message.length < 10) {
      return res.status(400).json({ error: 'Please provide your name, a valid email and a project description of at least 10 characters.' });
    }
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.NOTIFY_TO) {
      console.error('SMTP configuration is incomplete. Check server/.env.');
      return res.status(503).json({ error: 'Email service is not configured yet. Please try again later.' });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: String(process.env.SMTP_SECURE ?? 'true') === 'true',
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    });

    await transporter.sendMail({
      from: `"EGERX Website" <${process.env.SMTP_USER}>`,
      to: process.env.NOTIFY_TO,
      replyTo: lead.email,
      subject: `New EGERX enquiry: ${lead.service || 'Project enquiry'} – ${lead.name}`,
      text: [
        'A new enquiry was submitted on egerx.in.',
        '',
        `Name: ${lead.name}`,
        `Email: ${lead.email}`,
        `Phone: ${lead.phone || '-'}`,
        `Company: ${lead.company || '-'}`,
        `Service: ${lead.service || '-'}`,
        `Budget: ${lead.budget || '-'}`,
        '',
        'Project description:',
        lead.message
      ].join('\n')
    });

    return res.status(200).json({ ok: true, message: 'Enquiry sent successfully.' });
  } catch (error) {
    console.error('Enquiry email error:', error?.message || error);
    return res.status(500).json({ error: 'We could not send your enquiry. Please try again later.' });
  }
});

// Serve the production React build and existing website assets.
const dist = path.join(projectRoot, 'dist');
app.use(express.static(dist));
app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));

app.listen(PORT, () => console.log(`EGERX server running on http://localhost:${PORT}`));
