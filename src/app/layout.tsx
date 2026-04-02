import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
});

export const metadata: Metadata = {
  title: 'Liquid Glass | Premium Coffee Experience',
  description: 'Where artisan coffee meets futuristic design. A premium sensory experience beyond taste — crafted at the intersection of science and artistry.',
  keywords: ['coffee', 'premium', 'artisan', 'specialty coffee', 'liquid glass'],
  openGraph: {
    title: 'Liquid Glass | Premium Coffee Experience',
    description: 'Where artisan coffee meets futuristic design.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} antialiased`}
    >
      <body className="min-h-screen bg-black text-white overflow-x-hidden">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
