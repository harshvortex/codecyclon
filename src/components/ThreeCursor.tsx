import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function CursorMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetPos = useRef(new THREE.Vector3(0, 0, 0));
  const currentPos = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      // Map normalized device coordinates (-1 to +1) to 3D world space at z=0
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      
      // With camera at (0, 0, 5) and fov=50, at z=0 visible height is ~4.66
      const aspect = window.innerWidth / window.innerHeight;
      const visibleHeight = 2 * Math.tan((50 * Math.PI) / 360) * 5;
      const visibleWidth = visibleHeight * aspect;

      targetPos.current.set((x * visibleWidth) / 2, (y * visibleHeight) / 2, 0);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    // Smooth lerp following
    currentPos.current.lerp(targetPos.current, Math.min(delta * 12, 1));
    meshRef.current.position.copy(currentPos.current);

    // Subtle 3D rotation
    meshRef.current.rotation.x += delta * 0.8;
    meshRef.current.rotation.y += delta * 1.2;
  });

  return (
    <mesh ref={meshRef} scale={0.35}>
      <octahedronGeometry args={[1, 1]} />
      <MeshDistortMaterial
        color="#38bdf8"
        emissive="#0284c7"
        emissiveIntensity={0.6}
        distort={0.4}
        speed={2.5}
        wireframe
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}

export default function ThreeCursor() {
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    // Only enable on non-touch desktop devices without reduced motion
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.innerWidth >= 1024;

    if (!isTouch && !prefersReducedMotion && isDesktop) {
      setIsEnabled(true);
    }
  }, []);

  if (!isEnabled) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden" 
      aria-hidden="true"
      style={{ mixBlendMode: "screen" }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 2, 4]} intensity={1.2} />
        <CursorMesh />
      </Canvas>
    </div>
  );
}
