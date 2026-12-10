
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Center,
  ContactShadows,
  Environment,
  Float,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";

function CyborgHead() {
  const { scene } = useGLTF("/models/robot-head.glb");

  return (
    <Float
      speed={1}
      rotationIntensity={0.08}
      floatIntensity={0.12}
    >
      <Center>
        <primitive object={scene} scale={1.5} />
      </Center>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={2.5}
      />

      <pointLight
        position={[-3, 1, 3]}
        color="#168cff"
        intensity={8}
      />

      <pointLight
        position={[3, -2, 2]}
        color="#174bff"
        intensity={5}
      />

      <Suspense fallback={null}>
        <CyborgHead />
      </Suspense>

      <ContactShadows
        position={[0, -1.3, 0]}
        opacity={0.4}
        scale={5}
        blur={2}
      />

      <Environment preset="city" />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 2.5}
        maxPolarAngle={Math.PI / 1.8}
      />
    </>
  );
}

export default function CyborgScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <Scene />
    </Canvas>
  );
}
