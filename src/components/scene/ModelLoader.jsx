import { Html, useProgress } from "@react-three/drei";

export function ModelLoader() {
  const { progress } = useProgress();

  return (
    <Html center>
      <div
        style={{
          color: "#fff",
          background: "rgba(0,0,0,0.7)",
          padding: "0.5rem 0.8rem",
          whiteSpace: "nowrap",
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "0.9rem",
          borderRadius: "4px",
        }}
      >
        Loading 3D room… {Math.round(progress)}%
      </div>
    </Html>
  );
}
