import { useCubeStore } from '../../store/cube-store';
import { sampleCube } from '../../models/sample-data';

export function Controls() {
  const activeScenario = useCubeStore((state) => state.activeScenario);
  const setActiveScenario = useCubeStore((state) => state.setActiveScenario);
  const activeVersion = useCubeStore((state) => state.activeVersion);
  const setActiveVersion = useCubeStore((state) => state.setActiveVersion);
  const activeDepartment = useCubeStore((state) => state.activeDepartment);
  const setActiveDepartment = useCubeStore((state) => state.setActiveDepartment);
  const sliceFilter = useCubeStore((state) => state.sliceFilter);
  const setSliceFilter = useCubeStore((state) => state.setSliceFilter);
  const clearSliceFilter = useCubeStore((state) => state.clearSliceFilter);
  const expansionFactor = useCubeStore((state) => state.expansionFactor);
  const toggleExplosion = useCubeStore((state) => state.toggleExplosion);

  const timeDim = sampleCube.dimensions.find((d) => d.name === 'Time')!;
  const versionDim = sampleCube.dimensions.find((d) => d.name === 'Version')!;
  const departmentDim = sampleCube.dimensions.find((d) => d.name === 'Department')!;

  return (
    <div className="bg-white border-t border-slate-200 px-6 py-4">
      <div className="flex items-center gap-6 flex-wrap">
        {/* Scenario Toggle */}
        <div className="flex items-center gap-3 scenario-toggle">
          <label className="text-sm font-medium text-slate-700">Scenario:</label>
          <div className="flex gap-2">
            <button
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeScenario === 'actual'
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              onClick={() => setActiveScenario('actual')}
            >
              Actual
            </button>
            <button
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeScenario === 'budget'
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              onClick={() => setActiveScenario('budget')}
            >
              Budget
            </button>
          </div>
        </div>

        {/* Version Toggle */}
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-slate-700">Version:</label>
          <div className="flex gap-2">
            {versionDim.members.map((member) => (
              <button
                key={member.id}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeVersion === member.id
                    ? 'bg-pink-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
                onClick={() => setActiveVersion(member.id as 'v1' | 'v2' | 'v3')}
              >
                {member.label}
              </button>
            ))}
          </div>
        </div>

        {/* Department Toggle */}
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-slate-700">Department:</label>
          <div className="flex gap-2">
            {departmentDim.members.map((member) => (
              <button
                key={member.id}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeDepartment === member.id
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
                onClick={() => setActiveDepartment(member.id as 'sales' | 'ops')}
              >
                {member.label}
              </button>
            ))}
          </div>
        </div>

        {/* Slice Controls */}
        <div className="flex items-center gap-3 slice-controls">
          <label className="text-sm font-medium text-slate-700">Slice by Time:</label>
          <div className="flex gap-2">
            {timeDim.members.map((member) => (
              <button
                key={member.id}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  sliceFilter?.dimension === 'time' && sliceFilter?.memberId === member.id
                    ? 'bg-orange-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
                onClick={() => {
                  if (sliceFilter?.dimension === 'time' && sliceFilter?.memberId === member.id) {
                    clearSliceFilter();
                  } else {
                    setSliceFilter({ dimension: 'time', memberId: member.id });
                  }
                }}
              >
                {member.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clear Filter */}
        {sliceFilter && (
          <button
            className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors"
            onClick={clearSliceFilter}
          >
            Clear Slice
          </button>
        )}

        {/* Explosion Toggle */}
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-slate-700">View:</label>
          <button
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              expansionFactor > 1.0
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
            onClick={toggleExplosion}
          >
            {expansionFactor > 1.0 ? '📦 Collapse' : '💥 Explode'}
          </button>
        </div>

        {/* Help Text */}
        <div className="ml-auto text-xs text-slate-500">
          💡 Rotate: Drag • Zoom: Scroll • Select: Click a cube
        </div>
      </div>
    </div>
  );
}
