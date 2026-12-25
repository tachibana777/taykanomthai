import type messages from './messages/en.json';
import type { Locale } from './lib/locale';

// Lets TypeScript check every message key and language used in the code.
declare module 'next-intl' {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof messages;
  }
}
