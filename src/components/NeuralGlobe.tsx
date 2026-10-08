import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial } from "@react-three/drei";

function AnimatedSphere() {
  const sphereRef = useRef<any>(null);

  useFrame(({ clock }) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x = clock.getElapsedTime() * 0.2;
      sphereRef.current.rotation.y = clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Sphere ref={sphereRef} args={[1, 64, 64]} scale={1.5}>
      <MeshDistortMaterial
        color="#0ea5e9"
        attach="material"
        distort={0.4}
        speed={2}
        roughness={0.2}
        wireframe
        transparent
        opacity={0.3}
      />
    </Sphere>
  );
}

export default function NeuralGlobe() {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    // Respect accessibility settings and hardware constraints
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
      setShouldRender(true);
    }
  }, []);

  if (!shouldRender) {
    return (
      <div className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] absolute right-[-10%] top-1/2 -translate-y-1/2 pointer-events-none opacity-10 rounded-full border border-dashed border-primary/20" />
    );
  }

  return (
    <div className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] absolute right-[-10%] top-1/2 -translate-y-1/2 pointer-events-none opacity-20 dark:opacity-40 z-0">
      <Canvas camera={{ position: [0, 0, 5] }} gl={{ powerPreference: "low-power", antialias: false }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 5]} intensity={1} />
        <AnimatedSphere />
      </Canvas>
    </div>
  );
}
