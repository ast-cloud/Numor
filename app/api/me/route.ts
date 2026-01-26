export async function GET(request: Request) {
  const cookie = request.headers.get("cookie");
  console.log("Cookies : ", request.headers);
  const res = await fetch("http://localhost:4000/api/users/me", {
    // credentials, headers, tokens — safe here
    cache: "no-store",
  });

  if (!res.ok) {
    return new Response("Failed", { status: 500 });
  }

  const data = await res.json();
  return Response.json(data);
}
