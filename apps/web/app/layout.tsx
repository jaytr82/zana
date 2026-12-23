import type { Metadata } from 'next';
import './style.css';

export const metadata: Metadata = { title: 'ZANA Top 100', description: 'Zimbabwean music discovery and chart' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
