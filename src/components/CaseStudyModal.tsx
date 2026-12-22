import { useEffect } from "react";
import { X } from "lucide-react";
import type { Project } from "../data/content";

export default function CaseStudyModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-ink/70 px-4 py-10 backdrop-blur-sm sm:py-16"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.client} case study`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-paper"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center border border-ink bg-paper transition-colors hover:bg-ink hover:text-paper"
        >
          <X size={18} />
        </button>

        {/* REPLACE WITH PROJECT IMAGE / VIDEO */}
        <div className="aspect-video w-full border-b border-hairline bg-charcoal" />

        <div className="p-8 sm:p-12">
          <p className="eyebrow">{project.industry}</p>
          <h3 className="mt-3 font-display text-3xl italic text-ink sm:text-4xl">{project.client}</h3>

          <dl className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <Field label="Objective" value={project.objective} />
            <Field label="What We Did" value={project.whatWeDid} />
            <Field label="Content Created" value={project.contentCreated} />
            <Field label="Result" value={project.result} />
          </dl>

          <div className="mt-10 flex flex-wrap gap-2 border-t border-hairline pt-8">
            {project.services.map((s) => (
              <span
                key={s}
                className="border border-hairline px-3 py-1.5 text-[11px] uppercase tracking-widest2 text-muted"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="eyebrow mb-2">{label}</dt>
      <dd className="text-[14px] leading-relaxed text-charcoal">{value}</dd>
    </div>
  );
}
