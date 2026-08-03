import { useEffect, useRef } from "react";
import type { SkillContent } from "../data/skillModals";

type Props = {
  content: SkillContent;
  onClose: () => void;
};

export default function SkillModal({ content, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const mailto = `mailto:hello@bolutifebankole.com?subject=${encodeURIComponent(
    content.ctaSubject
  )}`;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-modal-title"
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>

        <p className="modal-eyebrow">{content.eyebrow}</p>
        <h2 id="skill-modal-title" className="modal-title">
          {content.title}
        </h2>

        {content.paragraphs.map((paragraph, i) => (
          <p className="cs-prose" key={i}>
            {paragraph}
          </p>
        ))}

        <h3 className="modal-subhead">{content.workHeading}</h3>
        <ul className="modal-projects">
          {content.projects.map((project) => (
            <li key={project.name} className="modal-project">
              <p className="modal-project__name">{project.name}</p>
              <p className="modal-project__kind">{project.kind}</p>
              <p className="modal-project__body">{project.body}</p>
            </li>
          ))}
        </ul>

        <a href={mailto} className="pill pill--solid">
          {content.ctaLabel}
        </a>
      </div>
    </div>
  );
}
