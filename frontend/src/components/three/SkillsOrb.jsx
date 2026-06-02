import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';

const SkillNode = ({ position, name, color }) => {
  const mesh = useRef();
  const textRef = useRef();

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={position}>
        <mesh ref={mesh}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.5}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
        <Text
          ref={textRef}
          position={[0, 0.4, 0]}
          fontSize={0.18}
          color="white"
          anchorX="center"
          anchorY="middle"
          font="/fonts/JetBrainsMono-Regular.woff"
        >
          {name}
        </Text>
      </group>
    </Float>
  );
};

const OrbitRings = () => {
  const group = useRef();

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.1;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
    }
  });

  return (
    <group ref={group}>
      {[2, 2.8, 3.6].map((radius, i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.3, 0, i * 0.5]}>
          <torusGeometry args={[radius, 0.008, 8, 100]} />
          <meshBasicMaterial color="#6366f1" transparent opacity={0.3 - i * 0.08} />
        </mesh>
      ))}
    </group>
  );
};

const SkillsOrb = ({ skills = [] }) => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.08;
    }
  });

  const positions = useMemo(() => {
    return skills.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i) / skills.length);
      const theta = Math.sqrt(skills.length * Math.PI) * phi;
      const radius = 3;
      return [
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi),
      ];
    });
  }, [skills]);

  const colors = ['#6366f1', '#a855f7', '#22d3ee', '#f43f5e', '#f59e0b', '#10b981'];

  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 50 }} gl={{ alpha: true }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#6366f1" />
      <pointLight position={[-5, -3, -3]} intensity={1} color="#a855f7" />

      <OrbitRings />

      {/* Center sphere */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#6366f1"
          emissiveIntensity={0.3}
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.8}
        />
      </mesh>

      <group ref={groupRef}>
        {skills.map((skill, i) => (
          <SkillNode
            key={skill.name}
            position={positions[i] || [0, 0, 0]}
            name={skill.name}
            color={colors[i % colors.length]}
          />
        ))}
      </group>
    </Canvas>
  );
};

export default SkillsOrb;
