import '../styles/tokens.css';
import '../styles/global.css';
import SiteShell from '../components/SiteShell.jsx';

export const metadata = {
  metadataBase: new URL('https://abdul-hadi-lakhpatwala.vercel.app'),
  title: 'Abdul Hadi Lakhpatwala (Dani) · Marketer & Content Strategist',
  description:
    'DECIPHER portfolio of Abdul Hadi Lakhpatwala (Dani): writing-first brand strategy, short-form video, live events, hosted audit tool, and inline PDF dossiers.',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/favicon.svg' },
  alternates: {
    canonical: 'https://abdul-hadi-lakhpatwala.vercel.app/',
  },
  openGraph: {
    type: 'website',
    url: 'https://abdul-hadi-lakhpatwala.vercel.app/',
    title: 'Abdul Hadi Lakhpatwala (Dani) · Marketer & Content Strategist',
    description: 'READ THE SIGNAL. White-on-Red Matrix portfolio, work samples, live websites, and proof of concepts.',
    images: ['https://abdul-hadi-lakhpatwala.vercel.app/img/og-card-1200x630.png'],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://abdul-hadi-lakhpatwala.vercel.app/img/og-card-1200x630.png'],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#6B0B14',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" data-theme="crimson">
      <head>
        <link rel="stylesheet" href="/fonts.css" />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
