import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATLASHC",
  description: "Official platform for ATLASHC media and technology."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-surface font-sans antialiased">{children}</body>
    </html>
  );
}
