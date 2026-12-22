import { useReveal } from "../hooks/useReveal";

const STATS = [
  { value: "10+", label: "Client Projects" },
  { value: "2026", label: "Established" },
  { value: "Content", label: "First Approach" },
];

export default function TrustSection() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="border-y border-hairline bg-white">
      <div ref={ref} className="reveal container-edit grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:items-center lg:py-20">
        <div className="lg:col-span-6">
          <p className="eyebrow mb-4">Built Through Real Client Work</p>
          <p className="max-w-md font-display text-2xl leading-snug text-ink sm:text-3xl">
            From local businesses to growing brands, we've worked directly with
            businesses to create content designed for real audiences.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6 lg:col-span-6 lg:gap-10 lg:border-l lg:border-hairline lg:pl-10">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-4xl text-ink sm:text-5xl">{stat.value}</p>
              <p className="mt-2 text-[11px] font-medium uppercase tracking-widest2 text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
