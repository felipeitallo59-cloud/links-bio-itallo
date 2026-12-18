import type { Metadata, Viewport } from "next";
import { Manrope, Mrs_Saint_Delafield, Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { basePath, profile } from "@/data/links";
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

const signature = Mrs_Saint_Delafield({
  variable: "--font-mrs",
  subsets: ["latin"],
  weight: "400",
});

const title = `${profile.name} | Links`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description: profile.description,
  openGraph: {
    title,
    description: profile.description,
    type: "profile",
    locale: "pt_BR",
    images: [{ url: profile.photo, width: 720, height: 720, alt: profile.name }],
  },
  twitter: {
    card: "summary",
    title,
    description: profile.description,
    images: [profile.photo],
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
