import type { Metadata, Viewport } from "next";
import "./globals.css";
import ClientLayout from "./client-layout";

const SITE_URL = process.env.SITE_URL ?? "https://canvas-ten-virid.vercel.app";
const DESCRIPTION =
  "An online gallery for discovering and collecting original contemporary art from emerging and established artists worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Canvas — Discover & Collect Original Art",
  description: DESCRIPTION,
  // Link previews: what iMessage, Slack, LinkedIn etc. show when someone
  // shares a Canvas link. The image is src/app/opengraph-image.png.
  openGraph: {
    title: "Canvas — Discover & Collect Original Art",
    description: DESCRIPTION,
    siteName: "Canvas",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  // iPhone: open full-screen (no Safari bars) when launched from the home screen
  appleWebApp: {
    capable: true,
    title: "Canvas",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#1A1A1A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-gallery-bg text-gallery-text font-sans" suppressHydrationWarning>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
