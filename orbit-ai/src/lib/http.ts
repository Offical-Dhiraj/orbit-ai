import { NextResponse } from "next/server";

export const fail = (
  message: string,
  status: number
) => {
  return NextResponse.json(
    { error: message },
    { status }
  );
};

export function appOrigin() {
  return new URL(
    process.env.APP_URL || "http://localhost:3000"
  ).origin;
}

export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");

  if (!origin) {
    return false;
  }

  try {
    return origin === appOrigin();
  } catch {
    return false;
  }
}

export async function jsonBody(req: Request) {
  try {
    return (await req.json()) as unknown;
  } catch {
    return null;
  }
}