"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CountUp } from "@/components/ui/CountUp";
import { Inspector } from "@/components/ui/Inspector";
import { Reveal } from "@/components/ui/Reveal";
import { Wrap } from "@/components/layout/Wrap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { homeHref } from "@/lib/navigation";
import { getProject, projectFrame, type Project } from "@/lib/projects";

const ease = [0.16, 0.84, 0.44, 1] as const;

const metaStagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const metaItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

type CaseStudyProps = {
  project: Project;
};

function CaseStudyHero({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const words = project.title.split(" ");

  return (
    <section className="section-frame section-frame--hero">
      <Wrap>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <Link
            href={homeHref(pathname, "#work")}
            className="group mb-10 inline-flex cursor-pointer items-center gap-2 font-mono text-xs tracking-wide text-ink-dim uppercase transition-colors duration-[250ms] hover:text-accent"
          >
            <motion.span
              className="inline-block"
              whileHover={reduceMotion ? undefined : { x: -4 }}
              transition={{ duration: 0.2, ease }}
            >
              ←
            </motion.span>
            Back to work
          </Link>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
        >
          <Eyebrow>
            Frame {projectFrame(project.slug)} / {project.year}
          </Eyebrow>
        </motion.div>

        <h1 className="mb-8 max-w-[900px] font-display text-[clamp(36px,7vw,84px)] leading-[1.05] font-normal text-ink">
          {words.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="mr-[0.25em] -mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-top"
            >
              {reduceMotion ? (
                <span>{word}</span>
              ) : (
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.15 + i * 0.06, ease }}
                >
                  {word}
                </motion.span>
              )}
            </span>
          ))}
        </h1>

        <motion.p
          className="mb-12 max-w-[620px] text-lg md:mb-16 leading-[1.5] text-ink-dim"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease }}
        >
          {project.excerpt}
        </motion.p>

        <motion.div
          className="grid grid-cols-2 gap-8 border-t border-line pt-8 md:grid-cols-4"
          variants={reduceMotion ? undefined : metaStagger}
          initial="hidden"
          animate="show"
        >
          {[
            { label: "Role", value: project.role },
            { label: "Timeline", value: project.timeline },
            { label: "Category", value: project.tag, className: "col-span-2 md:col-span-1" },
            {
              label: "Tools",
              value: project.tools.join(", "),
              className: "col-span-2 md:col-span-1",
            },
          ].map((item) => (
            <motion.div
              key={item.label}
              variants={reduceMotion ? undefined : metaItem}
              className={item.className}
            >
              <div className="mb-2 font-mono text-[11px] text-ink-faint uppercase">
                {item.label}
              </div>
              <div className="text-sm text-ink">{item.value}</div>
            </motion.div>
          ))}
        </motion.div>
      </Wrap>
    </section>
  );
}

function CaseStudyCover({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, { once: true, amount: 0.25 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const imageX = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const imageY = useTransform(springY, [-0.5, 0.5], [-8, 8]);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section className="section-frame section-frame--compact">
      <Wrap>
        <Inspector
          ref={frameRef}
          label={`Frame ${projectFrame(project.slug)} — Cover`}
          className="relative aspect-[3/2] p-[18px] md:aspect-[16/9]"
        >
          <motion.div
            ref={ref}
            className="work-canvas relative h-full overflow-hidden border border-line"
            initial={reduceMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
            animate={inView || reduceMotion ? { clipPath: "inset(0 0% 0 0)" } : undefined}
            transition={{ duration: 0.95, ease }}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
          >
            <motion.div
              className="absolute -inset-4"
              style={{ x: imageX, y: imageY }}
            >
              <Image
                src={project.cover}
                alt={project.coverAlt}
                fill
                priority
                sizes="(min-width: 1240px) 1160px, 100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </Inspector>
      </Wrap>
    </section>
  );
}

function ProcessSection({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });

  return (
    <section ref={sectionRef} className="section-frame">
      <Wrap>
        <Eyebrow>Process</Eyebrow>
        <Reveal
          as="h2"
          className="section-head max-w-[640px] font-display text-[clamp(28px,4vw,42px)] font-normal text-ink"
        >
          How it came together.
        </Reveal>

        <div className="relative grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="absolute top-[22px] right-0 left-0 hidden h-px md:block">
            <svg className="h-px w-full overflow-visible" preserveAspectRatio="none">
              <motion.line
                x1="0"
                y1="0.5"
                x2="100%"
                y2="0.5"
                stroke="var(--line-strong)"
                style={{ strokeDasharray: "6 6" }}
                initial={{ strokeDashoffset: 1000, opacity: 0 }}
                animate={
                  isInView && !reduceMotion
                    ? { strokeDashoffset: 0, opacity: 1 }
                    : reduceMotion
                      ? { strokeDashoffset: 0, opacity: 1 }
                      : undefined
                }
                transition={{ duration: 1.2, ease }}
              />
            </svg>
          </div>

          {project.process.map((step, i) => (
            <motion.div
              key={step.title}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -4, transition: { duration: 0.25, ease } }
              }
              className="group relative rounded-sm p-1 transition-colors duration-[250ms] hover:bg-accent-soft/30"
            >
              <motion.div
                className="relative z-[2] mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-bg font-mono text-xs text-accent transition-colors duration-[250ms] group-hover:border-accent"
                whileHover={reduceMotion ? undefined : { scale: 1.08 }}
                transition={{ duration: 0.25, ease }}
              >
                {String(i + 1).padStart(2, "0")}
              </motion.div>
              <h4 className="mb-2 font-display text-lg font-medium text-ink transition-colors duration-[250ms] group-hover:text-accent">
                {step.title}
              </h4>
              <p className="max-w-[220px] text-sm leading-[1.5] text-ink-dim">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

function MetricCard({
  num,
  label,
  index,
}: {
  num: string;
  label: string;
  index: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -6,
              transition: { duration: 0.25, ease },
            }
      }
      className="group"
    >
      <Inspector className="cursor-default p-6 transition-colors duration-[250ms] group-hover:border-accent/50">
        <CountUp
          value={num}
          delay={0.2 + index * 0.12}
          className="mb-2 block font-display text-[42px] text-accent"
        />
        <div className="font-mono text-[11px] text-ink-faint uppercase transition-colors duration-[250ms] group-hover:text-ink-dim">
          {label}
        </div>
      </Inspector>
    </motion.div>
  );
}

export function CaseStudy({ project }: CaseStudyProps) {
  const next = getProject(project.nextSlug);
  const reduceMotion = useReducedMotion();

  return (
    <article>
      <CaseStudyHero project={project} />
      <CaseStudyCover project={project} />

      <section className="section-frame">
        <Wrap className="grid grid-cols-1 gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <div>
            <Eyebrow>The problem</Eyebrow>
            <Reveal as="p" className="max-w-[560px] text-[17px] leading-relaxed text-ink-dim">
              {project.problem}
            </Reveal>
          </div>
          <div>
            <Eyebrow>Goals</Eyebrow>
            <ul className="space-y-4">
              {project.goals.map((goal, i) => (
                <Reveal
                  key={goal}
                  as="li"
                  delay={i * 0.08}
                  className="group flex cursor-default items-start gap-4 rounded-sm border border-transparent px-2 py-2 transition-[border-color,background] duration-[250ms] hover:border-line hover:bg-surface/40"
                >
                  <motion.span
                    className="mt-1 shrink-0 font-mono text-xs text-accent"
                    whileHover={reduceMotion ? undefined : { scale: 1.15 }}
                    transition={{ duration: 0.2 }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </motion.span>
                  <span className="text-[15px] leading-[1.5] text-ink-dim transition-colors duration-[250ms] group-hover:text-ink">
                    {goal}
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
        </Wrap>
      </section>

      <ProcessSection project={project} />

      <section className="section-frame">
        <Wrap>
          <Eyebrow>Outcome</Eyebrow>
          <div className="mb-12 grid grid-cols-1 gap-8 md:mb-16 md:grid-cols-3">
            {project.metrics.map((metric, i) => (
              <MetricCard key={metric.label} num={metric.num} label={metric.label} index={i} />
            ))}
          </div>
          <Reveal as="p" className="max-w-[680px] text-[17px] leading-relaxed text-ink-dim">
            {project.result}
          </Reveal>
        </Wrap>
      </section>

      {next && (
        <section className="section-frame section-frame--last">
          <Wrap>
            <Eyebrow>Next up</Eyebrow>
            <Link href={`/work/${next.slug}`} className="group block cursor-pointer">
              <motion.div
                className="flex flex-wrap items-end justify-between gap-6 border-b border-transparent pb-2 transition-[border-color] duration-[250ms] group-hover:border-line-strong"
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease }}
                whileHover={reduceMotion ? undefined : { x: 4 }}
              >
                <h3 className="font-display text-[clamp(32px,6vw,64px)] font-normal text-ink transition-colors duration-[250ms] group-hover:text-accent">
                  {next.title}
                </h3>
                <motion.span
                  className="mb-2 inline-flex items-center gap-2 font-mono text-sm text-ink-dim transition-colors duration-[250ms] group-hover:gap-3 group-hover:text-accent"
                >
                  View case study →
                </motion.span>
              </motion.div>
            </Link>
          </Wrap>
        </section>
      )}
    </article>
  );
}
