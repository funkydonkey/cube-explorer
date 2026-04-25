import { create } from 'zustand';
import type { CellValue } from '../models/cube';

export type SliceFilter = {
  dimension: 'account' | 'entity' | 'time';
  memberId: string;
} | null;

export type DrillLevel = {
  dimension: 'account' | 'entity' | 'time';
  memberPath: string[];  // Path from root to current level
};

interface CubeStore {
  // Selected cell for info panel
  selectedCell: CellValue | null;
  setSelectedCell: (cell: CellValue | null) => void;

  // Active scenario (filters which cells are visible)
  activeScenario: 'actual' | 'budget';
  setActiveScenario: (scenario: 'actual' | 'budget') => void;

  // Active version (filters which cells are visible)
  activeVersion: 'v1' | 'v2' | 'v3';
  setActiveVersion: (version: 'v1' | 'v2' | 'v3') => void;

  // Active department (filters which cells are visible)
  activeDepartment: 'sales' | 'ops';
  setActiveDepartment: (department: 'sales' | 'ops') => void;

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

  // Drill-down state (for Phase 2)
  drillLevels: DrillLevel[];
  setDrillLevel: (dimension: 'account' | 'entity' | 'time', path: string[]) => void;
  drillDown: (dimension: 'account' | 'entity' | 'time', memberId: string) => void;
  drillUp: (dimension: 'account' | 'entity' | 'time') => void;
  resetDrill: (dimension: 'account' | 'entity' | 'time') => void;

  // Explosion state (for Phase 3)
  expansionFactor: number;
  setExpansionFactor: (factor: number) => void;
  toggleExplosion: () => void;
}

export const useCubeStore = create<CubeStore>((set) => ({
  selectedCell: null,
  setSelectedCell: (cell) => set({ selectedCell: cell }),

  activeScenario: 'actual',
  setActiveScenario: (scenario) => set({ activeScenario: scenario, selectedCell: null }),

  activeVersion: 'v1',
  setActiveVersion: (version) => set({ activeVersion: version, selectedCell: null }),

  activeDepartment: 'sales',
  setActiveDepartment: (department) => set({ activeDepartment: department, selectedCell: null }),

  sliceFilter: null,
  setSliceFilter: (filter) => set({ sliceFilter: filter }),
  clearSliceFilter: () => set({ sliceFilter: null }),

  tourActive: false,
  setTourActive: (active) => set({ tourActive: active }),
  tourStep: 0,
  setTourStep: (step) => set({ tourStep: step }),

  hoveredCell: null,
  setHoveredCell: (cell) => set({ hoveredCell: cell }),

  drillLevels: [],
  setDrillLevel: (dimension, path) => set((state) => ({
    drillLevels: [
      ...state.drillLevels.filter(d => d.dimension !== dimension),
      { dimension, memberPath: path },
    ],
  })),
  drillDown: (dimension, memberId) => set((state) => {
    const current = state.drillLevels.find(d => d.dimension === dimension);
    const newPath = current ? [...current.memberPath, memberId] : [memberId];
    return {
      drillLevels: [
        ...state.drillLevels.filter(d => d.dimension !== dimension),
        { dimension, memberPath: newPath },
      ],
    };
  }),
  drillUp: (dimension) => set((state) => {
    const current = state.drillLevels.find(d => d.dimension === dimension);
    if (!current || current.memberPath.length <= 1) {
      return state;
    }
    const newPath = current.memberPath.slice(0, -1);
    return {
      drillLevels: [
        ...state.drillLevels.filter(d => d.dimension !== dimension),
        { dimension, memberPath: newPath },
      ],
    };
  }),
  resetDrill: (dimension) => set((state) => ({
    drillLevels: state.drillLevels.filter(d => d.dimension !== dimension),
  })),

  expansionFactor: 1.0,
  setExpansionFactor: (factor) => set({ expansionFactor: factor }),
  toggleExplosion: () => set((state) => ({
    expansionFactor: state.expansionFactor === 1.0 ? 1.5 : 1.0,
  })),
}));
