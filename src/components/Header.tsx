"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white border-b">
      <div className="max-w-4xl mx-auto flex items-center justify-between p-4 sm:p-6">
        <Link href="/" className="text-lg font-semibold">
          Public AI Harm Ledger
        </Link>

        <nav className="hidden sm:flex items-center gap-4">
          <Link
            href="/"
            className={`text-sm ${pathname === "/" ? "text-black font-semibold" : "text-gray-700 hover:underline"}`}
          >
            Home
          </Link>

          <Link
            href="/about"
            className={`text-sm ${pathname === "/about" ? "text-black font-semibold" : "text-gray-700 hover:underline"}`}
          >
            Why / Method
          </Link>
        </nav>

        <div className="sm:hidden">
          <button
            aria-label="Menu"
            onClick={() => setOpen(!open)}
            className="p-2 rounded-md border"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="sm:hidden border-t">
          <div className="max-w-4xl mx-auto p-4 flex flex-col gap-2">
            <Link href="/" onClick={() => setOpen(false)} className={pathname === "/" ? "font-semibold" : "text-gray-700"}>
              Home
            </Link>
            <Link href="/about" onClick={() => setOpen(false)} className={pathname === "/about" ? "font-semibold" : "text-gray-700"}>
              Why / Method
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
