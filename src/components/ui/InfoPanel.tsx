import { useCubeStore } from '../../store/cube-store';
import { sampleCube } from '../../models/sample-data';

export function InfoPanel() {
  const selectedCell = useCubeStore((state) => state.selectedCell);

  // Get dimension details for selected cell
  const getAccountLabel = (id: string) => {
    const dim = sampleCube.dimensions.find((d) => d.name === 'Account');
    return dim?.members.find((m) => m.id === id)?.label || id;
  };

  const getEntityLabel = (id: string) => {
    const dim = sampleCube.dimensions.find((d) => d.name === 'Entity');
    return dim?.members.find((m) => m.id === id)?.label || id;
  };

  const getTimeLabel = (id: string) => {
    const dim = sampleCube.dimensions.find((d) => d.name === 'Time');
    return dim?.members.find((m) => m.id === id)?.label || id;
  };

  const getScenarioLabel = (id: string) => {
    const dim = sampleCube.dimensions.find((d) => d.name === 'Scenario');
    return dim?.members.find((m) => m.id === id)?.label || id;
  };

  const getVersionLabel = (id: string) => {
    const dim = sampleCube.dimensions.find((d) => d.name === 'Version');
    return dim?.members.find((m) => m.id === id)?.label || id;
  };

  const getDepartmentLabel = (id: string) => {
    const dim = sampleCube.dimensions.find((d) => d.name === 'Department');
    return dim?.members.find((m) => m.id === id)?.label || id;
  };

  return (
    <div className="w-96 bg-white border-l border-slate-200 overflow-y-auto">
      <div className="p-6">
        {selectedCell ? (
          <div className="space-y-6">
            {/* Cell Value */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {selectedCell.formatted}
              </h2>
              <p className="text-sm text-slate-600">{selectedCell.explanation}</p>
            </div>

            {/* Cell Address */}
            <div className="bg-slate-50 rounded-lg p-4 space-y-3">
              <h3 className="font-semibold text-slate-900 text-sm">Cell Address</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Account:</span>
                  <span className="font-medium text-slate-900">
                    {getAccountLabel(selectedCell.address.account)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Entity:</span>
                  <span className="font-medium text-slate-900">
                    {getEntityLabel(selectedCell.address.entity)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Time Period:</span>
                  <span className="font-medium text-slate-900">
                    {getTimeLabel(selectedCell.address.time)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Scenario:</span>
                  <span className="font-medium text-slate-900">
                    {getScenarioLabel(selectedCell.address.scenario)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Version:</span>
                  <span className="font-medium text-slate-900">
                    {getVersionLabel(selectedCell.address.version)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Department:</span>
                  <span className="font-medium text-slate-900">
                    {getDepartmentLabel(selectedCell.address.department)}
                  </span>
                </div>
              </div>
            </div>

            {/* What This Means */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 text-sm mb-2">
                💡 How This Works
              </h3>
              <p className="text-sm text-blue-800">
                This value sits at the intersection of <strong>six dimensions</strong>.
                The system finds it by looking up the combination of Account, Entity,
                Time, Scenario, Version, and Department—like a 6D data structure.
              </p>
            </div>

            {/* Concept Cards */}
            <div className="space-y-3">
              <ConceptCard
                title="What is a Data Cube?"
                content="A multidimensional data structure. Instead of just rows and columns like a spreadsheet, you have multiple dimensions (Account, Entity, Time, Scenario). Each cell sits at the intersection of ALL dimensions."
              />
              <ConceptCard
                title="Why Not Just Use Excel?"
                content="Excel is 2D. For 4+ dimensions, you'd need hundreds of tabs and complex formulas. A cube stores it all in one structure and lets you slice any way you want."
              />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Welcome message */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                Welcome to the Cube Explorer
              </h2>
              <p className="text-sm text-slate-600">
                Click any cube cell to see its details and understand how CPM systems
                store multidimensional data.
              </p>
            </div>

            {/* Legend */}
            <div className="bg-slate-50 rounded-lg p-4">
              <h3 className="font-semibold text-slate-900 text-sm mb-3">Color Legend</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: '#3b82f6' }} />
                  <span className="text-slate-700">Revenue</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: '#60a5fa' }} />
                  <span className="text-slate-700">COGS</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: '#93c5fd' }} />
                  <span className="text-slate-700">OpEx</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: '#1e40af' }} />
                  <span className="text-slate-700">Net Income</span>
                </div>
              </div>
            </div>

            {/* Concept Cards */}
            <div className="space-y-3">
              <ConceptCard
                title="What is a Data Cube?"
                content="A multidimensional data structure. Instead of just rows and columns like a spreadsheet, you have multiple dimensions (Account, Entity, Time, Scenario, Version, Department). Each cell sits at the intersection of ALL dimensions."
              />
              <ConceptCard
                title="What are Dimensions?"
                content="Dimensions are the ways you categorize data. In finance: what account, which entity, what time period, which scenario, which version, and which department. Real CPM systems like OneStream can have 10+ dimensions."
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ConceptCard({ title, content }: { title: string; content: string }) {
  return (
    <details className="bg-slate-50 rounded-lg p-4 cursor-pointer hover:bg-slate-100 transition-colors">
      <summary className="font-semibold text-slate-900 text-sm">
        {title}
      </summary>
      <p className="text-sm text-slate-700 mt-2">{content}</p>
    </details>
  );
}
