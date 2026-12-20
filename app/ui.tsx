"use client";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { useState, useRef } from "react";
export function Header({ name, links }: { name: string; links: string[][] }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [open, toggle] = useState(false);
  return (
    <header className="flex items-center justify-between">
      <Link href="/" className="flex items-center gap-3 font-semibold text-lg">
        <svg width="32" height="32" viewBox="-16 -16 32 32" aria-hidden>
          {Array.from({ length: 6 }, (_, i) => (
            <rect
              key={i}
              x="-2"
              y="-16"
              width="4"
              height="32"
              fill="currentColor"
              transform={"rotate(" + i * 30 + ")"}
            />
          ))}
        </svg>
        {name}
      </Link>
      <nav className={open ? "open" : ""}>
        {links.slice(0, 4).map(([k, t]) => (
          <Link key={k} href={"/" + k}>
            {t}
          </Link>
        ))}
        <details>
          <summary>Explore ⌄</summary>
          <aside>
            {links.slice(4).map(([k, t]) => (
              <Link key={k} href={"/" + k}>
                {t}
              </Link>
            ))}
          </aside>
        </details>
      </nav>
      <div className="flex gap-4 items-center">
        <button
          aria-label="Switch theme"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          <Moon className="moon" size={20} />
          <Sun className="sun" size={20} />
        </button>
        <Link className="pill" href="/contact">
          Contact <ArrowUpRight size={16} />
        </Link>
        <button
          className="mobile"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.main
        initial={{ y: 10 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.main>
    </MotionConfig>
  );
}
export type Photo = { url: string; alt: string; w: number; h: number };
export function Gallery({ photos }: { photos: Photo[] }) {
  const ref = useRef<HTMLDialogElement>(null),
    [i, set] = useState(0);
  if (!photos.length) return null;
  const move = (d: number) => set((i + d + photos.length) % photos.length);
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 my-10">
      {photos.map((p, j) => (
        <button
          key={j}
          className="block w-full mb-4"
          onClick={() => {
            set(j);
            ref.current?.showModal();
          }}
        >
          <Image
            src={p.url}
            alt={p.alt}
            width={p.w}
            height={p.h}
            sizes="(max-width:640px) 100vw,50vw"
            className="w-full rounded-lg"
          />
        </button>
      ))}
      <dialog
        ref={ref}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <Image
          src={photos[i].url}
          width={1600}
          height={1100}
          className="max-h-[78vh] object-contain"
          alt={photos[i].alt}
        />
        <div className="flex justify-between gap-4 p-4">
          <button onClick={() => move(-1)}>Previous</button>
          {photos[i].alt}
          <button onClick={() => move(1)}>Next</button>
          <button aria-label="Close" onClick={() => ref.current?.close()}>
            <X />
          </button>
        </div>
      </dialog>
    </div>
  );
}
