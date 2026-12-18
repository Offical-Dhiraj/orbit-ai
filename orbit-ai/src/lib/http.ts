import { NextResponse } from 'next/server';
export const fail = (message: string, status: number) => NextResponse.json({ error: message }, { status });
export function sameOrigin(req: Request) { const origin = req.headers.get('origin'); if (!origin)
    return false; try {
    return new URL(origin).origin === new URL(req.url).origin;
}
catch {
    return false;
} }
export async function jsonBody(req: Request) { try {
    return await req.json() as unknown;
}
catch {
    return null;
} }
