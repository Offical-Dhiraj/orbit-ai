import { NextResponse } from "next/server";
import {
  configured,
  serverClient,
} from "@/lib/supabase/server";
import { credentialsSchema } from "@/lib/validation";
import {
  fail,
  jsonBody,
  sameOrigin,
  appOrigin,
} from "@/lib/http";

// Login and registration
export async function POST(req: Request) {
  if (!sameOrigin(req)) {
    return fail("Invalid origin", 403);
  }

  if (!configured()) {
    return fail("Authentication is not configured", 503);
  }

  const parsed = credentialsSchema.safeParse(
    await jsonBody(req)
  );

  if (!parsed.success) {
    return fail(
      "Enter a valid email and password (8+ characters).",
      400
    );
  }

  const { email, password, mode } = parsed.data;

  const db = await serverClient();

  const result =
    mode === "login"
      ? await db.auth.signInWithPassword({
          email,
          password,
        })
      : await db.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${appOrigin()}/auth/callback`,
          },
        });

  if (result.error) {
    return fail(
      mode === "login"
        ? "Unable to sign in. Check credentials and email confirmation."
        : "Unable to register. Try again later.",
      400
    );
  }

  return NextResponse.json({
    signedIn: Boolean(result.data.session),
  });
}

// Logout
export async function DELETE(req: Request) {
  if (!sameOrigin(req)) {
    return fail("Invalid origin", 403);
  }

  if (!configured()) {
    return fail("Authentication is not configured", 503);
  }

  const db = await serverClient();

  const { error } = await db.auth.signOut();

  if (error) {
    return fail("Could not sign out", 500);
  }

  return NextResponse.json({ ok: true });
}