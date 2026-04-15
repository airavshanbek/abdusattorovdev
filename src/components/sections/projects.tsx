"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";
import { projects, type Project } from "@/data/portfolio";

type ProjectsProps = {
  onSelectProject: (project: Project) => void;
};

export default function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <section id="projects" className="mt-24 scroll-mt-28">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
      >
        <motion.h3 variants={fadeUp} className="text-2xl font-semibold">
          Projects
        </motion.h3>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <motion.button
              key={project.id}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              onClick={() => onSelectProject(project)}
              className="glass-card group rounded-2xl p-5 text-left transition hover:border-sky-400/30"
            >
              <div className="flex items-center justify-between gap-3">
                <h4 className="text-lg font-medium text-zinc-100">{project.title}</h4>
                <ExternalLink className="h-4 w-4 text-zinc-400 transition group-hover:text-zinc-200" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {project.shortDescription}
              </p>
              <p className="mt-4 text-xs uppercase tracking-wide text-zinc-500">
                Click for details
              </p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
