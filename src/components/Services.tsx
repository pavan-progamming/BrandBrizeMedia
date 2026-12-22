import { Check } from "lucide-react";
import { SERVICES } from "../data/content";
import { useReveal } from "../hooks/useReveal";

export default function Services() {
  const headRef = useReveal<HTMLDivElement>();
  const primary = SERVICES.filter((s) => s.primary);
  const secondary = SERVICES.filter((s) => !s.primary);

  return (
    <section id="services" className="container-edit py-24 sm:py-32">
      <div ref={headRef} className="reveal mb-16 max-w-2xl sm:mb-20">
        <p className="eyebrow mb-5">Services</p>
        <h2 className="font-display text-4xl leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
          Content, design and development.
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {primary.map((service, i) => (
          <ServiceCard key={service.number} service={service} index={i} emphasized />
        ))}
      </div>

      <div className="mt-16 sm:mt-20">
        <p className="eyebrow mb-8">Design, advertising & technology</p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {secondary.map((service, i) => (
            <ServiceCard key={service.number} service={service} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
  emphasized = false,
}: {
  service: (typeof SERVICES)[number];
  index: number;
  emphasized?: boolean;
}) {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal border p-8 ${
        emphasized ? "border-ink bg-white" : "border-hairline bg-transparent"
      }`}
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-lg text-muted">{service.number}</span>
        {service.comingSoon && <span className="bg-ink px-3 py-1 text-xs text-paper">Coming Soon</span>}
      </div>
      <h3 className="mt-5 font-display text-2xl text-ink">{service.title}</h3>
      <ul className="mt-6 space-y-2.5">
        {service.items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[13px] text-muted">
            <Check size={14} className="mt-0.5 shrink-0 text-ink/50" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
