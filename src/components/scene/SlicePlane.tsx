import { useRef } from 'react';
import { useSpring, animated } from '@react-spring/three';
import type { Mesh } from 'three';
import { useCubeStore } from '../../store/cube-store';

export function SlicePlane() {
  const meshRef = useRef<Mesh>(null);
  const sliceFilter = useCubeStore((state) => state.sliceFilter);

  // Animate plane position based on slice filter
  const { opacity, positionY } = useSpring({
    opacity: sliceFilter ? 0.15 : 0,
    positionY: sliceFilter ? 0 : -10,
    config: { tension: 200, friction: 25 },
  });

  if (!sliceFilter) return null;

  return (
    <animated.mesh ref={meshRef} position-y={positionY} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[10, 10]} />
      <animated.meshBasicMaterial
        color="#f59e0b"
        opacity={opacity}
        transparent
        side={2} // DoubleSide
      />
    </animated.mesh>
  );
}
