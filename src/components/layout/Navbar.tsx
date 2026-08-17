"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, FileText } from "lucide-react";
import { greeting } from "@/config/portfolio";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Skills", href: "#skills" },
    { name: "Work Experiences", href: "#experience" },
    { name: "Open Source", href: "#projects" },
    { name: "Achievements", href: "#achievements" },
    { name: "Blogs", href: "#blogs" },
    { name: "Contact Me", href: "#contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
        isScrolled
          ? "glass-panel border-b border-[var(--card-border)] bg-[var(--background)]/85 py-3 shadow-lg backdrop-blur-md"
          : "bg-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo with Signature Font */}
        <Link
          href="#greeting"
          className="group flex items-center gap-2 rounded-lg p-1 focus:ring-2 focus:ring-[#3ABEF9] focus:outline-none"
        >
          <span className="font-agustina text-2xl font-bold tracking-wide text-[#3572EF] transition-transform duration-200 group-hover:scale-105 sm:text-3xl dark:text-[#3ABEF9]">
            {`< ${greeting.username} />`}
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[var(--foreground)] opacity-80 transition-colors hover:text-[#3572EF] hover:opacity-100 dark:hover:text-[#3ABEF9]"
            >
              {link.name}
            </a>
          ))}

          {/* Theme Switcher & Resume Button */}
          <div className="flex items-center gap-3 border-l border-slate-300 pl-4 dark:border-slate-800">
            <ThemeToggle />
            {greeting.resumeLink && (
              <Button
                href={greeting.resumeLink}
                external
                variant="primary"
                size="sm"
                icon={<FileText className="h-4 w-4" />}
              >
                Resume
              </Button>
            )}
          </div>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open navigation menu"}
            className="glass-panel rounded-xl p-2 text-[var(--foreground)] focus:ring-2 focus:ring-[#3ABEF9] focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="glass-panel space-y-3 border-b border-[var(--card-border)] bg-[var(--background)]/95 px-4 pt-3 pb-6 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-medium text-[var(--foreground)] hover:bg-[#3572EF]/10 hover:text-[#3572EF] dark:hover:text-[#3ABEF9]"
            >
              {link.name}
            </a>
          ))}
          {greeting.resumeLink && (
            <div className="pt-2">
              <Button
                href={greeting.resumeLink}
                external
                variant="primary"
                size="md"
                className="w-full"
                icon={<FileText className="h-4 w-4" />}
              >
                Resume
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
