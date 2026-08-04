import './globals.css';
import BottomNav from '@/components/BottomNav';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';

export const metadata = {
  title: 'Hillsong Berlin',
  description: 'Resources, sermons, and events for Hillsong Berlin.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Hillsong Berlin',
  },
};

export const viewport = {
  themeColor: '#234B36',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=IBM+Plex+Mono:wght@500;600&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <link rel="icon" href="/icons/icon-192.png" />
      </head>
      <body className="font-sans text-ink bg-bg">
        <ServiceWorkerRegister />
        <div
          className="mx-auto max-w-md min-h-screen relative overflow-x-hidden"
          style={{ paddingBottom: 'calc(6rem + var(--safe-bottom))' }}
        >
          {children}
        </div>
        <BottomNav />
      </body>
    </html>
  );
}
