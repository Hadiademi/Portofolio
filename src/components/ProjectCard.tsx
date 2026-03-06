"use client";

import { motion } from "framer-motion";
import { Project } from "@/types";
import { GlassCard } from "./ui/GlassCard";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <GlassCard className="group h-full hover:scale-[1.02]">
        {/* Gradient accent top */}
        <div
          className={`mb-4 h-1 w-12 rounded-full bg-gradient-to-r ${project.gradient}`}
        />

        {/* Icon */}
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5">
          <svg
            className="h-6 w-6 text-accent-blue"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={project.icon}
            />
          </svg>
        </div>

        {/* Content */}
        <h3 className="mb-2 text-lg font-semibold text-text-primary">
          {project.title}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-text-secondary">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-white/5 px-3 py-1 text-xs text-text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
