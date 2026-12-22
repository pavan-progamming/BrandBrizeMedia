import { CLIENTS } from "../data/content";
import { useReveal } from "../hooks/useReveal";

export default function ClientLogos() {
  const ref = useReveal<HTMLDivElement>();
  const loop = [...CLIENTS, ...CLIENTS];

  return (
    <section id="clients" className="bg-paper py-20 sm:py-28">
      <div ref={ref} className="reveal container-edit mb-10">
        <p className="eyebrow">Brands We've Worked With</p>
      </div>

      <div className="relative overflow-hidden border-y border-hairline py-8">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent sm:w-32" />
        <div className="flex w-max animate-marquee gap-16 sm:gap-24">
          {loop.map((client, i) => (
            // REPLACE WITH CLIENT LOGO IMAGE — swap this text mark for an <img> once you have real logos
            <span
              key={`${client.name}-${i}`}
              className="whitespace-nowrap font-display text-xl italic text-muted/70 sm:text-2xl"
            >
              {client.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
