import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: 'Priya Paramasivam - Backend & Systems Developer',
  description: 'Designing scalable systems, APIs, and intelligent applications.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="page-wrapper">
          <Navigation />
          {children}
        </div>
      </body>
    </html>
  );
}
