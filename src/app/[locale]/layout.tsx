import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata } from "next";
import "../globals.css";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: {
    default: "Aetnus — Precision-Engineered Technology",
    template: "%s | Aetnus",
  },
  description:
    "Aetnus delivers precision-engineered graphene 3D printing build surfaces and advanced security detection devices. Far-infrared heating technology meets crystal diamond coating.",
  keywords: [
    "graphene build surface",
    "3D printing heated bed",
    "far-infrared heating",
    "Aetnus",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aetnus.com",
    siteName: "Aetnus",
    title: "Aetnus — Precision-Engineered Technology",
    description:
      "Graphene 3D printing build surfaces with far-infrared heating technology.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aetnus — Precision-Engineered Technology",
  },
  metadataBase: new URL("https://aetnus.com"),
};

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <CartProvider>
            {children}
            <CartDrawer />
          </CartProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
