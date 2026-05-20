import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shebuilds.florettevervloet.be"),
  title: "SHEBUILDS AI — Wachtlijst",
  description: "SHEBUILDS AI opent binnenkort. Schrijf je in op de wachtlijst.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "SHEBUILDS AI — Wachtlijst",
    description: "SHEBUILDS AI opent binnenkort. Schrijf je in op de wachtlijst.",
    type: "website",
    locale: "nl_BE",
    siteName: "SHEBUILDS",
  },
  twitter: {
    card: "summary_large_image",
    title: "SHEBUILDS AI — Wachtlijst",
    description: "SHEBUILDS AI opent binnenkort. Schrijf je in op de wachtlijst.",
  },
};

export const viewport: Viewport = {
  themeColor: "#002926",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        {children}

        {/* MailerLite Universal */}
        <Script id="mailerlite-universal" strategy="afterInteractive">
          {`
            (function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[])
            .push(arguments);},l=d.createElement(e),l.async=1,l.src=u,
            n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})
            (window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');
            ml('account', '303549');
          `}
        </Script>
      </body>
    </html>
  );
}
