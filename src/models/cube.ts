// Core data model for the CPM data cube

export type DimensionMember = {
  id: string;
  label: string;          // e.g. "Revenue", "Q1 2025", "North America"
  description: string;    // Plain-English tooltip
  color: string;          // Consistent visual coding
};

export type Dimension = {
  name: string;           // "Account" | "Entity" | "Time" | "Scenario"
  members: DimensionMember[];
};

export type CellAddress = {
  account: string;        // member id
  entity: string;
  time: string;
  scenario: string;
};

export type CellValue = {
  address: CellAddress;
  value: number;
  formatted: string;      // "$1,234,567"
  explanation: string;    // "This is Revenue for North America in Q1 2025 under the Budget scenario"
};

export type CubeDefinition = {
  dimensions: Dimension[];
  cells: CellValue[];
};

// Helper type for 3D positioning
export type Position3D = [number, number, number];

// Helper to get dimension index from member ID
export function getDimensionMemberIndex(
  dimension: Dimension,
  memberId: string
): number {
  return dimension.members.findIndex(m => m.id === memberId);
}

// Helper to format currency
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}
