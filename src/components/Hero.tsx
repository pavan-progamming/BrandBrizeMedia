import { ArrowUpRight, Play } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import logo from "../assets/logo.png";

export default function Hero() {
  const revealRef = useReveal<HTMLDivElement>();
  const visualRef = useReveal<HTMLDivElement>();

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="container-edit">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
          {/* Text column */}
          <div ref={revealRef} className="reveal lg:col-span-7">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-ink" />
              <p className="eyebrow">Creative Media Agency &middot; Est. 2026</p>
            </div>

            <h1 className="font-display text-[13vw] leading-[0.98] tracking-tight text-ink sm:text-[64px] lg:text-[76px]">
              We create content
              <br />
              that connects <em className="italic">brands</em>
              <br />
              to people.
            </h1>

            <p className="mt-8 max-w-md text-[15px] leading-relaxed text-muted sm:text-base">
              We shoot films and reels, manage social media and build websites and mobile apps that help people discover and use your brand.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 bg-ink px-7 py-4 text-[13px] font-medium uppercase tracking-widest2 text-paper transition-colors hover:bg-charcoal"
              >
                View Our Work
                <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-ink px-7 py-4 text-[13px] font-medium uppercase tracking-widest2 text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Start a Project
              </a>
            </div>

            <div className="mt-14 hidden items-center gap-4 sm:flex">
              <img src={logo} alt="" className="h-14 w-14 object-contain opacity-90" />
              <p className="max-w-[220px] text-xs leading-relaxed text-muted">
                Connects brand to customers — through content, not just cameras.
              </p>
            </div>
          </div>

          {/* Visual column */}
          <div ref={visualRef} className="reveal lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              {/* Featured reel frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-ink bg-charcoal">
                {/* REPLACE WITH FEATURED CLIENT REEL / VIDEO */}
                <div className="absolute inset-0 flex flex-col justify-between p-6 text-paper">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-paper/60">Featured Reel</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/40">
                      <Play size={14} className="ml-0.5 fill-paper text-paper" />
                    </span>
                  </div>
                  <div>
                    <p className="font-display text-2xl italic">Project Name</p>
                    <p className="mt-1 text-[11px] uppercase tracking-widest2 text-paper/50">
                      Client Category &middot; Video Production
                    </p>
                  </div>
                </div>
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_60%)]" />
              </div>

              {/* Floating secondary frame */}
              <div className="absolute -bottom-8 -left-8 hidden w-40 border border-ink bg-paper p-3 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.25)] sm:block">
                <div className="aspect-square w-full border border-hairline bg-white" />
                <p className="mt-2 text-[10px] uppercase tracking-widest2 text-muted">Social Media Content</p>
              </div>

              <div className="absolute -top-6 -right-6 hidden w-32 rotate-3 border border-ink bg-paper p-2.5 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.25)] sm:block">
                <div className="aspect-[3/4] w-full border border-hairline bg-white" />
                <p className="mt-1.5 text-[9px] uppercase tracking-widest2 text-muted">Reels</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-edit mt-20 text-ink/70 sm:mt-28">
        <BridgeDivider />
      </div>
    </section>
  );
}

function BridgeDivider() {
  return (
    <svg viewBox="0 0 960 60" fill="none" className="h-10 w-full text-ink/25 sm:h-14" aria-hidden="true">
      <path
        d="M0 50 C 160 50, 200 8, 480 8 C 760 8, 800 50, 960 50"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}
