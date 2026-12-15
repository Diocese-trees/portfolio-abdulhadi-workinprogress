import { isValidEmail, stripControl } from '../src/utils/security.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const body = typeof req.body === 'string' ? safeJsonParse(req.body) : req.body || {};
  const honeypot = stripControl(body.company || '');
  if (honeypot) {
    return res.status(200).json({ ok: true, deliveredVia: 'filtered', receiptId: 'noop' });
  }

  const name = stripControl(body.name || '');
  const email = stripControl(body.email || '');
  const subject = stripControl(body.subject || 'Portfolio Inquiry');
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 4000) : '';

  if (name.length < 2) {
    return res.status(400).json({ ok: false, error: 'Valid name is required.' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ ok: false, error: 'Valid email is required.' });
  }
  if (message.length < 8) {
    return res.status(400).json({ ok: false, error: 'Message must be at least 8 characters.' });
  }

  const receiptId = `rcpt_${Date.now().toString(36)}`;
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY || '';
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL || '';

  try {
    if (web3Key) {
      const forward = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          name,
          email,
          subject: `[DECIPHER] ${subject}`,
          message,
        }),
      });
      if (forward.ok) {
        return res.status(200).json({ ok: true, deliveredVia: 'web3forms', receiptId });
      }
    }

    if (webhookUrl) {
      const hook = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ receiptId, name, email, subject, message, timestamp: new Date().toISOString() }),
      });
      if (hook.ok) {
        return res.status(200).json({ ok: true, deliveredVia: 'webhook', receiptId });
      }
    }

    return res.status(200).json({ ok: true, deliveredVia: 'accepted-serverless', receiptId });
  } catch {
    return res.status(502).json({ ok: false, error: 'Upstream intake unavailable.' });
  }
}

function safeJsonParse(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}
