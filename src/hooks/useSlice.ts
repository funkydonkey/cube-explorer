import { useMemo } from 'react';
import type { CellValue } from '../models/cube';
import type { SliceFilter } from '../store/cube-store';

/**
 * Filter cells based on active scenario, version, department and slice filter
 */
export function useSlice(
  allCells: CellValue[],
  activeScenario: 'actual' | 'budget',
  activeVersion: 'v1' | 'v2' | 'v3',
  activeDepartment: 'sales' | 'ops',
  sliceFilter: SliceFilter
): CellValue[] {
  return useMemo(() => {
    let filtered = allCells.filter(
      (cell) =>
        cell.address.scenario === activeScenario &&
        cell.address.version === activeVersion &&
        cell.address.department === activeDepartment
    );

    if (sliceFilter) {
      const { dimension, memberId } = sliceFilter;
      filtered = filtered.filter(
        (cell) => cell.address[dimension] === memberId
      );
    }

    return filtered;
  }, [allCells, activeScenario, activeVersion, activeDepartment, sliceFilter]);
}
