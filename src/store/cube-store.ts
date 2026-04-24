import { create } from 'zustand';
import type { CellValue } from '../models/cube';

export type SliceFilter = {
  dimension: 'account' | 'entity' | 'time';
  memberId: string;
} | null;

interface CubeStore {
  // Selected cell for info panel
  selectedCell: CellValue | null;
  setSelectedCell: (cell: CellValue | null) => void;

  // Active scenario (filters which cells are visible)
  activeScenario: 'actual' | 'budget';
  setActiveScenario: (scenario: 'actual' | 'budget') => void;

  // Slice filter (show only one member of a dimension)
  sliceFilter: SliceFilter;
  setSliceFilter: (filter: SliceFilter) => void;
  clearSliceFilter: () => void;

  // Guided tour state
  tourActive: boolean;
  setTourActive: (active: boolean) => void;
  tourStep: number;
  setTourStep: (step: number) => void;

  // Hovered cell (for cross-highlighting)
  hoveredCell: CellValue | null;
  setHoveredCell: (cell: CellValue | null) => void;
}

export const useCubeStore = create<CubeStore>((set) => ({
  selectedCell: null,
  setSelectedCell: (cell) => set({ selectedCell: cell }),

  activeScenario: 'actual',
  setActiveScenario: (scenario) => set({ activeScenario: scenario }),

  sliceFilter: null,
  setSliceFilter: (filter) => set({ sliceFilter: filter }),
  clearSliceFilter: () => set({ sliceFilter: null }),

  tourActive: false,
  setTourActive: (active) => set({ tourActive: active }),
  tourStep: 0,
  setTourStep: (step) => set({ tourStep: step }),

  hoveredCell: null,
  setHoveredCell: (cell) => set({ hoveredCell: cell }),
}));
