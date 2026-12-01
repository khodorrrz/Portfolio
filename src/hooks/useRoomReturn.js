import { useCallback, useEffect, useRef, useState } from "react";
import { ROOM_RETURN_DELAY_MS, ROOM_TRANSITION_MS } from "../config/app.js";

export function useRoomReturn({ hasEnteredWorld, isScreenFocused }) {
  const [isRoomTransitioning, setIsRoomTransitioning] = useState(false);
  const returnDelayTimeoutRef = useRef(null);
  const returnEndTimeoutRef = useRef(null);

  const clearRoomReturnTimers = useCallback(() => {
    if (returnDelayTimeoutRef.current !== null) {
      window.clearTimeout(returnDelayTimeoutRef.current);
      returnDelayTimeoutRef.current = null;
    }

    if (returnEndTimeoutRef.current !== null) {
      window.clearTimeout(returnEndTimeoutRef.current);
      returnEndTimeoutRef.current = null;
    }
  }, []);

  const beginRoomReturn = useCallback(
    (delayMs = 0) => {
      clearRoomReturnTimers();

      if (!hasEnteredWorld || isScreenFocused) return;

      const returnToRoomView = () => {
        returnDelayTimeoutRef.current = null;
        setIsRoomTransitioning(true);
        returnEndTimeoutRef.current = window.setTimeout(() => {
          setIsRoomTransitioning(false);
          returnEndTimeoutRef.current = null;
        }, ROOM_TRANSITION_MS);
      };

      if (delayMs > 0) {
        returnDelayTimeoutRef.current = window.setTimeout(
          returnToRoomView,
          delayMs,
        );
        return;
      }

      returnToRoomView();
    },
    [clearRoomReturnTimers, hasEnteredWorld, isScreenFocused],
  );

  const handleRoomControlsStart = useCallback(() => {
    clearRoomReturnTimers();

    if (!hasEnteredWorld || isScreenFocused) return;

    setIsRoomTransitioning(false);
  }, [clearRoomReturnTimers, hasEnteredWorld, isScreenFocused]);

  const handleRoomControlsEnd = useCallback(() => {
    beginRoomReturn(ROOM_RETURN_DELAY_MS);
  }, [beginRoomReturn]);

  useEffect(() => {
    if (!hasEnteredWorld || isScreenFocused) {
      clearRoomReturnTimers();
      return undefined;
    }

    beginRoomReturn();
    return undefined;
  }, [
    beginRoomReturn,
    clearRoomReturnTimers,
    hasEnteredWorld,
    isScreenFocused,
  ]);

  useEffect(() => {
    return clearRoomReturnTimers;
  }, [clearRoomReturnTimers]);

  return {
    isRoomTransitioning,
    handleRoomControlsStart,
    handleRoomControlsEnd,
  };
}
