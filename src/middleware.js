import { NextResponse } from 'next/server';

export function middleware(request) {
  const csp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://api.qrserver.com",
    "font-src 'self' data:",
    "media-src 'self' blob:",
    "frame-src 'self'",
    "object-src 'self'",
    "connect-src 'self' https://api.web3forms.com https://formspree.io",
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self' https://api.web3forms.com https://formspree.io mailto:",
  ].join('; ');

  const response = NextResponse.next();
  response.headers.set('Content-Security-Policy', csp);
  return response;
}

export const config = {
  matcher: [
    {
      source: '/((?!api|_next/static|_next/image|favicon\\.svg|fonts|img|docs|assets).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
};
