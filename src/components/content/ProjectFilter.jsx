const PROJECT_FILTERS = [
  "All",
  "AI/RAG",
  "Full-Stack",
  "ML",
  "Tooling",
  "Security & QA",
];

export function matchesProjectFilter(section, filter) {
  if (filter === "All") return true;
  const heading = section.heading;
  if (filter === "AI/RAG") return heading.includes("RAG");
  if (filter === "Full-Stack")
    return heading.includes("Khadamati") || heading.includes("LiraTrack");
  if (filter === "ML") return heading.includes("ASL");
  if (filter === "Tooling")
    return (
      heading.includes("Compiler") ||
      heading.includes("Security") ||
      heading.includes("QA Orchestrator")
    );
  if (filter === "Security & QA")
    return heading.includes("Security") || heading.includes("QA Orchestrator");
  return true;
}

export function ProjectFilter({ value, onChange }) {
  return (
    <div className="project-filter" role="tablist" aria-label="Project filters">
      {PROJECT_FILTERS.map((filter) => (
        <button
          key={filter}
          type="button"
          role="tab"
          aria-selected={value === filter}
          className={`project-filter__pill${value === filter ? " project-filter__pill--active" : ""}`}
          onClick={() => onChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
