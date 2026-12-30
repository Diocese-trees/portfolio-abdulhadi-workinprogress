import '@fontsource/orbitron/500.css';
import '@fontsource/orbitron/700.css';
import '@fontsource/courier-prime/400.css';
import '@fontsource/courier-prime/700.css';
import '@fontsource/share-tech-mono/400.css';
import '../styles/tokens.css';
import '../styles/global.css';
import '../styles/stage1-shell.css';
import SiteShell from '../components/SiteShell.jsx';

export const metadata = {
  metadataBase: new URL('https://abdul-hadi-lakhpatwala.vercel.app'),
  title: 'Abdul Hadi Lakhpatwala (Dani) · Marketer & Content Strategist',
  description:
    'DECIPHER portfolio of Abdul Hadi Lakhpatwala (Dani): writing-first brand strategy, short-form video, live events, interactive audit framework, and inline PDF dossiers.',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/favicon.svg' },
  alternates: {
    canonical: 'https://abdul-hadi-lakhpatwala.vercel.app/',
  },
  openGraph: {
    type: 'website',
    url: 'https://abdul-hadi-lakhpatwala.vercel.app/',
    title: 'Abdul Hadi Lakhpatwala (Dani) · Marketer & Content Strategist',
    description: 'READ THE SIGNAL. Matrix Dark executive portfolio, brand credit cards, live websites, and verifiable campaign proof.',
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
  themeColor: '#050806',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" data-theme="dark">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
