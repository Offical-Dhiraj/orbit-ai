"use client";
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { LayoutDashboard, FolderKanban, Sparkles, LogOut, Menu, X } from 'lucide-react';
import { Brand } from './ui';
const links = [{ href: '/dashboard', name: 'Overview', icon: LayoutDashboard }, { href: '/dashboard/projects', name: 'Projects', icon: FolderKanban }, { href: '/dashboard/ai', name: 'AI Assistant', icon: Sparkles }];
export default function Shell({ children, email }: {
    children: React.ReactNode;
    email: string;
}) {
    const path = usePathname(), router = useRouter();
    const [open, setOpen] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState('');
    async function logout() { setBusy(true); setError(''); try {
        const r = await fetch('/api/auth', { method: 'DELETE' });
        if (!r.ok)
            throw Error();
        router.replace('/login');
        router.refresh();
    }
    catch {
        setError('Sign-out failed. Try again.');
    }
    finally {
        setBusy(false);
    } }
    return <div className="min-h-screen"><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-3">Skip to content</a><header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-white px-4 lg:ml-64 lg:px-8"><div className="flex items-center gap-3"><button aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="sidebar" className="rounded-lg p-2 lg:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button><span className="text-sm font-semibold text-muted">Workspace <span className="mx-1 text-slate-400">/</span> {links.find(l => l.href === path)?.name ?? 'Dashboard'}</span></div><span className="grid size-9 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-800" title={email}>{email.slice(0, 1).toUpperCase()}</span></header><aside id="sidebar" className={`${open ? 'flex' : 'hidden'} fixed inset-x-0 top-16 z-40 flex-col border-b border-slate-700 bg-slate-900 p-4 text-white lg:inset-y-0 lg:left-0 lg:right-auto lg:flex lg:w-64 lg:border-b-0 lg:p-5`}><div className="mb-12 hidden lg:block"><Brand /></div><p className="mb-3 px-3 text-xs font-semibold tracking-widest text-slate-400">WORKSPACE</p><nav aria-label="Main navigation" className="space-y-1">{links.map(({ href, name, icon: Icon }) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={path === href ? 'page' : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${path === href ? 'bg-indigo-500/25 text-indigo-100' : 'text-slate-300 hover:bg-slate-800'}`}><Icon size={19}/>{name}</Link>)}</nav><div className="mt-5 border-t border-slate-700 pt-4 lg:mt-auto"><p className="truncate px-3 text-xs text-slate-300" title={email}>{email}</p><button onClick={logout} disabled={busy} className="mt-2 flex w-full items-center gap-2 rounded-xl p-3 text-sm text-slate-300 hover:bg-slate-800"><LogOut size={17}/>{busy ? 'Signing out…' : 'Sign out'}</button>{error && <p role="alert" className="px-3 text-xs text-red-300">{error}</p>}</div></aside><main id="main" className="mx-auto max-w-[1600px] p-4 sm:p-7 lg:ml-64 lg:p-9">{children}</main></div>;
}
