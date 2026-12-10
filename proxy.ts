import { NextRequest, NextResponse } from 'next/server';
import { parseSetCookie } from 'cookie';
import { checkSession } from '@/lib/api/serverApi';

const privateRoutes = ['/profile', '/notes'];
const publicRoutes = ['/sign-in', '/sign-up'];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const accessToken = request.cookies.get('accessToken')?.value;
  const refreshToken = request.cookies.get('refreshToken')?.value;

  const isPublicRoute = publicRoutes.some((route) =>
    pathname.startsWith(route)
  );
  const isPrivateRoute = privateRoutes.some((route) =>
    pathname.startsWith(route)
  );

  let isAuthenticated = Boolean(accessToken);
  let newCookies: string[] = [];

  // accessToken немає, але є refreshToken — пробуємо оновити сесію
  if (!accessToken && refreshToken) {
    try {
      const response = await checkSession();
      const setCookie = response.headers['set-cookie'];

      if (setCookie) {
        newCookies = Array.isArray(setCookie) ? setCookie : [setCookie];
        isAuthenticated = true;
      }
    } catch {
      isAuthenticated = false;
    }
  }

  let response = NextResponse.next();

  if (isAuthenticated && isPublicRoute) {
    response = NextResponse.redirect(new URL('/profile', request.url));
  }

  if (!isAuthenticated && isPrivateRoute) {
    response = NextResponse.redirect(new URL('/sign-in', request.url));
  }

  // передаємо оновлені токени в браузер
  for (const cookieStr of newCookies) {
    const parsed = parseSetCookie(cookieStr);

    if (parsed.value) {
      response.cookies.set(parsed.name, parsed.value, parsed);
    }
  }

  return response;
}

export const config = {
  matcher: ['/profile/:path*', '/notes/:path*', '/sign-in', '/sign-up'],
};
