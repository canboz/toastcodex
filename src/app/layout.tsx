import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Toastcodex",
  description: "Built with Next.js.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full font-sans antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
