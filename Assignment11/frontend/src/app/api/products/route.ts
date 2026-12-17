import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:3000";

/**
 * BFF Route Handler forwarding product listing requests to the Express backend.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = new URLSearchParams();

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");

  if (page !== null) query.set("page", page);
  if (limit !== null) query.set("limit", limit);

  const queryString = query.toString();
  const targetUrl = `${BACKEND_URL}/api/products${
    queryString ? `?${queryString}` : ""
  }`;

  try {
    const upstreamResponse = await fetch(targetUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    const data = await upstreamResponse.json().catch(() => ({
      message: "Unexpected response from product service",
    }));

    return NextResponse.json(data, {
      status: upstreamResponse.status,
    });
  } catch {
    return NextResponse.json(
      {
        message:
          "Product service is unavailable. Make sure the backend server is running on port 3000.",
      },
      { status: 502 }
    );
  }
}
