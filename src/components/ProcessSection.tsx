import { WORKFLOW_STEPS } from "../data/content";
import { useReveal } from "../hooks/useReveal";

export default function ProcessSection() {
  const headRef = useReveal<HTMLDivElement>();

  return (
    <section id="process" className="bg-charcoal py-24 text-paper sm:py-32">
      <div className="container-edit">
        <div ref={headRef} className="reveal max-w-2xl">
          <p className="eyebrow text-paper/50">Content From The Real World</p>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            We don't believe great content
            <br />
            starts behind a laptop.
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-paper/60">
            It starts by understanding your business — then going there to shoot it.
          </p>
        </div>

        <ol className="relative mt-20 grid grid-cols-1 gap-x-6 gap-y-0 sm:mt-24 sm:grid-cols-2 lg:grid-cols-3">
          {WORKFLOW_STEPS.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function StepCard({
  step,
  index,
}: {
  step: (typeof WORKFLOW_STEPS)[number];
  index: number;
}) {
  const ref = useReveal<HTMLLIElement>();

  return (
    <li
      ref={ref}
      className="reveal border-t border-paper/15 py-8 pr-6"
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      <span className="font-display text-base text-paper/40">{step.number}</span>
      <h3 className="mt-4 font-display text-2xl italic">{step.title}</h3>
      <p className="mt-3 max-w-[240px] text-[13px] leading-relaxed text-paper/55">{step.description}</p>
    </li>
  );
}
