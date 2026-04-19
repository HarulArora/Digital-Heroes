import { Suspense } from "react";
import type { Metadata } from "next";
import "./globals.css";

export const unstable_instant = { prefetch: 'static' };

export const metadata: Metadata = {
  title: "Digital Heroes | Golf for Good",
  description: "Track your golf scores, support charities, and win monthly prize draws.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={<div className="loading-shell" />}>
          {children}
        </Suspense>
      </body>
    </html>
  );
}
