import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { Navbar, NavbarFallback } from "@/app/navbar";
import { Footer } from "@/app/footer";
import { Notification } from "@/app/notification";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Taitosi - Find Your Next Job",
  description: "Find jobs and opportunities across Finland.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <Analytics />
      <body className="flex min-h-screen flex-col bg-white text-zinc-950 antialiased">
        <Suspense fallback={<NavbarFallback />}>
          <Navbar />
        </Suspense>
        <Suspense fallback={null}>
          <Notification />
        </Suspense>
        {children}
        <Footer />
      </body>
    </html>
  );
}
