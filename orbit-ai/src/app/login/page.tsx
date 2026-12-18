import type { Metadata } from 'next';
import Link from 'next/link';
import { Brand } from '@/components/ui';
import AuthForm from '@/components/auth-form';
export const metadata: Metadata = { title: 'Sign in' };
export default async function Login({ searchParams }: {
    searchParams: Promise<{
        mode?: string;
        confirmation?: string;
    }>;
}) { const { mode, confirmation } = await searchParams; return <main className="grid min-h-screen lg:grid-cols-2"><section className="hidden flex-col justify-between bg-slate-900 p-12 text-white lg:flex"><Brand /><div><p className="text-sm font-semibold text-indigo-300">A SMARTER WORKSPACE</p><h1 className="mt-4 max-w-xl text-5xl font-bold leading-tight">Make space for your best work.</h1><p className="mt-5 max-w-md text-slate-300">Plan projects, stay organized and explore ideas with Orbit AI.</p></div><p className="text-sm text-slate-400">Private projects · AI assistance · One workspace</p></section><section className="flex items-center justify-center p-6"><div className="w-full max-w-sm"><Link href="/" className="mb-8 inline-block"><Brand /></Link>{confirmation === 'failed' && <p role="alert" className="mb-4 text-sm text-red-700">Confirmation could not complete. Try signing in or request a new confirmation from your administrator.</p>}<AuthForm initialRegister={mode === 'register'}/></div></section></main>; }
