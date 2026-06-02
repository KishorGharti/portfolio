import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, Float, MeshDistortMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';

// Particle field
const ParticleField = ({ count = 3000 }) => {
  const ref = useRef();

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02;
      ref.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#6366f1"
        size={0.04}
        sizeAttenuation
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
};

// Floating geometric objects
const FloatingGeometry = ({ position, geometry, color, speed = 1 }) => {
  const mesh = useRef();

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.elapsedTime * speed * 0.3;
      mesh.current.rotation.y = state.clock.elapsedTime * speed * 0.2;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={mesh} position={position} castShadow>
        {geometry === 'octahedron' && <octahedronGeometry args={[0.8]} />}
        {geometry === 'icosahedron' && <icosahedronGeometry args={[0.7]} />}
        {geometry === 'torus' && <torusGeometry args={[0.6, 0.2, 16, 60]} />}
        {geometry === 'box' && <boxGeometry args={[0.8, 0.8, 0.8]} />}
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.1}
          metalness={0.8}
          wireframe={false}
          transparent
          opacity={0.8}
        />
      </mesh>
    </Float>
  );
};

// Central glowing sphere
const CentralSphere = () => {
  const mesh = useRef();

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.8}>
      <mesh ref={mesh} position={[0, 0, 0]}>
        <sphereGeometry args={[1.8, 64, 64]} />
        <MeshDistortMaterial
          color="#6366f1"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.05}
          metalness={0.9}
          transparent
          opacity={0.15}
        />
      </mesh>
    </Float>
  );
};

// Mouse interaction - camera follows mouse
const MouseCamera = () => {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(() => {
    target.current.x += (mouse.current.x * 0.8 - target.current.x) * 0.05;
    target.current.y += (mouse.current.y * 0.5 - target.current.y) * 0.05;
    camera.position.x = target.current.x;
    camera.position.y = target.current.y;
    camera.lookAt(0, 0, 0);
  });

  return null;
};

// Grid of lines
const WireGrid = () => {
  const group = useRef();

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.x = Math.PI / 4 + state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <group ref={group} position={[0, -3, -5]}>
      <gridHelper args={[30, 30, '#6366f1', '#1e1b4b']} />
    </group>
  );
};

const HeroScene = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      className="absolute inset-0"
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <MouseCamera />
      <ambientLight intensity={0.1} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#6366f1" />
      <pointLight position={[-5, -5, -5]} intensity={1} color="#a855f7" />
      <pointLight position={[0, 5, 0]} intensity={1.5} color="#22d3ee" />

      <ParticleField count={2500} />
      <CentralSphere />
      <WireGrid />

      <FloatingGeometry position={[-3.5, 2, -2]} geometry="octahedron" color="#6366f1" speed={0.8} />
      <FloatingGeometry position={[3.5, 1.5, -1]} geometry="icosahedron" color="#a855f7" speed={1.2} />
      <FloatingGeometry position={[-2.5, -2, -1]} geometry="torus" color="#22d3ee" speed={0.6} />
      <FloatingGeometry position={[3, -1.5, -2]} geometry="box" color="#f43f5e" speed={1} />
      <FloatingGeometry position={[0, 3, -3]} geometry="octahedron" color="#f59e0b" speed={0.9} />
    </Canvas>
  );
};

export default HeroScene;
