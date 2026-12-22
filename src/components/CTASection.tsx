import { useReveal } from "../hooks/useReveal";
import BridgeMotif from "./BridgeMotif";

export default function CTASection() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="relative overflow-hidden bg-ink py-28 text-paper sm:py-36">
      <BridgeMotif animate={false} className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full text-paper/10 sm:h-48" />

      <div ref={ref} className="reveal container-edit relative text-center">
        <h2 className="font-display text-4xl leading-[1.05] sm:text-6xl lg:text-7xl">
          Ready to build
          <br />
          your brand's <em className="italic">next chapter?</em>
        </h2>
        <p className="mx-auto mt-6 max-w-sm text-[15px] leading-relaxed text-paper/60">
          Tell us what you're building. We'll figure out what to create.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="bg-paper px-8 py-4 text-[13px] font-medium uppercase tracking-widest2 text-ink transition-colors hover:bg-paper/90"
          >
            Start a Project
          </a>
          <a
            href="#work"
            className="border border-paper/40 px-8 py-4 text-[13px] font-medium uppercase tracking-widest2 text-paper transition-colors hover:border-paper"
          >
            View Our Work
          </a>
        </div>
      </div>
    </section>
  );
}
