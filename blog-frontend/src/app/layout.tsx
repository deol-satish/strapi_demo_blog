import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import DynamicNavbar from "../components/DynamicNavbar"; // ✅ import your navbar

// Google fonts setup (unchanged)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Basic metadata
export const metadata: Metadata = {
  title: "MyBlogSite",
  description: "Announcements, blogs, and about us — powered by Strapi",
};

// Root layout
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}
      >
        {/* ✅ Strapi dynamic navbar always visible at top */}
        <DynamicNavbar />

        {/* ✅ All your page content */}
        <main className="pt-6 min-h-screen">{children}</main>
      </body>
    </html>
  );
}
