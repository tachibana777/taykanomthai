import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Sends "/" to /it, /th or /en, following the visitor's browser language.
export default createMiddleware(routing);

export const config = { matcher: '/((?!api|_next|_vercel|.*\\..*).*)' };
