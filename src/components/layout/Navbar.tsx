"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white">
      <nav className="mx-auto max-w-6xl px-6 py-5 md:px-12 lg:px-20">
        {/* Top Navigation */}
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-semibold text-[#C9A24B]"
            onClick={() => setMenuOpen(false)}
          >
            Rel Beauty
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/"
              className="text-sm text-black transition hover:text-[#C9A24B]"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="text-sm text-black transition hover:text-[#C9A24B]"
            >
              About Us
            </Link>

            <Link
              href="/courses"
              className="text-sm text-black transition hover:text-[#C9A24B]"
            >
              Courses
            </Link>

            <Link
              href="/contact"
              className="text-sm text-black transition hover:text-[#C9A24B]"
            >
              Contact Us
            </Link>

            <Link
              href="/admissions"
              className="bg-[#C9A24B] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#E0BD68]"
            >
              Apply Now
            </Link>

            <Link
              href="/courses"
              className="border border-[#C9A24B] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#C9A24B]"
            >
              Explore Courses
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center border border-[#C9A24B] text-black md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span className="text-2xl">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="mt-5 border-t border-gray-200 pt-5 md:hidden">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="text-sm text-black transition hover:text-[#C9A24B]"
              >
                Home
              </Link>

              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                className="text-sm text-black transition hover:text-[#C9A24B]"
              >
                About Us
              </Link>

              <Link
                href="/courses"
                onClick={() => setMenuOpen(false)}
                className="text-sm text-black transition hover:text-[#C9A24B]"
              >
                Courses
              </Link>

              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="text-sm text-black transition hover:text-[#C9A24B]"
              >
                Contact Us
              </Link>

              <Link
                href="/admissions"
                onClick={() => setMenuOpen(false)}
                className="bg-[#C9A24B] px-6 py-3 text-center text-sm font-semibold text-black transition hover:bg-[#E0BD68]"
              >
                Apply Now
              </Link>

              <Link
                href="/courses"
                onClick={() => setMenuOpen(false)}
                className="border border-[#C9A24B] px-6 py-3 text-center text-sm font-semibold text-black transition hover:bg-[#C9A24B]"
              >
                Explore Courses
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
