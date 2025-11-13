import { NextResponse } from "next/server";

export function middleware(req) {
  const origin = req.headers.get("origin") || "";
  
  const allowedOrigins = [
    "http://localhost:3000",
    "https://softcoding.vercel.app",
    "https://softcodingserver.vercel.app",
  ];

  // default CORS headers
  const response = NextResponse.next();

  response.headers.set("Access-Control-Allow-Credentials", "true");
  response.headers.set("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE");
  response.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // Allow only your domains
  if (allowedOrigins.includes(origin)) {
    response.headers.set("Access-Control-Allow-Origin", origin);
  }

  // Handle preflight OPTIONS request
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: response.headers,
    });
  }

  return response;
}


export const config = {
  matcher: "/api/:path*",
};
