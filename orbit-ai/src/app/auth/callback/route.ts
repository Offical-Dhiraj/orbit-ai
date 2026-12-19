import { NextResponse } from "next/server";
import {
  configured,
  serverClient,
} from "@/lib/supabase/server";
import { appOrigin } from "@/lib/http";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const origin = appOrigin();

  if (code && configured()) {
    const db = await serverClient();

    const { error } =
      await db.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(
        `${origin}/dashboard`
      );
    }
  }

  return NextResponse.redirect(
    `${origin}/login?confirmation=failed`
  );
}