import type { Metadata } from "next";
import "../theme/colors.css";
import "./globals.css";
import contact from "../content/contact.json";

export const metadata: Metadata = {
  title: `${contact.shop_name} - sarees in Madurai`,
  description: `${contact.shop_name}, ${contact.address ?? "Madurai"}`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><meta name="viewport" content="width=device-width, initial-scale=1" /></head>
      <body>{children}</body>
    </html>
  );
}
