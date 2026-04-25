// Core data model for the CPM data cube

export type DimensionMember = {
  id: string;
  label: string;          // e.g. "Revenue", "Q1 2025", "North America"
  description: string;    // Plain-English tooltip
  color: string;          // Consistent visual coding
  children?: DimensionMember[];  // Optional hierarchy for drill-down
  isAggregate?: boolean;         // True if has children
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
  version: string;        // NEW: version dimension
  department: string;     // NEW: department dimension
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

// Helper to get all leaf members from a hierarchy (recursive)
export function getLeafMembers(member: DimensionMember): DimensionMember[] {
  if (!member.children || member.children.length === 0) {
    return [member];
  }
  return member.children.flatMap(getLeafMembers);
}

// Helper to find a member by ID in a hierarchy (recursive)
export function findMemberById(
  members: DimensionMember[],
  id: string
): DimensionMember | undefined {
  for (const member of members) {
    if (member.id === id) return member;
    if (member.children) {
      const found = findMemberById(member.children, id);
      if (found) return found;
    }
  }
  return undefined;
}
