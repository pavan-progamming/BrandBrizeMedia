import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS } from "../data/content";

const published = PROJECTS.filter(p => p.video);
const reels = published.length ? published : ["Orbit", "Forma", "Tide"].map((name, i) => ({
  client: name, image: `/demo-${i}.jpg`, video: `/demo-${i}.webm`,
}));

export default function PortfolioGrid() {
  const [index, setIndex] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const start = useRef(0);
  const count = reels.length;
  const current = reels[index];
  const move = (step: number) => setIndex(i => (i + step + count) % count);

  useEffect(() => {
    const player = video.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.4) player.pause();
      else if (!reduced) void player.play().catch(() => {});
    }, { threshold: 0.4 });
    observer.observe(player);
    return () => observer.disconnect();
  }, [index]);

  function preview(step: number) {
    if (count < 2) return null;
    const item = reels[(index + step + count) % count];
    return (
      <button type="button" aria-label={`Show ${item.client}`} onClick={() => move(step)}
        className="relative hidden aspect-[9/16] w-[26%] overflow-hidden bg-ink sm:block">
        <video src={item.video} poster={item.image} muted playsInline preload={item.image ? "none" : "metadata"}
          aria-hidden="true" className="h-full w-full object-cover opacity-70 grayscale transition duration-500 hover:scale-105 hover:opacity-100 hover:grayscale-0" />
      </button>
    );
  }

  return (
    <section id="work" aria-labelledby="work-title" aria-roledescription="carousel"
      className="container-edit scroll-mt-16 py-20 sm:py-28"
      onKeyDown={e => {
        if (e.target === video.current) return;
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}>
      <h2 id="work-title" className="mb-10 text-center font-display text-4xl sm:text-5xl lg:text-6xl">
        Our Clients’ <em>Work</em>
      </h2>
      <div className="mx-auto max-w-[1060px]">
        <div className="flex touch-pan-y items-center justify-center gap-[3%]"
          onTouchStart={e => { start.current = e.touches[0].clientX; }}
          onTouchEnd={e => {
            const dx = e.changedTouches[0].clientX - start.current;
            if (Math.abs(dx) > 55) move(dx < 0 ? 1 : -1);
          }}>
          {preview(-1)}
          <div className="relative aspect-[9/16] w-full max-w-[min(40vh,380px)] bg-ink sm:w-[36%]">
            <video key={index} ref={video} controls muted playsInline loop src={current.video}
              poster={current.image} aria-label={current.client} className="h-full w-full object-contain" />
            {!published.length && <span className="pointer-events-none absolute left-4 top-4 bg-paper px-3 py-1 text-[10px] uppercase tracking-widest">Demo reel</span>}
          </div>
          {preview(1)}
        </div>
        <div className="mx-auto mt-7 flex max-w-md items-center justify-between">
          <button aria-label="Previous reel" disabled={count < 2} onClick={() => move(-1)}
            className="rounded-full border border-ink p-3 hover:bg-ink hover:text-paper disabled:invisible"><ArrowLeft size={20} /></button>
          <p aria-live="polite" className="px-3 text-center text-sm">
            {current.client} <span className="ml-2 text-xs text-muted">{index + 1} / {count}</span>
          </p>
          <button aria-label="Next reel" disabled={count < 2} onClick={() => move(1)}
            className="rounded-full border border-ink p-3 hover:bg-ink hover:text-paper disabled:invisible"><ArrowRight size={20} /></button>
        </div>
      </div>
    </section>
  );
}
