import { ArrowUpRight } from "lucide-react";
import { WHAT_WE_DO } from "../data/content";
import { useReveal } from "../hooks/useReveal";

export default function WhatWeDo() {
  const headRef = useReveal<HTMLDivElement>();

  return (
    <section className="container-edit py-24 sm:py-32">
      <div ref={headRef} className="reveal mb-16 max-w-2xl sm:mb-20">
        <p className="eyebrow mb-5">What We Do</p>
        <h2 className="font-display text-4xl leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
          We don't just create content.
          <br />
          We create <em className="italic">connections</em>.
        </h2>
      </div>

      <div className="grid grid-cols-1 border-t border-hairline sm:grid-cols-2">
        {WHAT_WE_DO.map((item, i) => (
          <ServiceRow key={item.number} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}

function ServiceRow({
  item,
  index,
}: {
  item: (typeof WHAT_WE_DO)[number];
  index: number;
}) {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className="reveal group border-b border-hairline p-8 transition-colors duration-500 hover:bg-white sm:p-10"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div className="flex items-start justify-between">
        <span className="font-display text-lg text-muted">{item.number}</span>
        <ArrowUpRight
          size={20}
          className="text-ink opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
        />
      </div>
      <h3 className="mt-10 font-display text-2xl text-ink transition-transform duration-500 group-hover:-translate-y-1 sm:text-[28px]">
        {item.title}
      </h3>
      <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-muted">{item.description}</p>
    </div>
  );
}
