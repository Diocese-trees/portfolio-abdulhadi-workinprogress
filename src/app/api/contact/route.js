import { NextResponse } from 'next/server';
import { isValidEmail, stripControl } from '../../../utils/security.js';

export async function POST(request) {
  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const honeypot = stripControl(body.company || '');
  if (honeypot) {
    return NextResponse.json({ ok: true, deliveredVia: 'filtered', receiptId: 'noop' });
  }

  const name = stripControl(body.name || '');
  const email = stripControl(body.email || '');
  const subject = stripControl(body.subject || 'Portfolio Inquiry');
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 4000) : '';

  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: 'Valid name is required.' }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: 'Valid email is required.' }, { status: 400 });
  }
  if (message.length < 8) {
    return NextResponse.json({ ok: false, error: 'Message must be at least 8 characters.' }, { status: 400 });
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
      const forwardData = await forward.json().catch(() => ({}));
      if (forward.ok && forwardData?.success === true) {
        return NextResponse.json({ ok: true, deliveredVia: 'web3forms', receiptId });
      }
    }

    if (webhookUrl) {
      const hook = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ receiptId, name, email, subject, message, timestamp: new Date().toISOString() }),
      });
      if (hook.ok) {
        return NextResponse.json({ ok: true, deliveredVia: 'webhook', receiptId });
      }
    }

    if (!web3Key && !webhookUrl) {
      return NextResponse.json(
        { ok: false, error: 'Direct delivery provider is not configured.' },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { ok: false, error: 'Delivery provider did not accept the message.' },
      { status: 502 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: 'Upstream intake unavailable.' }, { status: 502 });
  }
}
