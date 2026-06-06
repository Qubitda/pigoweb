import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as typeof routing.locales[number])) {
    locale = routing.defaultLocale;
  }

  const baseMessages = (await import(`../messages/${locale}.json`)).default;
  const seoMessages = (await import(`../messages/seo/${locale}.json`)).default;
  const legalMessages = (await import(`../messages/legal/${locale}.json`)).default;

  return {
    locale,
    messages: { ...baseMessages, ...seoMessages, ...legalMessages },
    timeZone: 'Europe/Istanbul',
  };
});
