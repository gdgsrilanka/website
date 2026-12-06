import type { Metadata, Viewport } from 'next';
import Preloader from '@/components/Preloader';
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
  themeColor: '#ffffff',
};

// Runs before first paint: use the saved mode, or follow the computer by default. Avoids a flash.
const themeScript = `(function(){var m='system';try{var s=localStorage.getItem('gdgsl-theme');if(s==='system'||s==='light'||s==='dark')m=s;}catch(e){}var t=m;if(m==='system')t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';var d=document.documentElement;d.setAttribute('data-theme-mode',m);d.setAttribute('data-theme',t);d.classList.add('js');})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" data-theme-mode="system" suppressHydrationWarning>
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
      <body>
        <Preloader />
        {children}
      </body>
    </html>
  );
}
