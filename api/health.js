export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  return res.status(200).json({
    ok: true,
    service: 'decipher-portfolio-api',
    version: '2.0.0',
    timestamp: new Date().toISOString(),
    channels: {
      web3forms: Boolean(process.env.WEB3FORMS_ACCESS_KEY),
      webhook: Boolean(process.env.CONTACT_WEBHOOK_URL),
    },
  });
}
