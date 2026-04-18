import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Restaurant Concept',
  description: 'Create unique restaurant concepts with cuisine, demographic, price, and location.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  );
}
