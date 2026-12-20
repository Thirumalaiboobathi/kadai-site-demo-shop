import type { Metadata, Viewport } from "next";
import "../theme/colors.css";
import "./globals.css";
import contact from "../content/contact.json";

export const metadata: Metadata = {
  title: `${contact.shop_name} - sarees in Madurai`,
  description: `${contact.shop_name}, ${contact.address ?? "Madurai"}. Silk and cotton sarees, offers, timings and contact.`,
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#8a1538" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
