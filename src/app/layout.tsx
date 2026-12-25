import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Greta's Dog Walks",
  description: "Morning and lunchtime dog walks around Pennard Park.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-look="garden" style={{ "--accent": "#2d7f57" } as React.CSSProperties}>
      <body>{children}</body>
    </html>
  );
}
