import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { buildMetadata } from "@/lib/metadata";
import { siteGraph } from "@/lib/jsonLd";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display font used by the original for large headlines and stat numbers.
const cabinet = localFont({
  variable: "--font-cabinet",
  display: "swap",
  src: [
    { path: "../fonts/CabinetGrotesk-Bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/CabinetGrotesk-Black.woff2", weight: "900", style: "normal" },
  ],
});

export const metadata: Metadata = buildMetadata({
  title: "TeraCode · Sandbox and Review",
  description: "Run code for AI agents with TeraCode Sandbox or check GitHub pull requests with TeraCode Review.",
});

/* Paints the browser chrome (mobile address bar, PWA splash) in the page
   background rather than the default white. */
export const viewport: Viewport = {
  themeColor: "#110f0d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${cabinet.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={siteGraph} />
        {children}
      </body>
    </html>
  );
}
