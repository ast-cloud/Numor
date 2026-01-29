import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import jwt from 'jsonwebtoken';

export function proxy(request: NextRequest) {
  console.log('Middleware triggered for:', request.nextUrl.pathname);
  const pathname = request.nextUrl.pathname;
  
  // Check if accessing SME protected routes
  const isSMERoute = pathname.startsWith('/sme/');
  // Check if accessing CA protected routes
  const isCARoute = pathname.startsWith('/ca/');
  
  // If accessing protected routes, verify authentication and role
  if (isSMERoute || isCARoute) {
    const accessToken = request.cookies.get('access_token')?.value;
    
    if (!accessToken) {
      console.log('No access token found, redirecting to login.');
      return NextResponse.redirect(new URL('/login', request.url));
    }
    
    try {
      // Decode the JWT token
      const decoded = jwt.decode(accessToken);
      
      if (!decoded) {
        return NextResponse.redirect(new URL('/login', request.url));
      }
      
      const userRole = decoded.role;
      
      // SME routes: allow SME_USER or CA_USER
      if (isSMERoute) {
        if (userRole !== 'SME_USER' && userRole !== 'CA_USER') {
          return NextResponse.redirect(new URL('/login', request.url));
        }
      }
      
      // CA routes: allow only CA_USER
      if (isCARoute) {
        if (userRole !== 'CA_USER') {
          return NextResponse.redirect(new URL('/login', request.url));
        }
      }
    } catch (error) {
      console.error('Token decode error:', error);
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }
  
  return NextResponse.next();
}

// Define a matcher to run the middleware on SME and CA routes
export const config = {
  matcher: ['/sme/:path*', '/ca/:path*'], // Protected routes
};
