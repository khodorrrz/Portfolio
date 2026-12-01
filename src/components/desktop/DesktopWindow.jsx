import { useEffect, useRef, useState } from "react";
import { FOLDER_CONTENT } from "../../data/content.js";
import { translations } from "../../data/i18n.js";
import {
  ProjectFilter,
  matchesProjectFilter,
} from "../content/ProjectFilter.jsx";
import { Timeline } from "../content/Timeline.jsx";
import { WindowSection } from "../content/WindowSection.jsx";

export function DesktopWindow({ className = "", title, lang = "en", onClose }) {
  const sections = FOLDER_CONTENT[title];
  const displayTitle = translations[lang]?.folderLabels?.[title] ?? title;
  const closeRef = useRef(null);
  const [projectFilter, setProjectFilter] = useState("All");

  useEffect(() => {
    setProjectFilter("All");
  }, [title]);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const visibleSections =
    title === "Projects"
      ? sections?.filter((section) => matchesProjectFilter(section, projectFilter))
      : sections;

  return (
    <section
      className={`desktop-window ${className}`.trim()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="desktop-window-title"
    >
      <header className="desktop-window__header">
        <strong id="desktop-window-title">{displayTitle}</strong>
        <button
          ref={closeRef}
          aria-label="Close window"
          className="desktop-window__close"
          onClick={onClose}
          type="button"
        >
          x
        </button>
      </header>
      <div className="desktop-window__body">
        {title === "Projects" && sections ? (
          <ProjectFilter value={projectFilter} onChange={setProjectFilter} />
        ) : null}
        {sections ? (
          title === "Experience" ? (
            <Timeline sections={sections} title={title} />
          ) : (
            visibleSections.map((section) => (
              <WindowSection key={section.heading} section={section} title={title} />
            ))
          )
        ) : (
          <>
            <p>{title}</p>
            <p>Placeholder content for the {title} folder.</p>
          </>
        )}
      </div>
    </section>
  );
}
