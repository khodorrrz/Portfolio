export function FolderIcon({ title, label, onOpen }) {
  return (
    <button
      className="desktop-folder"
      onClick={() => onOpen(title)}
      type="button"
    >
      <span className="desktop-folder__icon" aria-hidden="true">
        <svg viewBox="0 0 64 52" role="presentation">
          <path
            d="M6 14a6 6 0 0 1 6-6h14l5 6h21a6 6 0 0 1 6 6v20a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8V14Z"
            fill="#f1bf42"
          />
          <path
            d="M4 20a6 6 0 0 1 6-6h42a6 6 0 0 1 6 6v4H4v-4Z"
            fill="#ffd56a"
          />
        </svg>
      </span>
      <span className="desktop-folder__label">{label}</span>
    </button>
  );
}
