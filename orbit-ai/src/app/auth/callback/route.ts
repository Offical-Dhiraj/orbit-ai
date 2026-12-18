import { NextResponse } from 'next/server';
import { configured, serverClient } from '@/lib/supabase/server';
export async function GET(req: Request) { const url = new URL(req.url), code = url.searchParams.get('code'); if (code && configured()) {
    const db = await serverClient();
    const { error } = await db.auth.exchangeCodeForSession(code);
    if (!error)
        return NextResponse.redirect(new URL('/dashboard', url.origin));
} return NextResponse.redirect(new URL('/login?confirmation=failed', url.origin)); }
