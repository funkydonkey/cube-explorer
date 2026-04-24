import type { CubeDefinition, CellValue } from './cube';
import { formatCurrency } from './cube';

// Sample data for finance cube
// 4 accounts × 3 entities × 4 time periods × 2 scenarios = 96 cells

export const sampleCube: CubeDefinition = {
  dimensions: [
    {
      name: 'Account',
      members: [
        {
          id: 'revenue',
          label: 'Revenue',
          description: 'Total income from sales and services',
          color: '#3b82f6', // blue
        },
        {
          id: 'cogs',
          label: 'COGS',
          description: 'Cost of Goods Sold - direct costs of producing goods',
          color: '#60a5fa', // lighter blue
        },
        {
          id: 'opex',
          label: 'OpEx',
          description: 'Operating Expenses - overhead and administrative costs',
          color: '#93c5fd', // even lighter blue
        },
        {
          id: 'netincome',
          label: 'Net Income',
          description: 'Bottom line profit after all expenses',
          color: '#1e40af', // dark blue
        },
      ],
    },
    {
      name: 'Entity',
      members: [
        {
          id: 'na',
          label: 'North America',
          description: 'United States and Canada operations',
          color: '#10b981', // green
        },
        {
          id: 'eu',
          label: 'Europe',
          description: 'European market operations',
          color: '#34d399', // lighter green
        },
        {
          id: 'apac',
          label: 'APAC',
          description: 'Asia-Pacific region operations',
          color: '#6ee7b7', // even lighter green
        },
      ],
    },
    {
      name: 'Time',
      members: [
        {
          id: 'q1',
          label: 'Q1 2025',
          description: 'First quarter: January - March 2025',
          color: '#f59e0b', // orange
        },
        {
          id: 'q2',
          label: 'Q2 2025',
          description: 'Second quarter: April - June 2025',
          color: '#fbbf24', // lighter orange
        },
        {
          id: 'q3',
          label: 'Q3 2025',
          description: 'Third quarter: July - September 2025',
          color: '#fcd34d', // even lighter orange
        },
        {
          id: 'q4',
          label: 'Q4 2025',
          description: 'Fourth quarter: October - December 2025',
          color: '#d97706', // dark orange
        },
      ],
    },
    {
      name: 'Scenario',
      members: [
        {
          id: 'actual',
          label: 'Actual',
          description: 'Real financial results from operations',
          color: '#8b5cf6', // purple
        },
        {
          id: 'budget',
          label: 'Budget',
          description: 'Planned financial targets',
          color: '#a78bfa', // lighter purple
        },
      ],
    },
  ],
  cells: generateSampleCells(),
};

function generateSampleCells(): CellValue[] {
  const cells: CellValue[] = [];

  // Base values for realistic finance data
  const baseRevenue = {
    na: { q1: 1200000, q2: 1350000, q3: 1400000, q4: 1500000 },
    eu: { q1: 800000, q2: 850000, q3: 900000, q4: 950000 },
    apac: { q1: 600000, q2: 650000, q3: 700000, q4: 750000 },
  };

  const accounts = ['revenue', 'cogs', 'opex', 'netincome'];
  const entities = ['na', 'eu', 'apac'] as const;
  const periods = ['q1', 'q2', 'q3', 'q4'] as const;
  const scenarios = ['actual', 'budget'];

  for (const account of accounts) {
    for (const entity of entities) {
      for (const period of periods) {
        for (const scenario of scenarios) {
          const revenue = baseRevenue[entity][period];

          let value: number;

          // Calculate value based on account type
          switch (account) {
            case 'revenue':
              value = revenue;
              // Budget is typically 5-10% higher than actual
              if (scenario === 'budget') {
                value = Math.round(value * 1.07);
              }
              break;
            case 'cogs':
              // COGS is typically 40-50% of revenue
              value = Math.round(revenue * 0.45);
              if (scenario === 'budget') {
                value = Math.round(value * 0.95); // Budget aims for lower COGS
              }
              break;
            case 'opex':
              // OpEx is typically 25-35% of revenue
              value = Math.round(revenue * 0.30);
              if (scenario === 'budget') {
                value = Math.round(value * 0.92); // Budget aims for lower OpEx
              }
              break;
            case 'netincome':
              // Net Income = Revenue - COGS - OpEx
              const cogsValue = Math.round(revenue * (scenario === 'budget' ? 0.45 * 0.95 : 0.45));
              const opexValue = Math.round(revenue * (scenario === 'budget' ? 0.30 * 0.92 : 0.30));
              const revenueValue = scenario === 'budget' ? Math.round(revenue * 1.07) : revenue;
              value = revenueValue - cogsValue - opexValue;
              break;
            default:
              value = 0;
          }

          const accountLabel = getAccountLabel(account);
          const entityLabel = getEntityLabel(entity);
          const periodLabel = getPeriodLabel(period);
          const scenarioLabel = scenario === 'actual' ? 'Actual' : 'Budget';

          cells.push({
            address: {
              account,
              entity,
              time: period,
              scenario,
            },
            value,
            formatted: formatCurrency(value),
            explanation: `This is ${accountLabel} for ${entityLabel} in ${periodLabel} under the ${scenarioLabel} scenario.`,
          });
        }
      }
    }
  }

  return cells;
}

function getAccountLabel(account: string): string {
  const labels: Record<string, string> = {
    revenue: 'Revenue',
    cogs: 'Cost of Goods Sold',
    opex: 'Operating Expenses',
    netincome: 'Net Income',
  };
  return labels[account] || account;
}

function getEntityLabel(entity: string): string {
  const labels: Record<string, string> = {
    na: 'North America',
    eu: 'Europe',
    apac: 'APAC',
  };
  return labels[entity] || entity;
}

function getPeriodLabel(period: string): string {
  const labels: Record<string, string> = {
    q1: 'Q1 2025',
    q2: 'Q2 2025',
    q3: 'Q3 2025',
    q4: 'Q4 2025',
  };
  return labels[period] || period;
}
