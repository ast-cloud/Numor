"use server";

import { cookies } from "next/headers";

export async function getLoggedInUser() {
  try {
    const cookieStore = await cookies();
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_HOST}/api/user/me`, {
      cache: 'no-store',
      headers: {
        cookie: cookieStore.toString(),
      },
    });
    
    if (!res.ok) throw new Error('Failed to fetch user');
    const user = await res.json();
    return user.data;
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  }
}


export async function getLoggedInUserOrganization() {
  console.log("Fetching logged in user's organization");
  try {
    const cookieStore = await cookies();
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_HOST}/api/organization/me`, {
      cache: 'no-store',
      headers: {
        cookie: cookieStore.toString(),
      },
    });

    if (!res.ok) throw new Error('Failed to fetch organization');
    const organization = await res.json();
    return organization.data;
  }
  catch (error) {
    console.error('Error fetching organization:', error);
    return null;
  }
}