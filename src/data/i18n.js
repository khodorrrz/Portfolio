import { FOLDER_CONTENT } from "./content.jsx";

export const translations = {
  en: {
    folderLabels: {
      "About Me": "About Me",
      Projects: "Projects",
      Skills: "Skills",
      Experience: "Experience",
      Education: "Education",
      Contact: "Contact",
    },
  },
  ar: {
    folderLabels: {
      "About Me": "عني",
      Projects: "المشاريع",
      Skills: "المهارات",
      Experience: "الخبرة",
      Education: "التعليم",
      Contact: "تواصل",
    },
  },
  fr: {
    folderLabels: {
      "About Me": "À propos",
      Projects: "Projets",
      Skills: "Compétences",
      Experience: "Expérience",
      Education: "Formation",
      Contact: "Contact",
    },
  },
};

export const LANG_CYCLE = ["en", "ar", "fr"];
export const LANG_LABELS = { en: "EN", ar: "العربية", fr: "FR" };

// Content is maintained in one canonical English source in content.jsx so
// every language stays accurate. Folder labels remain translated.
export function getLocalizedContent() {
  return FOLDER_CONTENT;
}
