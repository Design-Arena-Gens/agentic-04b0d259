"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Главная" },
  { href: "/services", label: "Услуги" },
  { href: "/blog", label: "Блог" },
  { href: "/admin", label: "CRM • Админ" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/60 backdrop-blur-md">
      <div className="container-soft flex h-16 items-center justify-between">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-slate-900"
        >
          Aurora AutoCare
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative transition-all duration-200 hover:text-slate-900"
            >
              <span>{link.label}</span>
              <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#7b9cff] to-[#9ee3d7] transition-transform duration-200 ease-out hover:scale-x-100" />
            </Link>
          ))}
          <a
            href="tel:+79991231212"
            className="inline-flex items-center rounded-full bg-gradient-to-r from-[#7b9cff] to-[#6ae3d3] px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-[#6b8cff]/30 transition hover:shadow-lg hover:shadow-[#6b8cff]/40"
          >
            +7 (999) 123-12-12
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full border border-slate-200 p-2 text-slate-600 transition hover:border-slate-300 hover:text-slate-900 md:hidden"
          aria-label="Меню"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-t border-white/40 bg-white/80 pb-4 pt-2 backdrop-blur-md md:hidden"
          >
            <div className="container-soft flex flex-col gap-3 text-sm font-medium text-slate-600">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-white/60 bg-white/70 px-4 py-3 shadow-sm shadow-slate-200/40 transition hover:bg-white/90 hover:text-slate-900"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:+79991231212"
                className="flex items-center justify-center rounded-xl bg-gradient-to-r from-[#7b9cff] to-[#6ae3d3] px-4 py-3 text-white shadow-md shadow-[#6b8cff]/30"
              >
                +7 (999) 123-12-12
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
