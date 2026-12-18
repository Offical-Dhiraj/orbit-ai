import Link from 'next/link';
import { primary } from '@/components/ui';
export default function NotFound() { return <main className="grid min-h-screen place-items-center p-6 text-center"><div><p className="text-brand font-bold">404</p><h1 className="my-4 text-3xl font-bold">Page not found</h1><Link className={primary} href="/">Back to home</Link></div></main>; }
