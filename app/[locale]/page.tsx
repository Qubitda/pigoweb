import dynamic from 'next/dynamic';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import type { Locale } from '@/i18n/config';
import { buildPageMetadata } from '@/lib/seo';
import { Header } from "@/components/header";
import { SiteBrand } from "@/components/site-brand";
import { Hero } from "@/components/hero";
import { Ecosystem } from "@/components/ecosystem";
import { References } from "@/components/references";
import { Features } from "@/components/features";
import { Solutions } from "@/components/solutions";
import { Footer } from "@/components/footer";
import { StructuredData } from "@/components/structured-data";
import { SkipLink } from "@/components/skip-link";
import { FlightBackOfficeAnnouncementLazy } from '@/components/flight-back-office-announcement-lazy';

const ProductVideos = dynamic(
  () => import('@/components/product-videos').then((m) => m.ProductVideos)
);

const Faq = dynamic(() => import('@/components/faq').then((m) => m.Faq));

const Contact = dynamic(() => import('@/components/contact').then((m) => m.Contact));

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });

  return buildPageMetadata(locale as Locale, {
    title: t('title'),
    description: t('description'),
    keywords: t('keywords'),
  });
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <StructuredData locale={locale} />
      <SkipLink />
      <main id="main-content" className="min-h-screen bg-background">
      <Header
        desktopBrand={<SiteBrand />}
        mobileBrand={<SiteBrand />}
      />
      <Hero />
      <Ecosystem />
      <References />
      <Features />
      <ProductVideos />
      <Solutions />
      <Faq />
      <Contact />
      <Footer />
      <FlightBackOfficeAnnouncementLazy />
    </main>
    </>
  );
}
