import './globals.css';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: 'InstaDown – Instagram Media Downloader',
  description: 'Download Instagram Reels, Videos, Photos, Carousels and Stories effortlessly. 100% Free & Self-Hosted.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
