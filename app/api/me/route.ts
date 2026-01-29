export async function GET(request: Request) {

  console.log("Cookies : ", request.headers);
  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_HOST}/api/users/me`, {
    // credentials, headers, tokens — safe here
    cache: "no-store",
  });

  if (!res.ok) {
    return new Response("Failed", { status: 500 });
  }

  const data = await res.json();
  return Response.json(data);
}
