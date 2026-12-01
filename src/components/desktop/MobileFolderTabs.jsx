import { translations } from "../../data/i18n.js";

function MobileFolderTab({ isActive, title, label, onOpen }) {
  return (
    <button
      className={`mobile-folder-tab${isActive ? " mobile-folder-tab--active" : ""}`}
      onClick={() => onOpen(title)}
      type="button"
    >
      {label}
    </button>
  );
}

export function MobileFolderTabs({ folders, lang, openWindow, onOpen }) {
  return (
    <div className="desktop-screen__mobile-folders">
      {folders.map((folder) => (
        <MobileFolderTab
          key={folder}
          isActive={openWindow === folder}
          label={translations[lang]?.folderLabels?.[folder] ?? folder}
          onOpen={onOpen}
          title={folder}
        />
      ))}
    </div>
  );
}
