import { SectionBody } from "./SectionBody.jsx";

export function WindowSection({ section, title }) {
  return (
    <section className="desktop-window__section">
      <h2>{section.heading}</h2>
      <SectionBody section={section} title={title} />
    </section>
  );
}
