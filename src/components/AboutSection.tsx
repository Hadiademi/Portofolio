"use client";

import { skills } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { AnimateOnScroll } from "./ui/AnimateOnScroll";

const categoryLabels: Record<string, string> = {
  ai: "AI & Machine Learning",
  frontend: "Frontend",
  backend: "Backend",
  tools: "Tools & Platforms",
};

export function AboutSection() {
  const categories = ["ai", "frontend", "backend", "tools"] as const;

  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="About Me"
          subtitle="AI Engineer focused on building intelligent compliance solutions"
        />

        <div className="grid gap-12 md:grid-cols-2">
          {/* Bio */}
          <AnimateOnScroll>
            <div className="space-y-4">
              <p className="text-base leading-relaxed text-text-secondary">
                I&apos;m an AI Engineer specializing in building intelligent solutions
                for the financial compliance sector. With a deep understanding of
                Anti-Money Laundering (AML) processes and modern AI technologies,
                I create tools that transform how banks and financial institutions
                handle compliance.
              </p>
              <p className="text-base leading-relaxed text-text-secondary">
                My work focuses on leveraging Large Language Models, Natural
                Language Processing, and machine learning to automate complex
                compliance workflows — from gap analysis to MROS reporting.
              </p>
              <p className="text-base leading-relaxed text-text-secondary">
                I believe AI should augment human expertise, not replace it.
                Every tool I build is designed to empower compliance teams with
                better insights and faster decision-making.
              </p>
            </div>
          </AnimateOnScroll>

          {/* Skills */}
          <AnimateOnScroll delay={0.2}>
            <div className="space-y-6">
              {categories.map((category) => (
                <div key={category}>
                  <h3 className="mb-3 text-sm font-medium uppercase tracking-wider text-accent-blue">
                    {categoryLabels[category]}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills
                      .filter((s) => s.category === category)
                      .map((skill) => (
                        <span
                          key={skill.name}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-text-secondary transition-colors hover:border-accent-blue/30 hover:text-text-primary"
                        >
                          {skill.name}
                        </span>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
