import { useCallback, useEffect, useState } from "react";
import { DEFAULT_MOBILE_FOLDER, DESKTOP_FOLDERS } from "../../config/app.js";
import { translations } from "../../data/i18n.js";
import { BootScreen } from "./BootScreen.jsx";
import { DesktopWindow } from "./DesktopWindow.jsx";
import { FolderIcon } from "./FolderIcon.jsx";
import { MobileFolderTabs } from "./MobileFolderTabs.jsx";

export default function DesktopScreen({
  isBooting,
  isMobile,
  isVisible,
  lang = "en",
  opacity,
  screenRect,
}) {
  const [openWindow, setOpenWindow] = useState(null);

  const syncOpenWindow = useCallback((next) => {
    setOpenWindow(next);
    if (next && DESKTOP_FOLDERS.includes(next)) {
      const encoded = `#${encodeURIComponent(next)}`;
      if (window.location.hash !== encoded) {
        history.replaceState(null, "", encoded);
      }
    } else if (!next) {
      if (window.location.hash) {
        history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search,
        );
      }
    }
  }, []);

  useEffect(() => {
    if (!isVisible || isBooting) {
      setOpenWindow(null);
      return;
    }

    if (isMobile) {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (DESKTOP_FOLDERS.includes(hash)) {
        setOpenWindow(hash);
        return;
      }
      setOpenWindow((currentWindow) => currentWindow ?? DEFAULT_MOBILE_FOLDER);
      return;
    }

    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (DESKTOP_FOLDERS.includes(hash)) {
      setOpenWindow(hash);
    }
  }, [isBooting, isMobile, isVisible]);

  useEffect(() => {
    const readHash = () => {
      const raw = decodeURIComponent(window.location.hash.slice(1));
      if (DESKTOP_FOLDERS.includes(raw)) setOpenWindow(raw);
      else if (!raw) setOpenWindow(null);
    };
    if (isVisible && !isBooting) readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, [isVisible, isBooting]);

  if (!isVisible || !screenRect) return null;

  if (isMobile) {
    return (
      <section
        className="desktop-screen desktop-screen--mobile"
        style={{ opacity }}
      >
        <div className="desktop-screen__mobile-shell">
          <MobileFolderTabs
            folders={DESKTOP_FOLDERS}
            lang={lang}
            onOpen={syncOpenWindow}
            openWindow={openWindow}
          />

          {openWindow ? (
            <DesktopWindow
              className="desktop-window--mobile"
              lang={lang}
              title={openWindow}
              onClose={() => syncOpenWindow(null)}
            />
          ) : (
            <section className="desktop-screen__mobile-placeholder">
              <p>Tap a folder to open it.</p>
            </section>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="desktop-screen">
      <div
        className="desktop-screen__anchor"
        style={{
          left: `${screenRect.left}px`,
          opacity,
          top: `${screenRect.top}px`,
          width: `${screenRect.width}px`,
          height: `${screenRect.height}px`,
        }}
      >
        <div className="desktop-screen__surface">
          {isBooting ? (
            <BootScreen />
          ) : (
            <>
              <div className="desktop-screen__folders">
                {DESKTOP_FOLDERS.map((folder) => (
                  <FolderIcon
                    key={folder}
                    label={translations[lang]?.folderLabels?.[folder] ?? folder}
                    title={folder}
                    onOpen={syncOpenWindow}
                  />
                ))}
              </div>

              {openWindow ? (
                <DesktopWindow
                  lang={lang}
                  title={openWindow}
                  onClose={() => syncOpenWindow(null)}
                />
              ) : null}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
