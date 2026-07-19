import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REDLUMB OS",
  description: "Internal Operating System for REDLUMB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}