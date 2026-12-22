import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data/content";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-editorial ${
        scrolled || open ? "bg-paper/90 backdrop-blur-md border-b border-hairline" : "bg-transparent"
      }`}
    >
      <nav className="container-edit flex h-20 items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label="Brand Bridge Media home">
          <img src={logo} alt="Brand Bridge Media" className="h-10 w-10 object-contain" />
          <span className="hidden font-sans text-sm font-semibold tracking-[0.18em] uppercase sm:inline">
            Brand Bridge Media
          </span>
        </a>

        <div className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium uppercase tracking-widest2 text-charcoal transition-colors hover:text-muted"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="border border-ink px-5 py-2.5 text-[13px] font-medium uppercase tracking-widest2 transition-colors hover:bg-ink hover:text-paper"
          >
            Let's Work Together
          </a>
        </div>

        <button
          className="p-2 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <div
        className={`fixed inset-0 top-20 z-40 bg-paper transition-transform duration-500 ease-editorial md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 py-10">
          <div className="flex flex-col gap-8">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-4xl italic text-ink"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="w-full border border-ink px-5 py-4 text-center text-[13px] font-medium uppercase tracking-widest2"
          >
            Let's Work Together
          </a>
        </div>
      </div>
    </header>
  );
}
