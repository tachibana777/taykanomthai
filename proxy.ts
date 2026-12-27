import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Sends "/" to /it, /th or /en, following the visitor's browser language.
export default createMiddleware(routing);

// Files (addresses with a dot) have no language. Below a language they are wrong addresses, and the answer has to be in that language.
export const config = { matcher: ['/((?!api|_next|_vercel|.*\\..*).*)', '/(it|th|en)/:path*'] };
