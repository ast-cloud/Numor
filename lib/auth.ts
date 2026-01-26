
export async function login(email: string, password: string) {
  
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_HOST}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    return data;
}
  

export async function register(name: string, email: string, password: string, role: string) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_HOST}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({user: { name, email, password, role }})
    });
    const data = await res.json();
    return data;
}