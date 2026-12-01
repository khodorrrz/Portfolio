import { SectionBody } from "./SectionBody.jsx";

export function Timeline({ sections, title }) {
  return (
    <div className="timeline">
      <div className="timeline__line" aria-hidden="true" />
      {sections.map((section) => (
        <div className="timeline__item" key={section.heading}>
          <span className="timeline__dot" aria-hidden="true" />
          <div className="timeline__content">
            <h2>{section.heading}</h2>
            <SectionBody section={section} title={title} />
          </div>
        </div>
      ))}
    </div>
  );
}
