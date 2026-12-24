
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Sparkles as ThreeSparkles,
} from "@react-three/drei";
import * as THREE from "three";

function GoldObject() {
  const mainGroup = useRef<THREE.Group>(null);
  const ringOne = useRef<THREE.Mesh>(null);
  const ringTwo = useRef<THREE.Mesh>(null);
  const ringThree = useRef<THREE.Mesh>(null);
  const satellite = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    if (mainGroup.current) {
      mainGroup.current.rotation.y += delta * 0.12;
      mainGroup.current.rotation.x = THREE.MathUtils.lerp(
        mainGroup.current.rotation.x,
        state.pointer.y * 0.2,
        0.035
      );
      mainGroup.current.rotation.z = THREE.MathUtils.lerp(
        mainGroup.current.rotation.z,
        -state.pointer.x * 0.15,
        0.035
      );
    }

    if (ringOne.current) {
      ringOne.current.rotation.z += delta * 0.2;
    }

    if (ringTwo.current) {
      ringTwo.current.rotation.x += delta * 0.16;
    }

    if (ringThree.current) {
      ringThree.current.rotation.y += delta * 0.12;
    }

    if (satellite.current) {
      satellite.current.position.x = Math.cos(time * 0.7) * 1.7;
      satellite.current.position.y = Math.sin(time * 0.7) * 0.8;
      satellite.current.position.z = Math.sin(time * 0.7) * 0.5;
    }
  });

  return (
    <group ref={mainGroup}>
      {/* Main floating metallic sculpture */}
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.3}>
        <mesh>
          <sphereGeometry args={[0.92, 96, 96]} />
          <meshPhysicalMaterial
            color="#e8c9a0"
            metalness={1}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.06}
            envMapIntensity={2.5}
          />
        </mesh>
      </Float>

      {/* Large orbital ring */}
      <mesh ref={ringOne} rotation={[1.1, 0.3, 0.4]}>
        <torusGeometry args={[1.35, 0.022, 16, 180]} />
        <meshStandardMaterial
          color="#e8c9b9"
          metalness={1}
          roughness={0.16}
        />
      </mesh>

      {/* Second orbital ring */}
      <mesh ref={ringTwo} rotation={[0.3, 1.1, 0.8]}>
        <torusGeometry args={[1.55, 0.014, 16, 180]} />
        <meshStandardMaterial
          color="#d6ad62"
          metalness={1}
          roughness={0.18}
        />
      </mesh>

      {/* Fine outer ring */}
      <mesh ref={ringThree} rotation={[1.4, 0.5, 0.2]}>
        <torusGeometry args={[1.72, 0.009, 12, 180]} />
        <meshStandardMaterial
          color="#b97975"
          metalness={1}
          roughness={0.2}
        />
      </mesh>

      {/* Moving satellite */}
      <group ref={satellite}>
        <mesh>
          <sphereGeometry args={[0.105, 32, 32]} />
          <meshPhysicalMaterial
            color="#f8eee5"
            metalness={1}
            roughness={0.1}
            clearcoat={1}
          />
        </mesh>
      </group>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.55} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={3}
      />

      <pointLight
        position={[-4, -2, 3]}
        intensity={2.5}
        color="#d6ad62"
      />

      <pointLight
        position={[2, 3, -4]}
        intensity={2.5}
        color="#f8eee5"
      />

      <pointLight
        position={[0, -3, 3]}
        intensity={1.5}
        color="#b97975"
      />

      <GoldObject />

      {/* Floating particles */}
      <ThreeSparkles
        count={75}
        scale={4.5}
        size={2}
        speed={0.35}
        opacity={0.65}
        color="#e8c9b9"
      />

      <Environment preset="studio" />
    </>
  );
}

export default function Hero3D() {
  return (
    <div className="hero-3d-container">
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
