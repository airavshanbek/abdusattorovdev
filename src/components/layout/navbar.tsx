"use client";

import Link from "next/link";
import { motion, type MotionValue } from "framer-motion";
import { navItems } from "@/data/portfolio";

type NavbarProps = {
  activeSection: string;
  progress: MotionValue<number>;
};

export default function Navbar({ activeSection, progress }: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 w-[min(1100px,92%)] rounded-2xl border border-white/10 bg-zinc-900/60 px-4 py-3 backdrop-blur-xl">
        <nav className="flex items-center justify-between gap-4">
          <Link href="#hero" className="text-sm font-semibold text-zinc-100">
            Ravshanbek
          </Link>

          <ul className="hidden items-center gap-1 sm:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={`#${item.id}`}
                    className={`rounded-lg px-3 py-2 text-sm transition ${
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <motion.div
          style={{ scaleX: progress }}
          className="mt-3 h-px origin-left bg-gradient-to-r from-sky-400/80 via-cyan-300/80 to-violet-400/80"
        />
      </div>
    </header>
  );
}
