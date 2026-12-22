import { WHY_US } from "../data/content";
import { useReveal } from "../hooks/useReveal";

export default function WhyUs() {
  const headRef = useReveal<HTMLDivElement>();

  return (
    <section className="border-y border-hairline bg-white py-24 sm:py-32">
      <div className="container-edit">
        <div ref={headRef} className="reveal mb-16 sm:mb-20">
          <p className="eyebrow mb-5">Why Brands Choose Us</p>
          <h2 className="max-w-xl font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
            A creative partner that shows up — literally.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item, i) => (
            <Item key={item.number} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Item({ item, index }: { item: (typeof WHY_US)[number]; index: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${index * 70}ms` }}>
      <span className="font-display text-lg text-muted">{item.number}</span>
      <h3 className="mt-5 font-display text-xl text-ink">{item.title}</h3>
      <p className="mt-3 text-[13px] leading-relaxed text-muted">{item.description}</p>
    </div>
  );
}
