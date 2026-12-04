import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Poppins } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const siteUrl = getSiteUrl();
const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Unionville | Condominium living in historic Unionville",
    template: "%s | Unionville",
  },
  description:
    "Register for suite news and upcoming releases at a new condominium in historic Unionville, Markham, steps from Main Street and close to Unionville GO.",
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: siteUrl,
    siteName: "Unionville",
    title: "Unionville | Condominium living in historic Unionville",
    description:
      "Register for suite news, pricing updates and upcoming releases in Unionville, Markham.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Unionville | Condominium living in historic Unionville",
    description:
      "Register for suite news and upcoming releases in Unionville, Markham.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${poppins.variable}`}
    >
      {gtmId ? <GoogleTagManager gtmId={gtmId} /> : null}
      <body>{children}</body>
    </html>
  );
}
