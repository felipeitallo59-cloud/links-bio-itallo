import type { Metadata, Viewport } from "next";
import { Manrope, Poppins, Yellowtail } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { basePath, pageUrl, profile } from "@/data/links";
import "./globals.css";

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

/** Mesma fonte do site de vagas, usada no banner de vagas. */
const poppins = Poppins({
  variable: "--font-poppins-src",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const signature = Yellowtail({
  variable: "--font-yellowtail",
  subsets: ["latin"],
  weight: "400",
});

const title = profile.seoTitle;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description: profile.description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: pageUrl }],
  alternates: { canonical: pageUrl },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    title,
    description: profile.description,
    type: "profile",
    url: pageUrl,
    siteName: profile.name,
    locale: "pt_BR",
    images: [
      { url: profile.photo, width: 720, height: 720, alt: `Foto de ${profile.name}` },
    ],
  },
  twitter: {
    card: "summary",
    title,
    description: profile.description,
    images: [{ url: profile.photo, alt: `Foto de ${profile.name}` }],
  },
  icons: { icon: `${basePath}/icon.png`, apple: `${basePath}/icon.png` },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${sans.variable} ${signature.variable} ${poppins.variable} antialiased`}
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
