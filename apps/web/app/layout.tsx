import type { Metadata } from "next";
import Script from "next/script";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { GlobalHeader } from "@/components/ui/GlobalHeader";
import { I18nProvider } from "@/components/providers/I18nProvider";
import { ChatHeaderActionsProvider } from "@/components/chat/ChatHeaderActionsProvider";
import { PageWrapper } from "./PageWrapper";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "HerBecoming — AI Mentor for Career, Relationship & Life Decisions",
    template: "%s | HerBecoming",
  },
  description:
    "Talk through real decisions about work, relationships, and who you're becoming. HerBecoming is an AI mentor that helps you think clearly — not just chat.",
  metadataBase: new URL("https://herbecoming.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "HerBecoming — AI Mentor for Career, Relationship & Life Decisions",
    description:
      "Talk through real decisions about work, relationships, and who you're becoming.",
    url: "/",
    siteName: "HerBecoming",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HerBecoming — AI mentor for career, relationship and life decisions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HerBecoming — AI Mentor for Career, Relationship & Life Decisions",
    description:
      "Talk through real decisions about work, relationships, and who you're becoming.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <head>
        <Script
          defer
          data-domain="herbecoming.app"
          src="https://plausible.shipsolo.io/js/script.js"
          strategy="afterInteractive"
        />
        <Script
          defer
          data-site-id="herbecoming"
          src="https://feedback-hub.youyouguoke.workers.dev/widget.js"
          strategy="afterInteractive"
        />
      </head>
      <body className="antialiased bg-background text-on-background flex flex-col min-h-screen">
        <AuthProvider>
          <I18nProvider>
            <ChatHeaderActionsProvider>
              <GlobalHeader />
              <PageWrapper>
                {children}
              </PageWrapper>
            </ChatHeaderActionsProvider>
          </I18nProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
