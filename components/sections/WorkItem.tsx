import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { projectFrame, type Project } from "@/lib/projects";
import { WorkCover } from "./WorkCover";

type WorkItemProps = {
  item: Project;
  index: number;
};

export function WorkItem({ item, index }: WorkItemProps) {
  const isEven = index % 2 === 1;
  const frame = projectFrame(item.slug);

  return (
    <Reveal
      className={`grid items-center gap-8 border-t border-line py-12 max-md:[direction:ltr] md:grid-cols-[1fr_1.15fr] md:gap-16 md:py-16 ${
        isEven ? "md:[direction:rtl]" : ""
      }`}
    >
      <Link
        href={`/work/${item.slug}`}
        aria-label={`View ${item.title} case study`}
        className={`group block ${isEven ? "md:[direction:ltr]" : ""}`}
      >
        <WorkCover src={item.cover} alt={item.coverAlt} label={`Frame ${frame}`} />
      </Link>
      <div className={isEven ? "md:[direction:ltr]" : ""}>
        <span className="mb-4 block font-mono text-[13px] text-ink-faint">
          Frame {frame} · {item.year}
        </span>
        <h3 className="mb-4 font-display text-[clamp(26px,3.4vw,38px)] font-normal text-ink">
          {item.title}
        </h3>
        <p className="mb-6 max-w-[440px] leading-[1.5] text-ink-dim">{item.excerpt}</p>
        <div className="mb-8 flex flex-wrap gap-2.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="border border-line px-2.5 py-[5px] font-mono text-[11px] text-ink-dim uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
        <Link
          href={`/work/${item.slug}`}
          className="group inline-flex cursor-pointer items-center gap-2 border-b border-line-strong pb-1 font-mono text-[13px] text-ink transition-[border-color,gap,color] duration-[250ms] hover:gap-3 hover:border-accent hover:text-accent"
        >
          View case study →
        </Link>
      </div>
    </Reveal>
  );
}
