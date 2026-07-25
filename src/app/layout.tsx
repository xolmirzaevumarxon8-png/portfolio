import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Xolmirzaev Umarxon — Full Stack & Frontend Developer',
  description: 'Portfolio website of Xolmirzaev Umarxon, Full Stack & Frontend Developer specializing in React, Next.js, TypeScript, REST APIs, and modern responsive web applications.',
  keywords: [
    'Xolmirzaev Umarxon',
    'Full Stack Developer',
    'Frontend Developer',
    'React Developer Uzbekistan',
    'Next.js 15 Developer',
    'Algoritm O\'quv Markazi',
    'Portfolio',
  ],
  authors: [{ name: 'Xolmirzaev Umarxon' }],
  openGraph: {
    title: 'Xolmirzaev Umarxon — Full Stack & Frontend Developer',
    description: 'Portfolio website of Xolmirzaev Umarxon. React & Next.js Ecosystem.',
    type: 'website',
    locale: 'uz_UZ',
  },
};

export const viewport: Viewport = {
  themeColor: '#050816',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased bg-[#050816] text-white selection:bg-purple-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
