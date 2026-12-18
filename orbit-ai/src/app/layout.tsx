import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: { default: 'Orbit AI | Work smarter', template: '%s | Orbit AI' }, description: 'Manage projects and plan your next move with a secure AI productivity workspace.' };
export default function RootLayout({ children }: {
    children: React.ReactNode;
}) { return <html lang="en"><body>{children}</body></html>; }
