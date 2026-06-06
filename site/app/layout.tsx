import type { Metadata } from "next";
// Self-hosted OFL faces (free; swap seam = the --font-* vars in globals.css).
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/pixelify-sans";
import "@fontsource-variable/archivo";
import "@fontsource/tinos/400.css";
import "@fontsource/tinos/700.css";
import "@fontsource/vt323/400.css";
import "./globals.css";
import { site } from "./lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    url: site.url,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="paper" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
