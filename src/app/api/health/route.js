import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: 'decipher-portfolio-nextjs-api',
    version: '3.0.0',
    timestamp: new Date().toISOString(),
    channels: {
      web3forms: Boolean(process.env.WEB3FORMS_ACCESS_KEY),
      webhook: Boolean(process.env.CONTACT_WEBHOOK_URL),
    },
  });
}
