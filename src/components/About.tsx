import { useReveal } from "../hooks/useReveal";

export default function About() {
  const textRef = useReveal<HTMLDivElement>();
  const founderRef = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <div className="container-edit grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
        <div ref={textRef} className="reveal lg:col-span-7">
          <p className="eyebrow mb-5">About</p>
          <h2 className="font-display text-4xl leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            Bridge the gap between
            <br />
            your brand and your <em className="italic">customer.</em>
          </h2>
          <p className="mt-8 max-w-lg text-[15px] leading-relaxed text-muted">
            Brand Bridge Media was built with a simple idea: good businesses
            deserve good storytelling. We work closely with businesses to
            understand what they offer, capture it professionally and turn it
            into content that people actually want to watch.
          </p>
        </div>

        <div ref={founderRef} className="reveal lg:col-span-5">
          <div className="border border-hairline p-8 sm:p-10">
            {/* REPLACE WITH FOUNDER PHOTOGRAPH */}
            <div className="aspect-square w-full max-w-[180px] border border-hairline bg-paper" />
            <p className="mt-6 font-display text-2xl italic text-ink">Pavan</p>
            <p className="mt-1 text-[12px] uppercase tracking-widest2 text-muted">
              Founder / Creative &amp; Digital Media
            </p>
            <p className="mt-6 text-[13px] leading-relaxed text-muted">
              {/* REPLACE WITH FOUNDER INTRODUCTION */}
              [Founder introduction will be added here.]
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
