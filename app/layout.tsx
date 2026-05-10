import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://megapower-stock.vercel.app'),
  title: {
    default: 'Mega Power Stock — Distribution B2B de matériel électrique & sécurité électronique | Sousse, Tunisie',
    template: '%s | Mega Power Stock',
  },
  description:
    'Mega Power Stock, distributeur B2B tunisien spécialisé en matériel électrique bâtiment, vidéosurveillance, contrôle d\'accès et sécurité électronique. Marques UNV, CHINT, IMOU, COMELIT, TTR, SOMEF. Sousse, Tunisie.',
  keywords: [
    'matériel électrique Tunisie',
    'distributeur électrique B2B',
    'vidéosurveillance Sousse',
    'sécurité électronique Tunisie',
    'CHINT Tunisie',
    'UNV caméra',
    'COMELIT interphonie',
    'IMOU',
    'tableau électrique',
    'câblage bâtiment',
    'Mega Power Stock',
  ],
  authors: [{ name: 'Mega Power Stock' }],
  creator: 'Mega Power Stock',
  publisher: 'Mega Power Stock',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://megapower-stock.vercel.app',
    siteName: 'Mega Power Stock',
    title: 'Mega Power Stock — Distribution B2B de matériel électrique & sécurité électronique',
    description:
      'Partenaire technique des professionnels du bâtiment et de la sécurité. Un large stock de matériel électrique et de vidéosurveillance pour installateurs, revendeurs et intégrateurs en Tunisie.',
    images: [
      {
        url: '/assets/logo.png',
        width: 1200,
        height: 630,
        alt: 'Mega Power Stock',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mega Power Stock',
    description: 'Distribution B2B de matériel électrique et de sécurité électronique en Tunisie.',
    images: ['/assets/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/assets/logo.png',
    shortcut: '/assets/logo.png',
    apple: '/assets/logo.png',
  },
  alternates: {
    canonical: 'https://megapower-stock.vercel.app',
  },
};

export const viewport: Viewport = {
  themeColor: '#0066FF',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <meta name="format-detection" content="telephone=yes" />
      </head>
      <body className="font-sans bg-white text-carbon-900 antialiased">
        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Mega Power Stock',
              image: 'https://megapower-stock.vercel.app/assets/logo.png',
              '@id': 'https://megapower-stock.vercel.app',
              url: 'https://megapower-stock.vercel.app',
              telephone: '+21699919127',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Rue Bir Haloul, Hammam Sousse',
                addressLocality: 'Sousse',
                postalCode: '4011',
                addressCountry: 'TN',
              },
              description:
                'Société de distribution B2B spécialisée en matériel électrique et sécurité électronique.',
              priceRange: '€€',
              openingHours: 'Mo-Sa 08:00-18:00',
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
