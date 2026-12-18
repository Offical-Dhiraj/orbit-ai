import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
export function configured() { return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY); }
export async function serverClient() {
    const store = await cookies();
    return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { cookies: { getAll: () => store.getAll(), setAll(items) { try {
                items.forEach(({ name, value, options }) => store.set(name, value, options));
            }
            catch { /* Read-only server component: proxy refreshes cookies. */ } } } });
}
export async function auth() { if (!configured())
    return null; const db = await serverClient(); const { data: { user }, error } = await db.auth.getUser(); return error || !user ? null : { db, user }; }
