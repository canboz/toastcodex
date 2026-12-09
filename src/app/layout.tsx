import type { Metadata } from "next";
import "./globals.css";
import { THEME_INITIALIZER } from "@/lib/theme";

export const metadata: Metadata = {
  title: "Toast Builder",
  description: "Customize toast notifications, test their behavior, save presets, and copy a reusable TypeScript configuration.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full font-sans antialiased" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: THEME_INITIALIZER }} /></head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
