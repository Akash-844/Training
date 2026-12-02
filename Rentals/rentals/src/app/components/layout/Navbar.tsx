"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Container from "../ui/Container";
import Link from "next/link";
import Image from "next/image";
import Toggle from "./Toggle";
import ThemeToggle from "./ThemeToggle";
import Logo from "../../../../public/images/logo/rental-logo.svg";

const navLinks = [
  { label: "Browse", href: "/browse" },
  { label: "List your things", href: "/host" },
  { label: "How it works", href: "/how-it-works" }
];

const Navbar = () => {
  // Manage mobile menu visibility
  const [open, setOpen] = useState(false);

  return (
    <header className="relative w-full bg-[#171310] text-white">
      <Container className="max-w-\[1400px]">
        <nav className="flex h-16 items-center justify-between gap-3 xl:gap-8">
          {/* Left section */}
          <div className="flex min-w-0 items-center gap-4 xl:gap-8">
            {/* Rental logo */}
            <Link href="/" className="shrink-0">
              <Image
                src={Logo}
                alt="Rental logo"
                width={120}
                height={40}
                className="h-8 w-auto"
                priority
              />
            </Link>

            {/* Desktop navigation links */}
            <div className="hidden items-center gap-7 xl:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="whitespace-nowrap font-semibold text-[#BDBBB9] transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right section */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4 xl:gap-6">
            <div className="hidden md:block">
              <Toggle />
            </div>

            {/* Login link */}
            <Link
              href="/login"
              className="hidden whitespace-nowrap text-lg font-semibold text-white hover:text-gray-300 md:inline-flex"
            >
              Log in
            </Link>

            {/* Theme selector */}
            <ThemeToggle />

            {/* Desktop Open in app button */}
            <button
              type="button"
              className="hidden cursor-pointer whitespace-nowrap rounded-xl border border-[#45413E] px-4 py-2.5 text-sm font-semibold hover:bg-white/10 xl:block"
            >
              Open in app
            </button>

            {/* Mobile hamburger button */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((prev) => !prev)}
              className="cursor-pointer rounded-lg p-2 hover:bg-white/10 xl:hidden"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile navigation menu */}
        {open && (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full z-40 flex flex-col gap-2 border-t border-[#45413E] bg-[#171310] p-4 shadow-lg xl:hidden"
          >
            {/* Navigation links */}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 font-medium text-[#BDBBB9] hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile login */}
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-3 font-medium hover:bg-white/10 md:hidden"
            >
              Log in
            </Link>

            {/* Mobile Open in app button */}
            <button
              type="button"
              className="mt-2 cursor-pointer rounded-xl border border-[#45413E] px-4 py-3 font-medium hover:bg-white/10"
            >
              Open in app
            </button>
          </div>
        )}
      </Container>
    </header>
  );
};

export default Navbar;
