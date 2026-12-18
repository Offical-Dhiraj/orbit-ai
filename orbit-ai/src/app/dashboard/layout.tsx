import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/supabase/server';
import Shell from '@/components/shell';
export const metadata: Metadata = { title: 'Dashboard', robots: { index: false, follow: false } };
export default async function DashboardLayout({ children }: {
    children: React.ReactNode;
}) { const a = await auth(); if (!a)
    redirect('/login'); return <Shell email={a.user.email ?? 'Account'}>{children}</Shell>; }
