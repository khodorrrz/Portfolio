import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  INTRO_CAMERA_POSITION,
  INTRO_TARGET,
  ROOM_CAMERA_POSITION,
  ROOM_TARGET,
} from "../../config/scene.js";
import { getScreenFocusCameraState } from "../../utils/geometry.js";

export function CameraRig({
  controlsRef,
  hasEnteredWorld,
  isScreenFocused,
  isMobile,
  isRoomTransitioning,
  onScreenFocusSettledChange,
  screenTarget,
}) {
  const { camera } = useThree();
  const introPosition = useMemo(
    () => new THREE.Vector3(...INTRO_CAMERA_POSITION),
    [],
  );
  const introTarget = useMemo(() => new THREE.Vector3(...INTRO_TARGET), []);
  const roomPosition = useMemo(
    () => new THREE.Vector3(...ROOM_CAMERA_POSITION),
    [],
  );
  const roomTarget = useMemo(() => new THREE.Vector3(...ROOM_TARGET), []);

  const desiredPosition = useRef(roomPosition.clone());
  const desiredTarget = useRef(roomTarget.clone());
  const lastScreenFocusSettledRef = useRef(false);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    let nextFocusPosition = null;

    if (!hasEnteredWorld) {
      desiredPosition.current.copy(introPosition);
      desiredTarget.current.copy(introTarget);
    } else if (isScreenFocused && screenTarget) {
      const { position: focusPosition, target: focusTarget } =
        getScreenFocusCameraState(screenTarget.position, isMobile);

      nextFocusPosition = focusPosition;
      desiredPosition.current.copy(focusPosition);
      desiredTarget.current.copy(focusTarget);
    } else if (isRoomTransitioning) {
      desiredPosition.current.copy(roomPosition);
      desiredTarget.current.copy(roomTarget);
    } else {
      if (lastScreenFocusSettledRef.current) {
        lastScreenFocusSettledRef.current = false;
        onScreenFocusSettledChange(false);
      }
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const damping = prefersReducedMotion ? 1 : 1 - Math.exp(-6 * delta);
    camera.position.lerp(desiredPosition.current, damping);
    controls.target.lerp(desiredTarget.current, damping);
    controls.update();

    const isScreenFocusSettled =
      Boolean(nextFocusPosition) &&
      camera.position.distanceTo(nextFocusPosition) < 0.08 &&
      controls.target.distanceTo(desiredTarget.current) < 0.04;

    if (lastScreenFocusSettledRef.current !== isScreenFocusSettled) {
      lastScreenFocusSettledRef.current = isScreenFocusSettled;
      onScreenFocusSettledChange(isScreenFocusSettled);
    }
  });

  return null;
}
