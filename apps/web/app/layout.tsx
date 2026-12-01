import type { Metadata } from "next";
import Script from "next/script";
import { Playfair_Display, Manrope } from "next/font/google";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { AppChrome } from "@/components/layout/AppChrome";
import { I18nProvider } from "@/components/providers/I18nProvider";
import { ChatHeaderActionsProvider } from "@/components/chat/ChatHeaderActionsProvider";
import { CtaTracker } from "@/components/analytics/cta-tracker";
import { PageWrapper } from "./PageWrapper";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "HerBecoming — Women's Growth & Knowledge Platform",
    template: "%s | HerBecoming",
  },
  description:
    "A knowledge magazine and practice platform for women's growth: self-awareness, relationships, career and wealth, conversation scripts, real-life cases, and A Mentor — an AI guide grounded in the platform's editorial knowledge.",
  metadataBase: new URL("https://herbecoming.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "HerBecoming — Women's Growth & Knowledge Platform",
    description:
      "A knowledge magazine for women's growth: longform essays, conversation scripts, real-life cases, thinking frameworks, and A Mentor — an AI companion grounded in the platform's editorial knowledge.",
    url: "/",
    siteName: "HerBecoming",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HerBecoming — a knowledge magazine for women's growth, relationships, career and self-worth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HerBecoming — Women's Growth & Knowledge Platform",
    description:
      "Essays, scripts, cases and frameworks for women's growth — plus A Mentor, an AI companion grounded in editorial knowledge.",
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
  const siteSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "HerBecoming",
        url: "https://herbecoming.app",
        description:
          "A knowledge magazine and practice platform for women's growth: cognition, relationships, career and wealth, with conversation scripts, real-life cases and A Mentor.",
      },
      {
        "@type": "Organization",
        name: "HerBecoming",
        url: "https://herbecoming.app",
        logo: "https://herbecoming.app/apple-touch-icon.png",
      },
    ],
  };

  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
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
        {/* Ads: popunder (per network instructions, right before </head>; one per page) */}
        <Script
          data-cfasync="false"
          src="https://abscloud.org/1/0006b5ca32ce28ab25883d83386c572e"
          strategy="afterInteractive"
        />
      </head>
      <body className="antialiased bg-surface text-on-surface flex flex-col min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
        <CtaTracker />
        <AuthProvider>
          <I18nProvider>
            <ChatHeaderActionsProvider>
              <AppChrome />
              <PageWrapper>
                {children}
              </PageWrapper>
            </ChatHeaderActionsProvider>
          </I18nProvider>
        </AuthProvider>
        {/* Ads: social bar (per network instructions, right before </body>) */}
        <Script
          data-cfasync="false"
          src="https://bauval.org/14/be109a0f3747021cd0a6f6da8883eea6"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
