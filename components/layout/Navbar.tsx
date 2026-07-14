"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#020d0d]/90 backdrop-blur-xl border-b border-teal-900/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-350 mx-auto px-8 md:px-16 lg:px-24">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-1">
            {/* Dot-grid logo mark */}
            <div className="grid grid-cols-3 gap-0.75 mr-2.5">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-1 h-1 rounded-full ${
                    i === 4 ? "bg-teal-400" : "bg-teal-700/70"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-bold tracking-[0.25em] text-white uppercase">
              DRAWBRIDGE
            </span>
          </Link>

          {/* Desktop Nav — right side */}
          <div className="hidden md:flex items-center gap-10">
            <ul className="flex items-center gap-8">
              {NAV_LINKS.filter((l) => l.label !== "Home").map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs font-medium tracking-[0.18em] uppercase text-gray-400 hover:text-teal-400 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Button
              render={<Link href="#contact" />}
              className="text-xs font-semibold tracking-[0.18em] uppercase text-teal-400 border border-teal-500/50 px-5 py-2.5 hover:bg-teal-500/10 hover:border-teal-400 transition-all duration-200 rounded-none bg-transparent h-auto"
            >
              GET IN TOUCH
            </Button>
          </div>

          {/* Mobile Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-gray-300 hover:text-teal-400 hover:bg-transparent transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#020d0d]/98 backdrop-blur-xl border-b border-teal-900/30 py-8 px-8">
          <ul className="flex flex-col gap-5 mb-8">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm tracking-[0.2em] uppercase text-gray-400 hover:text-teal-400 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button
            render={<Link href="#contact" onClick={() => setMenuOpen(false)} />}
            className="text-xs font-semibold tracking-[0.18em] uppercase text-teal-400 border border-teal-500/50 px-6 py-3 hover:bg-teal-500/10 transition-all rounded-none bg-transparent h-auto"
          >
            GET IN TOUCH
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
