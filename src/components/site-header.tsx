"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { NAV, FORUM } from "@/lib/forum";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-line bg-white/85 backdrop-blur-xl shadow-card"
          : "border-b border-transparent bg-white/0",
      )}
    >
      <div className="mx-auto flex h-18 max-w-[88rem] items-center justify-between gap-6 px-5 py-3 lg:px-8">
        <a href="#top" className="shrink-0">
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 xl:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-blue"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            className="hidden text-sm font-semibold text-muted transition-colors hover:text-navy lg:block"
            aria-label="Сменить язык"
          >
            RU
          </button>
          <a
            href={FORUM.registrationUrl}
            className="hidden rounded-full bg-red px-5 py-2.5 text-sm font-semibold text-white shadow-card transition-all hover:bg-red-600 hover:shadow-card-hover sm:inline-block"
          >
            Регистрация
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-line text-navy xl:hidden"
            aria-label="Меню"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      {open && (
        <div className="border-t border-line bg-white px-5 py-4 xl:hidden">
          <nav className="flex flex-col gap-1">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-ink/85 hover:bg-surface"
              >
                {item.label}
              </a>
            ))}
            <a
              href={FORUM.registrationUrl}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-red px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Регистрация
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
