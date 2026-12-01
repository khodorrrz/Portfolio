import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import {
  INTRO_CAMERA_POSITION,
  INTRO_TARGET,
  ROOM_MAX_CAMERA_DISTANCE,
  ROOM_MIN_CAMERA_DISTANCE,
  SCREEN_MAX_CAMERA_DISTANCE,
  SCREEN_MIN_CAMERA_DISTANCE,
} from "../../config/scene.js";
import { ErrorBoundary } from "../ui/ErrorBoundary.jsx";
import { Model } from "./Model.jsx";
import { ModelLoader } from "./ModelLoader.jsx";
import { CameraRig } from "./CameraRig.jsx";
import { CameraDebug } from "./CameraDebug.jsx";

export default function Scene({
  controlsRef,
  hasEnteredWorld,
  isMobile,
  isRoomTransitioning,
  isScreenFocused,
  onControlsEnd,
  onControlsStart,
  onFinalScreenRectChange,
  onScreenClick,
  onScreenFocusSettledChange,
  onScreenReady,
  onScreenRectChange,
  screenTarget,
}) {
  return (
    <Canvas
      camera={{
        position: INTRO_CAMERA_POSITION,
        fov: 60,
        near: 0.1,
        far: 200,
      }}
      dpr={[1, 1.5]}
      shadows
    >
      <color attach="background" args={["#0b1020"]} />
      <ambientLight intensity={0.92} />
      <directionalLight intensity={0.72} position={[8, 12, 10]} />
      <directionalLight intensity={0.42} position={[-6, 5, -8]} />

      <ErrorBoundary fallback={null}>
        <Suspense fallback={<ModelLoader />}>
          <Model
            isMobile={isMobile}
            isScreenFocused={isScreenFocused}
            onFinalScreenRectChange={onFinalScreenRectChange}
            onScreenClick={onScreenClick}
            onScreenReady={onScreenReady}
            onScreenRectChange={onScreenRectChange}
          />
        </Suspense>
      </ErrorBoundary>

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.12}
        target={INTRO_TARGET}
        enablePan={false}
        enableZoom={hasEnteredWorld && !isScreenFocused}
        enableRotate={hasEnteredWorld && !isScreenFocused}
        onStart={onControlsStart}
        onEnd={onControlsEnd}
        minAzimuthAngle={-Math.PI / 4}
        minDistance={
          isScreenFocused ? SCREEN_MIN_CAMERA_DISTANCE : ROOM_MIN_CAMERA_DISTANCE
        }
        maxAzimuthAngle={Math.PI / 4}
        maxDistance={
          isScreenFocused ? SCREEN_MAX_CAMERA_DISTANCE : ROOM_MAX_CAMERA_DISTANCE
        }
        maxPolarAngle={Math.PI / 2 + Math.PI / 9}
        minPolarAngle={Math.PI / 2 - Math.PI / 9}
      />
      <CameraRig
        controlsRef={controlsRef}
        hasEnteredWorld={hasEnteredWorld}
        isScreenFocused={isScreenFocused}
        isMobile={isMobile}
        isRoomTransitioning={isRoomTransitioning}
        onScreenFocusSettledChange={onScreenFocusSettledChange}
        screenTarget={screenTarget}
      />
      <CameraDebug controlsRef={controlsRef} />
    </Canvas>
  );
}
