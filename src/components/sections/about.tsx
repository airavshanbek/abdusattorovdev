"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

export default function About() {
  return (
    <section id="about" className="mt-24 scroll-mt-28">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        variants={fadeUp}
        className="glass-card rounded-2xl p-6 sm:p-8"
      >
        <h3 className="text-2xl font-semibold">About Me</h3>
        <p className="mt-4 leading-relaxed text-zinc-300">
          I am currently studying Management at TDTU while simultaneously diving deep into
          software engineering at School 21, focusing on C, Linux, and Bash.
        </p>
        <p className="mt-3 leading-relaxed text-zinc-400">
          My mindset is built around disciplined time management, productivity, and daily
          self-improvement. I was also selected for an upcoming academic exchange program
          in Prague, Czech Republic.
        </p>
      </motion.div>
    </section>
  );
}
