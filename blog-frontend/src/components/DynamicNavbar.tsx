"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";

type NavLink = {
  id: number;
  label: string;
  href: string;
  isExternal?: boolean;
  isButtonLink?: boolean;
};

type NavbarData = {
  title?: string;
  links?: NavLink[];
};

export default function DynamicNavbar() {
  const [navbar, setNavbar] = useState<NavbarData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchNavbarData = async () => {
    try {
      setLoading(true);
      const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1337";
      const apiUrl = `${apiBaseUrl}/api/navigation?populate[navbar][populate]=links`;
      
      const res = await axios.get(apiUrl);
      const data = res.data?.data?.navbar || null;
      setNavbar(data);
    } catch (err) {
      console.error("Error fetching navbar:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNavbarData();
  }, []); // Empty dependency array - runs once on mount

  if (loading || !navbar) {
    return (
      <nav className="bg-gray-100 p-4 text-center text-gray-500">
        Loading navigation...
      </nav>
    );
  }

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          {navbar.title || "MyBlogSite"}
        </Link>

        <div className="flex gap-6 items-center">
          {navbar.links?.map((link) => {
            const baseClass = `transition text-lg font-medium ${
              link.isButtonLink
                ? "bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700"
                : "text-gray-700 hover:text-blue-600"
            }`;

            if (link.isExternal) {
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={baseClass}
                >
                  {link.label}
                </a>
              );
            }

            return (
              <Link key={link.id} href={link.href} className={baseClass}>
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}