import { NextResponse } from 'next/server';
import { auth } from '@/lib/supabase/server';
import { projectSchema } from '@/lib/validation';
import { fail, jsonBody, sameOrigin } from '@/lib/http';
export async function GET() { const a = await auth(); if (!a)
    return fail('Sign in required', 401); const { data, error } = await a.db.from('projects').select('id,name,description,status,created_at,updated_at').eq('user_id', a.user.id).order('created_at', { ascending: false }).limit(1000); if (error)
    return fail('Could not load projects', 500); return NextResponse.json(data); }
export async function POST(req: Request) { if (!sameOrigin(req))
    return fail('Invalid origin', 403); const a = await auth(); if (!a)
    return fail('Sign in required', 401); const parsed = projectSchema.safeParse(await jsonBody(req)); if (!parsed.success)
    return fail('Invalid project details', 400); const { data, error } = await a.db.from('projects').insert({ ...parsed.data, user_id: a.user.id }).select('id,name,description,status,created_at,updated_at').single(); if (error)
    return fail('Could not create project', 500); return NextResponse.json(data, { status: 201 }); }
