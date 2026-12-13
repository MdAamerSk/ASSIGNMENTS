import { NextRequest, NextResponse } from "next/server";
import { registerApiSchema } from "@/features/auth/schemas/register.schema";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:3000";

/**
 * BFF Route Handler forwarding registration requests to the Express backend.
 */
export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid JSON request body" },
      { status: 400 }
    );
  }

  const parsed = registerApiSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Invalid Request",
        errors: parsed.error.issues.map((issue) => ({
          msg: issue.message,
          path: String(issue.path[0] ?? ""),
        })),
      },
      { status: 400 }
    );
  }

  try {
    const upstreamResponse = await fetch(`${BACKEND_URL}/api/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
    });

    const data = await upstreamResponse.json().catch(() => ({
      message: "Unexpected response from authentication service",
    }));

    const response = NextResponse.json(data, {
      status: upstreamResponse.status,
    });

    const setCookieHeader = upstreamResponse.headers.get("set-cookie");
    if (setCookieHeader) {
      response.headers.set("set-cookie", setCookieHeader);
    }

    return response;
  } catch {
    return NextResponse.json(
      {
        message:
          "Authentication service is unavailable. Make sure the backend server is running on port 3000.",
      },
      { status: 502 }
    );
  }
}
