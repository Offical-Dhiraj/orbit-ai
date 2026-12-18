import { NextResponse } from 'next/server';
import { auth } from '@/lib/supabase/server';
import { idSchema, projectSchema } from '@/lib/validation';
import { fail, jsonBody, sameOrigin } from '@/lib/http';
type Context = {
    params: Promise<{
        id: string;
    }>;
};
export async function PATCH(req: Request, { params }: Context) { if (!sameOrigin(req))
    return fail('Invalid origin', 403); const a = await auth(); if (!a)
    return fail('Sign in required', 401); const { id } = await params; const parsed = projectSchema.safeParse(await jsonBody(req)); if (!idSchema.safeParse(id).success || !parsed.success)
    return fail('Invalid project details', 400); const { data, error } = await a.db.from('projects').update({ ...parsed.data, updated_at: new Date().toISOString() }).eq('id', id).eq('user_id', a.user.id).select('id,name,description,status,created_at,updated_at').maybeSingle(); if (error)
    return fail('Could not update project', 500); if (!data)
    return fail('Project not found', 404); return NextResponse.json(data); }
export async function DELETE(req: Request, { params }: Context) { if (!sameOrigin(req))
    return fail('Invalid origin', 403); const a = await auth(); if (!a)
    return fail('Sign in required', 401); const { id } = await params; if (!idSchema.safeParse(id).success)
    return fail('Invalid project ID', 400); const { data, error } = await a.db.from('projects').delete().eq('id', id).eq('user_id', a.user.id).select('id').maybeSingle(); if (error)
    return fail('Could not delete project', 500); if (!data)
    return fail('Project not found', 404); return NextResponse.json({ ok: true }); }
