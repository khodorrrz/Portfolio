import { getTagIcon } from "../../data/tagIcons.js";
import { ContactForm } from "./ContactForm.jsx";
import { CopyButton } from "./CopyButton.jsx";

function getSectionLinks(section) {
  if (section.links) return section.links;
  if (section.link) {
    return [{ href: section.link, label: section.linkLabel ?? "GitHub" }];
  }
  return [];
}

export function SectionBody({ section, title }) {
  const links = getSectionLinks(section);
  const showCopy =
    (section.heading === "Email" || section.heading === "Phone") &&
    Boolean(section.body);

  return (
    <>
      {section.meta ? (
        <p className="desktop-window__meta">{section.meta}</p>
      ) : null}
      {section.image ? (
        <img
          className="desktop-window__image"
          src={section.image}
          alt=""
          loading="lazy"
        />
      ) : null}
      {section.body ? <p>{section.body}</p> : null}
      {section.items ? (
        <ul className="desktop-window__list">
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {section.tags ? (
        <div className="desktop-window__tags">
          {section.tags.map((tag) => {
            const icon = getTagIcon(tag);
            return (
              <span className="desktop-window__tag" key={tag} title={tag}>
                {icon ? (
                  <span aria-hidden="true" className="desktop-window__tag-icon">
                    {icon}
                  </span>
                ) : null}
                {tag}
              </span>
            );
          })}
        </div>
      ) : null}
      {links.length > 0 || showCopy ? (
        <div className="desktop-window__links">
          {links.map((link) => (
            <a
              className="desktop-window__link"
              href={link.href}
              key={link.href}
              rel="noopener noreferrer"
              target={link.href.startsWith("http") ? "_blank" : undefined}
            >
              {link.label}
            </a>
          ))}
          {showCopy ? <CopyButton value={section.body} /> : null}
        </div>
      ) : null}
      {title === "Contact" && section.heading === "Send a Message" ? (
        <ContactForm />
      ) : null}
    </>
  );
}
