import { TESTIMONIALS_PLACEHOLDER } from "../data/content";
import { useReveal } from "../hooks/useReveal";

export default function Testimonials() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="container-edit py-24 sm:py-32">
      <div ref={ref} className="reveal mb-14 sm:mb-16">
        <p className="eyebrow">What Our Clients Say</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {TESTIMONIALS_PLACEHOLDER.map((n) => (
          <div key={n} className="flex flex-col justify-between border border-hairline p-8">
            <p className="font-display text-lg italic leading-snug text-muted">
              {/* REPLACE WITH REAL CLIENT TESTIMONIAL */}
              [Client testimonial will be added here]
            </p>
            <div className="mt-10 border-t border-hairline pt-4">
              <p className="text-[12px] font-medium uppercase tracking-widest2 text-ink">Client Name</p>
              <p className="text-[11px] uppercase tracking-widest2 text-muted">Company</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
