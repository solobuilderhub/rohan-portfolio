import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz'],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Rohan Ahmed | Fractional Chief Product Officer',
    template: '%s | Rohan Ahmed',
  },
  description:
    'Rohan Ahmed is a Fractional Chief Product Officer and Product Management consultant helping companies build and scale world-class products.',
  metadataBase: new URL('https://kmrohanahmed.com'),
  openGraph: {
    type: 'website',
    siteName: 'Rohan Ahmed',
    url: 'https://kmrohanahmed.com',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-cream font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
