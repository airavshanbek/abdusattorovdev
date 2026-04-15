"use client";

import { BriefcaseBusiness, GitBranch, Mail, Send } from "lucide-react";
import { profileLinks } from "@/data/portfolio";

const socials = [
  { name: "GitHub", href: profileLinks.github, icon: GitBranch },
  { name: "LinkedIn", href: profileLinks.linkedin, icon: BriefcaseBusiness },
  { name: "Telegram", href: profileLinks.telegram, icon: Send },
  { name: "Email", href: profileLinks.email, icon: Mail },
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
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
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
