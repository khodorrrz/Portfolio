import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

export function CameraDebug({ controlsRef }) {
  const { camera } = useThree();

  useEffect(() => {
    if (!import.meta.env.DEV) return undefined;

    const controls = controlsRef.current;
    if (!controls) return undefined;

    const logState = () => {
      const position = camera.position
        .toArray()
        .map((value) => Number(value.toFixed(3)));
      const target = controls.target
        .toArray()
        .map((value) => Number(value.toFixed(3)));

      console.log("[R3F camera]", { position, target });
    };

    logState();
    controls.addEventListener("change", logState);

    return () => controls.removeEventListener("change", logState);
  }, [camera, controlsRef]);

  return null;
}
