import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import Preloader from "@/components/Preloader";
import { meta, site } from "@/lib/site";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(site.url),
  ...meta("/", `${site.name} | Air cargo and freight forwarding, Woodbridge ON`,
    "Shipping, freight forwarding and worldwide air cargo from Woodbridge, Ontario. Request a quote or call MicAngel Global."),
  twitter: { card: "summary_large_image" },
};
export const viewport = { themeColor: "#05070d" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-CA" data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/display.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Preloader />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
