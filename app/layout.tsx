import './globals.css';
import type { Metadata } from 'next/metadata';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Viral Image Generator - AI-Powered Social Media Content',
  description: 'Transform your images into viral social media content with AI-powered enhancements, audience insights, and trending captions.',
  keywords: 'AI, social media, viral content, image enhancement, captions, hashtags',
  authors: [{ name: 'Viral Image Generator' }],
  openGraph: {
    title: 'Viral Image Generator - AI-Powered Social Media Content',
    description: 'Create viral social media content with AI-enhanced images and data-driven captions.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Viral Image Generator',
    description: 'AI-powered social media content creation platform.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}