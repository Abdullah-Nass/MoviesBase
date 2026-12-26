import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import "../[locale]/globals.css";
import Footer from "@/components/Footer";
import { Cairo } from "next/font/google";
import { Metadata } from "next";
import TanstackProvider from "@/components/tanstack-provider";
import { fetchGenres } from "@/lib/tmdb";
import Navbar from "@/components/Navbar";

const cairo = Cairo({
  subsets: ["latin", "arabic"],
  variable: "--font-cairo",
  display: "swap",
});
export const metadata: Metadata = {
  title: "MoviesBase",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "ar" | "es")) {
    notFound();
  }

  const messages = await getMessages();
  const genres = await fetchGenres();

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className={`${cairo.className} antialiased`}>
        <TanstackProvider>
          <NextIntlClientProvider messages={messages}>
            <Navbar genres={genres?.genres ?? []} />
            {children}
            <Footer />
          </NextIntlClientProvider>
        </TanstackProvider>
      </body>
    </html>
  );
}
