import type { Metadata } from 'next';
import { cookies, headers } from 'next/headers';
import { translations } from '@/data/translations';
import { figtree, newsreader } from '@/lib/fonts';
import { INIT_SCRIPT } from '@/lib/initScript';
import { LANGUAGE_KEY, pickLocale } from '@/lib/locale';
import './globals.css';

const getLocale = async () =>
  pickLocale((await cookies()).get(LANGUAGE_KEY)?.value, (await headers()).get('accept-language'));

export async function generateMetadata(): Promise<Metadata> {
  return { title: `${translations[await getLocale()].notFound.title} | Alejo Rostata` };
}

export default async function GlobalNotFound() {
  const locale = await getLocale();
  const { title, text, home } = translations[locale].notFound;

  return (
    <html
      lang={locale}
      className={`${figtree.variable} ${newsreader.variable} h-full antialiased light`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        <main className="flex-1 flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
          <p className="font-display font-light text-soft text-[clamp(5rem,20vw,9rem)] leading-none tracking-[-0.035em]">404</p>
          <h1 className="title">{title}</h1>
          <p className="max-w-md text-soft">{text}</p>
          {/* A full page load, because this page has a layout of its own */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="button mt-3">
            {home}
          </a>
        </main>
      </body>
    </html>
  );
}
