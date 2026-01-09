import { ThemeProvider } from '@/components/providers/theme-provider';
import { SiteHeader } from '@/components/layout/site-header';
import { Toaster } from '@/components/ui/sonner';
import { RouteProgress } from '@/components/transitions/route-progress';
import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://mekan.guru'),
  title: {
    default: 'mekan.guru - Dünya\'dan Mekan Tavsiyeleri',
    template: '%s | mekan.guru',
  },
  description:
    'Türkiye ve dünyanın dört bir yanından mekan tavsiyeleri, restoranlar, kafeler ve gezilecek yerler.',
  keywords: [
    'mekan.guru',
    'mekan tavsiyeleri',
    'restoran önerileri',
    'kafe önerileri',
    'seyahat rehberi',
    'gezgin notları',
    'istanbul restoranlar',
    'ankara kafeler',
  ],
  authors: [{ name: 'mekan.guru' }],
  creator: 'mekan.guru',
  publisher: 'mekan.guru',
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
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://mekan.guru',
    title: 'mekan.guru - Dünya\'dan Mekan Tavsiyeleri',
    description: 'Türkiye ve dünyanın dört bir yanından mekan tavsiyeleri.',
    siteName: 'mekan.guru',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'mekan.guru - Dünya\'dan Mekan Tavsiyeleri',
    description: 'Türkiye ve dünyanın dört bir yanından mekan tavsiyeleri.',
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <RouteProgress />
          <SiteHeader />
          {children}
          <Toaster richColors position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
