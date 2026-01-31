import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  const host = request.headers.get("host") || "numor.app";
  const protocol = request.headers.get("x-forwarded-proto") || "https";
  const origin = `${protocol}://${host}`;

  if (!code) {
    return NextResponse.redirect(new URL("/login?error=missing_code", origin));
  }

  // POST the code to your backend
  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_HOST}/api/auth/google`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // <-- important so cookies from backend are stored
    body: JSON.stringify({ 
      code,
      user_type_for_signup: "CA_USER"
     }),
  });

  if (!res.ok) {
    return NextResponse.redirect(new URL("/login?error=google_auth_failed", origin));
  }

  const backendCookies = res.headers.get("set-cookie");

  const response = NextResponse.redirect(
    new URL("/ca/dashboard", origin)
  );

  if (backendCookies) {
    // Forward cookies from backend to client
    response.headers.append("Set-Cookie", backendCookies);
  }

  // Backend should have set the HttpOnly cookie.
  // Redirect user wherever you want after login.
  console.log("Google auth successful, redirecting to CA dashboard");
  return response;
}
