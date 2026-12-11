import React, { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';

/* ============================================================================
   1. Subtle Ambient 3D Background Inside Main Portfolio Hero
   ============================================================================ */

function FloatingGem({
  position,
  color,
  speed = 1,
  scale = 1,
}: {
  position: [number, number, number];
  color: string;
  speed?: number;
  scale?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.3 * speed;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.4 * speed;
    }
  });

  return (
    <Float speed={speed * 1.5} rotationIntensity={1.2} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.1}
          transparent
          opacity={0.78}
        />
      </mesh>
    </Float>
  );
}

function FloatingRing({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  const ringRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      ringRef.current.rotation.z = state.clock.getElapsedTime() * 0.25;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={1.5} floatIntensity={1.8}>
      <mesh ref={ringRef} position={position}>
        <torusGeometry args={[1.4, 0.12, 16, 64]} />
        <meshStandardMaterial
          color={color}
          roughness={0.3}
          metalness={0.2}
          transparent
          opacity={0.68}
        />
      </mesh>
    </Float>
  );
}

function FloatingSphere({
  position,
  color,
  scale = 1,
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
}) {
  return (
    <Float speed={1.8} rotationIntensity={0.8} floatIntensity={2}>
      <mesh position={position} scale={scale}>
        <sphereGeometry args={[0.8, 24, 24]} />
        <meshStandardMaterial
          color={color}
          roughness={0.15}
          metalness={0.1}
          transparent
          opacity={0.72}
        />
      </mesh>
    </Float>
  );
}

export const ThreeHeroBackground: React.FC<{ active?: boolean }> = ({ active = true }) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-75">
      <Canvas
        frameloop={active ? 'always' : 'never'}
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#FFF1F5" />
        <pointLight position={[-10, -10, -5]} intensity={1} color="#C4B5FD" />
        <pointLight position={[0, 5, 2]} intensity={1.2} color="#FBCFE8" />

        <FloatingGem position={[-5, 2, -2]} color="#C4B5FD" speed={0.8} scale={0.9} />
        <FloatingGem position={[5.5, -2, -3]} color="#FBCFE8" speed={1.1} scale={0.75} />
        <FloatingRing position={[4.5, 2.5, -4]} color="#E9D5FF" />
        <FloatingRing position={[-4.5, -2.5, -3]} color="#BFDBFE" />
        <FloatingSphere position={[-2, -3.5, -2]} color="#BFDBFE" scale={0.7} />
        <FloatingSphere position={[2.5, 3.5, -3]} color="#FBCFE8" scale={0.6} />

        <Sparkles count={40} scale={14} size={2.5} speed={0.4} opacity={0.55} color="#7C3AED" />
        <Sparkles count={30} scale={12} size={3} speed={0.3} opacity={0.45} color="#F472B6" />
      </Canvas>
    </div>
  );
};

/* ============================================================================
   2. Authentic GLB 3D Sky Island + Airplane Opening Scene (Outer Welcome Gate)
   ============================================================================ */

function GLBSky({ isRotating }: { isRotating: boolean }) {
  const sky = useGLTF('/assets/3d/sky.glb');
  const skyRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (skyRef.current) {
      skyRef.current.rotation.y += (isRotating ? 0.22 : 0.03) * delta;
    }
  });

  return (
    <group ref={skyRef}>
      <primitive object={sky.scene} />
    </group>
  );
}

function GLBBird() {
  const birdRef = useRef<THREE.Group>(null!);
  const { scene, animations } = useGLTF('/assets/3d/bird.glb');
  const { actions } = useAnimations(animations, birdRef);

  useEffect(() => {
    const firstAction = actions['Take 001'] || Object.values(actions)[0];
    firstAction?.play();
  }, [actions]);

  useFrame(({ clock, camera }) => {
    if (!birdRef.current) return;
    birdRef.current.position.y = Math.sin(clock.elapsedTime) * 0.2 + 2;

    if (birdRef.current.position.x > camera.position.x + 10) {
      birdRef.current.rotation.y = Math.PI;
    } else if (birdRef.current.position.x < camera.position.x - 10) {
      birdRef.current.rotation.y = 0;
    }

    if (birdRef.current.rotation.y === 0) {
      birdRef.current.position.x += 0.012;
      birdRef.current.position.z -= 0.012;
    } else {
      birdRef.current.position.x -= 0.012;
      birdRef.current.position.z += 0.012;
    }
  });

  return (
    <group ref={birdRef} position={[-5, 2, 1]} scale={[0.003, 0.003, 0.003]}>
      <primitive object={scene} />
    </group>
  );
}

function GLBPlane({
  isRotating,
  position,
  rotation,
  scale,
}: {
  isRotating: boolean;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}) {
  const ref = useRef<THREE.Group>(null!);
  const { scene, animations } = useGLTF('/assets/3d/plane.glb');
  const { actions } = useAnimations(animations, ref);

  useEffect(() => {
    const firstAction = actions['Take 001'] || Object.values(actions)[0];
    if (firstAction) {
      firstAction.play();
      firstAction.timeScale = isRotating ? 1.8 : 1.0;
    }
  }, [actions, isRotating]);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 2) * 0.14;
    }
  });

  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      <primitive object={scene} />
    </group>
  );
}

interface GLBIslandProps {
  isRotating: boolean;
  setIsRotating: (val: boolean) => void;
  onIslandClick: () => void;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}

function GLBIsland({
  isRotating,
  setIsRotating,
  onIslandClick,
  position,
  rotation,
  scale,
}: GLBIslandProps) {
  const islandRef = useRef<THREE.Group>(null!);
  const { gl, viewport } = useThree();
  const { nodes, materials } = useGLTF('/assets/3d/island.glb') as any;

  const isDragging = useRef(false);
  const startX = useRef(0);
  const lastX = useRef(0);
  const totalDrag = useRef(0);
  const rotationSpeed = useRef(0);
  const dampingFactor = 0.95;

  const setIsRotatingRef = useRef(setIsRotating);
  setIsRotatingRef.current = setIsRotating;
  const onIslandClickRef = useRef(onIslandClick);
  onIslandClickRef.current = onIslandClick;

  useEffect(() => {
    const canvas = gl.domElement;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging.current = true;
      setIsRotatingRef.current(true);
      startX.current = e.clientX;
      lastX.current = e.clientX;
      totalDrag.current = 0;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging.current || !islandRef.current) return;
      const clientX = e.clientX;
      totalDrag.current += Math.abs(clientX - lastX.current);
      const delta = (clientX - lastX.current) / Math.max(viewport.width, 1);
      const step = delta * 0.015 * Math.PI;
      islandRef.current.rotation.y += step;
      rotationSpeed.current = step;
      lastX.current = clientX;
    };

    const handlePointerUp = () => {
      if (isDragging.current) {
        isDragging.current = false;
        setIsRotatingRef.current(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!islandRef.current) return;
      if (e.key === 'ArrowLeft') {
        setIsRotatingRef.current(true);
        islandRef.current.rotation.y += 0.006 * Math.PI;
        rotationSpeed.current = 0.008;
      } else if (e.key === 'ArrowRight') {
        setIsRotatingRef.current(true);
        islandRef.current.rotation.y -= 0.006 * Math.PI;
        rotationSpeed.current = -0.008;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        setIsRotatingRef.current(false);
      }
    };

    canvas.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      canvas.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gl, viewport.width]);

  useFrame((_, delta) => {
    if (!islandRef.current) return;

    if (!isDragging.current) {
      if (Math.abs(rotationSpeed.current) > 0.0005) {
        islandRef.current.rotation.y += rotationSpeed.current;
        rotationSpeed.current *= dampingFactor;
      } else {
        rotationSpeed.current = 0;
        // Subtle idle scenic rotation so the island gently invites interaction
        islandRef.current.rotation.y += delta * 0.08;
      }
    }
  });

  const handleMeshClick = (e: any) => {
    e.stopPropagation();
    // Trigger entry only on an intentional click/tap, not after dragging to spin
    if (totalDrag.current < 8) {
      onIslandClickRef.current();
    }
  };

  return (
    <group
      ref={islandRef}
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={handleMeshClick}
    >
      <mesh
        geometry={nodes.polySurface944_tree_body_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface945_tree1_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface946_tree2_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface947_tree1_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface948_tree_body_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface949_tree_body_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.pCube11_rocks1_0.geometry}
        material={materials.PaletteMaterial001}
      />
    </group>
  );
}

useGLTF.preload('/assets/3d/island.glb');
useGLTF.preload('/assets/3d/plane.glb');
useGLTF.preload('/assets/3d/sky.glb');
useGLTF.preload('/assets/3d/bird.glb');

export interface OuterIslandCanvasProps {
  isRotating: boolean;
  setIsRotating: (val: boolean) => void;
  onEnterPortfolio: () => void;
  isMobile: boolean;
}

export const ThreeOuterIslandCanvas: React.FC<OuterIslandCanvasProps> = ({
  isRotating,
  setIsRotating,
  onEnterPortfolio,
  isMobile,
}) => {
  const islandScale: [number, number, number] = isMobile ? [0.68, 0.68, 0.68] : [1, 1, 1];
  const islandPosition: [number, number, number] = isMobile ? [0, -5.8, -50] : [0, -6.5, -43.4];
  const biplaneScale: [number, number, number] = isMobile ? [1.25, 1.25, 1.25] : [3, 3, 3];
  const biplanePosition: [number, number, number] = isMobile ? [0, -1.65, -0.5] : [0, -4, -4];

  return (
    <Canvas
      className={`w-full h-full bg-transparent touch-none ${
        isRotating ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{ touchAction: 'none' }}
      camera={{ fov: isMobile ? 82 : 75, near: 0.1, far: 1000 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
    >
      <Suspense fallback={null}>
        <directionalLight position={[1, 1, 1]} intensity={2} />
        <ambientLight intensity={0.65} />
        <pointLight position={[10, 5, 10]} intensity={2} />
        <spotLight position={[0, 50, 10]} angle={0.15} penumbra={1} intensity={2} />
        <hemisphereLight args={['#b1e1ff', '#000000', 1]} />

        <GLBBird />
        <GLBSky isRotating={isRotating} />
        <GLBIsland
          isRotating={isRotating}
          setIsRotating={setIsRotating}
          onIslandClick={onEnterPortfolio}
          position={islandPosition}
          rotation={[0.1, 4.7077, 0]}
          scale={islandScale}
        />
        <GLBPlane
          isRotating={isRotating}
          position={biplanePosition}
          rotation={[0, 20.1, 0]}
          scale={biplaneScale}
        />
      </Suspense>
    </Canvas>
  );
};
