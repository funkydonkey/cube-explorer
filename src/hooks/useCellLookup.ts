import { useMemo } from 'react';
import type { CellValue, CellAddress } from '../models/cube';

/**
 * Create a lookup map for fast cell retrieval by address
 */
export function useCellLookup(cells: CellValue[]) {
  return useMemo(() => {
    const map = new Map<string, CellValue>();

    cells.forEach((cell) => {
      const key = getCellKey(cell.address);
      map.set(key, cell);
    });

    return {
      get: (address: CellAddress) => map.get(getCellKey(address)),
      has: (address: CellAddress) => map.has(getCellKey(address)),
    };
  }, [cells]);
}

function getCellKey(address: CellAddress): string {
  return `${address.account}|${address.entity}|${address.time}|${address.scenario}|${address.version}|${address.department}`;
}
