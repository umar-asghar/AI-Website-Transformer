import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Full Website Transformer",
  description: "Turn any outdated website into a modern, high-converting experience."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
