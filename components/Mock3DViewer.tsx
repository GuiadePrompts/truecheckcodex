"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function MockModel() {
  return (
    <mesh rotation={[0.25, 0.5, 0]}>
      <icosahedronGeometry args={[1.15, 1]} />
      <meshStandardMaterial color="#22d3ee" metalness={0.45} roughness={0.25} />
    </mesh>
  );
}

export function Mock3DViewer() {
  return (
    <div className="h-[320px] w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80">
      <Canvas camera={{ position: [2.2, 1.8, 2.4], fov: 50 }}>
        <ambientLight intensity={1.4} />
        <directionalLight position={[3, 5, 4]} intensity={2} />
        <MockModel />
        <OrbitControls enablePan={false} />
      </Canvas>
    </div>
  );
}
