"use client";

import { Mail, Phone, Send } from "lucide-react";
import { profileLinks } from "@/data/portfolio";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" />
    </svg>
  );
}

const socials = [
  { name: "Phone", href: profileLinks.phone, icon: Phone },
  { name: "Email", href: profileLinks.email, icon: Mail },
  { name: "Instagram", href: profileLinks.instagram, icon: InstagramIcon },
  { name: "Telegram", href: profileLinks.telegram, icon: Send },
];

export default function Contact() {
  return (
    <footer id="contact" className="mt-24 scroll-mt-28 border-t border-white/10 pt-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h4 className="text-xl font-semibold">Let&apos;s connect</h4>
          <p className="mt-2 text-sm text-zinc-400">
            Open to collaboration, internships, and ambitious product ideas.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socials.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              aria-label={name}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="rounded-xl border border-white/15 bg-white/5 p-3 text-zinc-200 transition hover:bg-white/10"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>

      <p className="mt-8 text-xs text-zinc-500">
        © {new Date().getFullYear()} Ravshanbek Abdusattorov. All rights reserved.
      </p>
    </footer>
  );
}
