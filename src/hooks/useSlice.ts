import { useMemo } from 'react';
import type { CellValue } from '../models/cube';
import type { SliceFilter } from '../store/cube-store';

/**
 * Filter cells based on active scenario and slice filter
 */
export function useSlice(
  allCells: CellValue[],
  activeScenario: 'actual' | 'budget',
  sliceFilter: SliceFilter
): CellValue[] {
  return useMemo(() => {
    let filtered = allCells.filter(
      (cell) => cell.address.scenario === activeScenario
    );

    if (sliceFilter) {
      const { dimension, memberId } = sliceFilter;
      filtered = filtered.filter(
        (cell) => cell.address[dimension] === memberId
      );
    }

    return filtered;
  }, [allCells, activeScenario, sliceFilter]);
}
