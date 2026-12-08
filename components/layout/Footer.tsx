import Link from "next/link";
import { Wrap } from "./Wrap";

export function Footer() {
  return (
    <footer className="relative z-[2] border-t border-line py-8 font-mono text-[11px] tracking-[0.05em] text-ink-faint uppercase">
      <Wrap className="flex w-full flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
        <span>© 2026 Iris Calder — All rights reserved</span>
        <span>
          Developed by{" "}
          <a
            href="https://technibas.com"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-line-strong text-ink-dim transition-[border-color,color] duration-200 hover:border-accent hover:text-accent"
          >
            Tech Nibas
          </a>
        </span>
        <Link
          href={{ pathname: "/", hash: "top" }}
          className="cursor-pointer border-b border-transparent text-ink-dim transition-[border-color] duration-200 hover:border-ink-dim"
        >
          Back to top ↑
        </Link>
      </Wrap>
    </footer>
  );
}
