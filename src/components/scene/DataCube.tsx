import { useMemo } from 'react';
import { sampleCube } from '../../models/sample-data';
import { useCubeStore } from '../../store/cube-store';
import { useSlice } from '../../hooks/useSlice';
import { getDimensionMemberIndex } from '../../models/cube';
import { CubeCell } from './CubeCell';
import { AxisLabels } from './AxisLabels';

export function DataCube() {
  const activeScenario = useCubeStore((state) => state.activeScenario);
  const sliceFilter = useCubeStore((state) => state.sliceFilter);

  // Get filtered cells based on scenario and slice
  const visibleCells = useSlice(sampleCube.cells, activeScenario, sliceFilter);

  // Get dimensions for axis calculations
  const accountDim = sampleCube.dimensions.find((d) => d.name === 'Account')!;
  const entityDim = sampleCube.dimensions.find((d) => d.name === 'Entity')!;
  const timeDim = sampleCube.dimensions.find((d) => d.name === 'Time')!;

  // Cell spacing
  const cellSize = 0.8;
  const gap = 0.3;
  const spacing = cellSize + gap;

  // Map cells to 3D positions
  const cellsWithPositions = useMemo(() => {
    return visibleCells.map((cell) => {
      const accountIndex = getDimensionMemberIndex(accountDim, cell.address.account);
      const entityIndex = getDimensionMemberIndex(entityDim, cell.address.entity);
      const timeIndex = getDimensionMemberIndex(timeDim, cell.address.time);

      // Position: X = time, Y = account, Z = entity
      const x = timeIndex * spacing;
      const y = accountIndex * spacing;
      const z = entityIndex * spacing;

      return {
        cell,
        position: [x, y, z] as [number, number, number],
      };
    });
  }, [visibleCells, accountDim, entityDim, timeDim, spacing]);

  // Calculate cube dimensions for centering
  const xExtent = (timeDim.members.length - 1) * spacing;
  const yExtent = (accountDim.members.length - 1) * spacing;
  const zExtent = (entityDim.members.length - 1) * spacing;

  const centerOffset: [number, number, number] = [
    -xExtent / 2,
    -yExtent / 2,
    -zExtent / 2,
  ];

  return (
    <group position={centerOffset}>
      {/* Render all cells */}
      {cellsWithPositions.map(({ cell, position }) => (
        <CubeCell
          key={`${cell.address.account}-${cell.address.entity}-${cell.address.time}`}
          cell={cell}
          position={position}
          size={cellSize}
        />
      ))}

      {/* Axis labels */}
      <AxisLabels
        accountDim={accountDim}
        entityDim={entityDim}
        timeDim={timeDim}
        spacing={spacing}
        centerOffset={centerOffset}
      />
    </group>
  );
}
