import { useEffect, useRef, useState } from "react";
import {
  DESKTOP_BOOT_DURATION_MS,
  DESKTOP_BOOT_START_DELAY_MS,
  DESKTOP_FOLDERS,
  MOBILE_SCREEN_UI_DELAY_MS,
} from "./config/app.js";
import { useIsMobile } from "./hooks/useIsMobile.js";
import { useLanguage } from "./hooks/useLanguage.js";
import { useRoomReturn } from "./hooks/useRoomReturn.js";
import DesktopScreen from "./components/desktop/DesktopScreen.jsx";
import Scene from "./components/scene/Scene.jsx";
import { ErrorBoundary } from "./components/ui/ErrorBoundary.jsx";
import { FlatPortfolioFallback } from "./components/ui/FlatPortfolioFallback.jsx";
import LanguageToggle from "./components/ui/LanguageToggle.jsx";
import RecruiterNudge from "./components/ui/RecruiterNudge.jsx";
import WelcomePopup from "./components/ui/WelcomePopup.jsx";

export default function App() {
  const controlsRef = useRef(null);
  const { lang, cycleLanguage } = useLanguage();
  const isMobile = useIsMobile();
  const [hasEnteredWorld, setHasEnteredWorld] = useState(false);
  const [isScreenFocused, setIsScreenFocused] = useState(false);
  const [isScreenFocusSettled, setIsScreenFocusSettled] = useState(false);
  const [desktopScreenPhase, setDesktopScreenPhase] = useState("hidden");
  const [isMobileScreenUiVisible, setIsMobileScreenUiVisible] = useState(false);
  const [screenTarget, setScreenTarget] = useState(null);
  const [screenRect, setScreenRect] = useState(null);
  const [finalScreenRect, setFinalScreenRect] = useState(null);

  const { isRoomTransitioning, handleRoomControlsStart, handleRoomControlsEnd } =
    useRoomReturn({ hasEnteredWorld, isScreenFocused });

  const isDesktopScreenVisible = desktopScreenPhase !== "hidden";
  const isDesktopScreenBooting = desktopScreenPhase === "booting";

  useEffect(() => {
    if (isMobile) {
      setDesktopScreenPhase("hidden");
      setFinalScreenRect(null);
      return undefined;
    }

    if (!isScreenFocused) {
      setDesktopScreenPhase("hidden");
      setIsScreenFocusSettled(false);
      setFinalScreenRect(null);
      return undefined;
    }

    if (!isScreenFocusSettled) {
      setDesktopScreenPhase("hidden");
      return undefined;
    }

    setDesktopScreenPhase("hidden");

    const bootTimeoutId = window.setTimeout(() => {
      setDesktopScreenPhase("booting");
    }, DESKTOP_BOOT_START_DELAY_MS);

    const readyTimeoutId = window.setTimeout(() => {
      setDesktopScreenPhase("ready");
    }, DESKTOP_BOOT_START_DELAY_MS + DESKTOP_BOOT_DURATION_MS);

    return () => {
      window.clearTimeout(bootTimeoutId);
      window.clearTimeout(readyTimeoutId);
    };
  }, [isMobile, isScreenFocused, isScreenFocusSettled]);

  useEffect(() => {
    if (!isMobile) {
      setIsMobileScreenUiVisible(false);
      return undefined;
    }

    if (!isScreenFocused) {
      setIsMobileScreenUiVisible(false);
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setIsMobileScreenUiVisible(true);
    }, MOBILE_SCREEN_UI_DELAY_MS);

    return () => window.clearTimeout(timeoutId);
  }, [isMobile, isScreenFocused]);

  useEffect(() => {
    if (!isScreenFocused) return undefined;

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (DESKTOP_FOLDERS.includes(hash)) return;
      setIsScreenFocused(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isScreenFocused]);

  return (
    <main className="app-shell">
      <LanguageToggle lang={lang} onCycle={cycleLanguage} />

      {!hasEnteredWorld ? <div className="intro-scene-blur" aria-hidden="true" /> : null}

      <WelcomePopup
        isVisible={!hasEnteredWorld}
        onEnterWorld={() => setHasEnteredWorld(true)}
      />

      {isScreenFocused ? (
        <button
          className="back-button"
          onClick={() => setIsScreenFocused(false)}
          type="button"
        >
          Back to room
        </button>
      ) : null}

      {hasEnteredWorld && !isScreenFocused ? (
        <RecruiterNudge onFocusScreen={() => setIsScreenFocused(true)} />
      ) : null}

      <DesktopScreen
        isBooting={!isMobile && isDesktopScreenBooting}
        isMobile={isMobile}
        isVisible={isMobile ? isMobileScreenUiVisible : isDesktopScreenVisible}
        lang={lang}
        opacity={1}
        screenRect={isMobile ? screenRect : finalScreenRect}
      />

      <ErrorBoundary fallback={<FlatPortfolioFallback />}>
        <Scene
          controlsRef={controlsRef}
          hasEnteredWorld={hasEnteredWorld}
          isMobile={isMobile}
          isRoomTransitioning={isRoomTransitioning}
          isScreenFocused={isScreenFocused}
          onControlsEnd={handleRoomControlsEnd}
          onControlsStart={handleRoomControlsStart}
          onFinalScreenRectChange={setFinalScreenRect}
          onScreenClick={() => {
            if (!hasEnteredWorld) return;
            setIsScreenFocused(true);
          }}
          onScreenFocusSettledChange={setIsScreenFocusSettled}
          onScreenReady={setScreenTarget}
          onScreenRectChange={setScreenRect}
          screenTarget={screenTarget}
        />
      </ErrorBoundary>
    </main>
  );
}
