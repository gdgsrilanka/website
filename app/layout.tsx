import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://gdgsrilanka.org'),
  title: 'GDG Sri Lanka — Google Developer Groups',
  description:
    'Google Developer Groups Sri Lanka: a volunteer-run community for developers who build with Google technologies. Meetups, codelabs, study jams and DevFest Sri Lanka.',
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
  openGraph: {
    title: 'GDG Sri Lanka — Google Developer Groups',
    description: 'Meetups, codelabs, study jams and DevFest Sri Lanka.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#1b1c1e',
};

// Runs before first paint: saved theme, else the device setting. Avoids a light/dark flash.
const themeScript = `(function(){var t='dark';try{var s=localStorage.getItem('gdgsl-theme');if(s==='light'||s==='dark')t=s;else if(window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches)t='light';}catch(e){}var d=document.documentElement;d.setAttribute('data-theme',t);d.classList.add('js');})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Sinhala:wght@500&family=Noto+Sans+Tamil:wght@500&display=swap"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&display=swap" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,400..700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
