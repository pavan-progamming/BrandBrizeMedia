import { useState, type FormEvent, type ReactNode } from "react";
import { Camera, Mail, MessageCircle } from "lucide-react";
import { CONTACT, CONTACT_NEEDS, WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "../data/content";
import { useReveal } from "../hooks/useReveal";

export default function Contact() {
  const ref = useReveal<HTMLDivElement>();
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // NOTE: this form is UI-only. Wire it to a backend or a service like
    // Formspree / Getform by posting `e.currentTarget` to your endpoint here.
    setSent(true);
  }

  return (
    <section id="contact" className="bg-white py-24 sm:py-32">
      <div ref={ref} className="reveal container-edit grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-5">Contact</p>
          <h2 className="font-display text-4xl leading-[1.05] text-ink sm:text-5xl">Let's talk.</h2>
          <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-muted">
            Tell us a little about your business and what you need. We'll get back
            to you to plan next steps.
          </p>

          <div className="mt-12 space-y-4 border-t border-hairline pt-8">
            <ContactLink
              icon={<Mail size={16} />}
              label={CONTACT.email}
              href={`mailto:${CONTACT.email}`}
            />
            <ContactLink
              icon={<Camera size={16} />}
              label="Instagram"
              href={CONTACT.instagram}
            />
            <ContactLink
              icon={<MessageCircle size={16} />}
              label="WhatsApp"
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center border border-hairline p-10 text-center">
              <p className="font-display text-2xl italic text-ink">Message received.</p>
              <p className="mt-3 max-w-xs text-[13px] text-muted">
                Thanks for reaching out — we'll get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Field label="Name" name="name" required />
              <Field label="Business / Brand" name="business" />
              <Field label="Email" name="email" type="email" required />
              <Field label="Phone" name="phone" type="tel" />

              <div className="sm:col-span-2">
                <label htmlFor="need" className="mb-2 block text-[11px] font-medium uppercase tracking-widest2 text-muted">
                  What are you looking for?
                </label>
                <select
                  id="need"
                  name="need"
                  className="w-full border border-hairline bg-transparent px-4 py-3.5 text-sm text-ink focus:border-ink"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  {CONTACT_NEEDS.map((need) => (
                    <option key={need} value={need}>
                      {need}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-2 block text-[11px] font-medium uppercase tracking-widest2 text-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full border border-hairline bg-transparent px-4 py-3.5 text-sm text-ink focus:border-ink"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-ink px-8 py-4 text-[13px] font-medium uppercase tracking-widest2 text-paper transition-colors hover:bg-charcoal sm:w-auto"
                >
                  Let's Talk
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-[11px] font-medium uppercase tracking-widest2 text-muted">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full border border-hairline bg-transparent px-4 py-3.5 text-sm text-ink focus:border-ink"
      />
    </div>
  );
}

function ContactLink({ icon, label, href }: { icon: ReactNode; label: string; href: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="flex items-center gap-3 text-[13px] text-charcoal transition-colors hover:text-muted"
    >
      <span className="flex h-9 w-9 items-center justify-center border border-hairline">{icon}</span>
      {label}
    </a>
  );
}
