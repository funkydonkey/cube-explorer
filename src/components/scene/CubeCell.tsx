import { useRef, useState } from 'react';
import type { Mesh } from 'three';
import { useSpring, animated } from '@react-spring/three';
import { useCubeStore } from '../../store/cube-store';
import type { CellValue } from '../../models/cube';
import { sampleCube } from '../../models/sample-data';

interface CubeCellProps {
  cell: CellValue;
  position: [number, number, number];
  size: number;
}

export function CubeCell({ cell, position, size }: CubeCellProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const setSelectedCell = useCubeStore((state) => state.setSelectedCell);
  const setHoveredCell = useCubeStore((state) => state.setHoveredCell);
  const selectedCell = useCubeStore((state) => state.selectedCell);
  const hoveredCellInStore = useCubeStore((state) => state.hoveredCell);

  const isSelected =
    selectedCell?.address.account === cell.address.account &&
    selectedCell?.address.entity === cell.address.entity &&
    selectedCell?.address.time === cell.address.time;

  const isCrossHighlighted =
    hoveredCellInStore &&
    (hoveredCellInStore.address.account === cell.address.account ||
      hoveredCellInStore.address.entity === cell.address.entity ||
      hoveredCellInStore.address.time === cell.address.time);

  // Get color from account dimension
  const accountDim = sampleCube.dimensions.find((d) => d.name === 'Account')!;
  const accountMember = accountDim.members.find(
    (m) => m.id === cell.address.account
  )!;
  const baseColor = accountMember.color;

  // Animate scale, opacity, and position
  const { scale, opacity, animatedPosition } = useSpring({
    scale: hovered || isSelected ? 1.15 : isCrossHighlighted ? 1.05 : 1,
    opacity: isCrossHighlighted && !hovered ? 0.7 : 1,
    animatedPosition: position,
    config: { tension: 200, friction: 26 },
  });

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    setHovered(true);
    setHoveredCell(cell);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    setHoveredCell(null);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: any) => {
    e.stopPropagation();
    setSelectedCell(cell);
  };

  return (
    <animated.mesh
      ref={meshRef}
      position={animatedPosition}
      scale={scale}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      <boxGeometry args={[size, size, size]} />
      <animated.meshStandardMaterial
        color={baseColor}
        opacity={opacity}
        transparent
        roughness={0.3}
        metalness={0.1}
        emissive={hovered || isSelected ? baseColor : '#000000'}
        emissiveIntensity={hovered || isSelected ? 0.3 : 0}
      />
      {/* Wireframe overlay for better depth perception */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(size, size, size)]} />
        <lineBasicMaterial color="#ffffff" opacity={0.2} transparent />
      </lineSegments>
    </animated.mesh>
  );
}

// Quick THREE import for EdgeGeometry
import * as THREE from 'three';
