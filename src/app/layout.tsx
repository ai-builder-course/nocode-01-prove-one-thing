import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Greta's Dog Walks",
  description: "Morning and lunchtime dog walks around Pennard Park.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-look="garden" style={{ "--accent": "#3f7d4e" } as React.CSSProperties}>
      <body>{children}</body>
    </html>
  );
}
