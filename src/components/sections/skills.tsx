"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";
import { skills } from "@/data/portfolio";

function SkillTag({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-zinc-200 backdrop-blur">
      {label}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="mt-24 scroll-mt-28">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={stagger}
        className="space-y-8"
      >
        <motion.h3 variants={fadeUp} className="text-2xl font-semibold">
          Skills
        </motion.h3>

        <motion.div variants={fadeUp}>
          <p className="mb-4 text-sm uppercase tracking-wide text-zinc-400">Technical</p>
          <div className="flex flex-wrap gap-3">
            {skills.technical.map((skill) => (
              <SkillTag key={skill} label={skill} />
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp}>
          <p className="mb-4 text-sm uppercase tracking-wide text-zinc-400">Soft Skills</p>
          <div className="flex flex-wrap gap-3">
            {skills.soft.map((skill) => (
              <SkillTag key={skill} label={skill} />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
