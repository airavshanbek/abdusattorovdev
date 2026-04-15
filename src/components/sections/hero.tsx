"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";
import { profileLinks, profilePhoto } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="hero" className="scroll-mt-28 pt-8 sm:pt-16">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="grid items-center gap-10 lg:grid-cols-[1fr_420px]"
      >
        <div className="max-w-3xl space-y-6">
          <motion.h1
            variants={fadeUp}
            className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl"
          >
            Hi, I&apos;m Ravshanbek Abdusattorov.
          </motion.h1>

          <motion.h2 variants={fadeUp} className="text-lg text-zinc-300 sm:text-2xl">
            Management Undergrad & Software Developer.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            Bridging the gap between effective management and deep technical engineering.
            Passionate about AI agents, low-level systems, and building scalable products.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-medium text-zinc-900 transition hover:bg-zinc-200"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>

            <a
              href={profileLinks.resume}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-white backdrop-blur transition hover:bg-white/10"
            >
              Resume
              <Download className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          initial={{ opacity: 0, x: 28, y: 8 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="relative mx-auto w-full max-w-[420px]"
        >
          <div className="hero-portrait-glow absolute -inset-4 -z-10" />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            className="hero-portrait-frame relative overflow-hidden rounded-[28px] border border-white/10 bg-zinc-900/40"
          >
            <div className="hero-portrait relative aspect-[3/4] w-full">
              <Image
                src={profilePhoto.src}
                alt={profilePhoto.alt}
                fill
                priority
                className="object-cover object-[center_18%]"
                sizes="(max-width: 1024px) 80vw, 420px"
              />
            </div>
          </motion.div>
          <p className="mt-3 text-center text-xs text-zinc-500">
            Rasmni yangilash uchun fayl yo&apos;li: <span className="font-mono">{profilePhoto.src}</span>
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
