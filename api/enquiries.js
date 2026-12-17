import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, phone, company, service, budget, message, website } = req.body || {};

    // Honeypot: silently accept automated spam
    const clean = (value, max = 2000) => String(value ?? '').trim().slice(0, max);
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
      console.error('SMTP configuration is incomplete.');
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
}