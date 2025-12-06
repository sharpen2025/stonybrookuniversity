import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { Bitter, Barlow_Semi_Condensed, Alumni_Sans } from "next/font/google";

import "../globals.css";

import localFont from "next/font/local";
import Layout from "./_components/layout";
import ScrollToHash from "./_components/ScrollToHash";

export const metadata: Metadata = {
  icons: {
    icon: "/favicon.ico",
  },
};

const pretendard = localFont({
  src: [
    {
      path: "../fonts/PretendardVariable.woff2",
      weight: "45 920",
      style: "normal",
    },
  ],
  variable: "--font-family-pretendard",
  display: "swap",
});

const bitter = Bitter({
  subsets: ["latin"],
  variable: "--font-family-bitter",
  display: "swap",
});

const alumniSans = Alumni_Sans({
  subsets: ["latin"],
  variable: "--font-family-alumni-sans",
  display: "swap",
});

const barlowSemiCondensed = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-family-barlow-semi-condensed",
  display: "swap",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${pretendard.variable} ${bitter.variable} ${barlowSemiCondensed.variable} ${alumniSans.variable} antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          <Layout>
            <ScrollToHash />
            {children}
          </Layout>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
