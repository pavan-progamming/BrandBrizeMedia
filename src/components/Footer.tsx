import { CONTACT, NAV_LINKS } from "../data/content";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-paper pt-20">
      <div className="container-edit border-t border-hairline pb-10 pt-14">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
          <div>
            <img src={logo} alt="Brand Bridge Media" className="h-12 w-12 object-contain" />
            <p className="mt-5 text-[11px] uppercase tracking-widest2 text-muted">
              Connects Brand To Customers
            </p>
          </div>

          <div>
            <p className="eyebrow mb-5">Quick Links</p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-[13px] text-charcoal transition-colors hover:text-muted">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Social</p>
            <ul className="space-y-3">
              <li>
                <a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="text-[13px] text-charcoal transition-colors hover:text-muted">
                  Instagram
                </a>
              </li>
              <li>
                <a href={CONTACT.youtube} target="_blank" rel="noreferrer" className="text-[13px] text-charcoal transition-colors hover:text-muted">
                  YouTube
                </a>
              </li>
              <li>
                <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="text-[13px] text-charcoal transition-colors hover:text-muted">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="text-[13px] text-charcoal transition-colors hover:text-muted">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-hairline pt-8 text-[11px] uppercase tracking-widest2 text-muted">
          <p>&copy; 2026 Brand Bridge Media. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
