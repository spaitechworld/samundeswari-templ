import type { Metadata } from "next";
import "../globals.css";

import {NextIntlClientProvider} from "next-intl";
import {getMessages} from "next-intl/server";
import {notFound} from "next/navigation";

import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AOSProvider from "@/components/AOSProvider";
import FloatingLotus from "@/components/FloatingLotus";
export const metadata: Metadata = {
  title: "Sree Samundeswari Amman Temple",
  description: "Official Temple Website",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const {locale} = await params;

  if (!["en", "ta"].includes(locale)) {
    notFound();
  }

  const messages = await getMessages({locale});

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <NextIntlClientProvider 
        locale={locale}
        messages={messages}>
          {/* <ThemeProvider> */}
            <AOSProvider>
              <FloatingLotus />
              <Navbar />
              {children}
              <Footer />
            </AOSProvider>
          {/* </ThemeProvider> */}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}