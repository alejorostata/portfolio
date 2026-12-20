import { NextResponse, type NextRequest } from 'next/server';
import { LANGUAGE_KEY, pickLocale } from '@/lib/locale';

// Serves the page already in the visitor's language, so they never see English first. The address stays "/".
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = `/${pickLocale(
    request.cookies.get(LANGUAGE_KEY)?.value,
    request.headers.get('accept-language')
  )}`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: '/' };
