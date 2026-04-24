import { useCubeStore } from '../../store/cube-store';

export function Header() {
  const setTourActive = useCubeStore((state) => state.setTourActive);

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            CPM Data Cube Explorer
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Interactive visualization of how multidimensional finance systems store data
          </p>
        </div>
        <button
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
          onClick={() => setTourActive(true)}
        >
          Start Tour
        </button>
      </div>
    </header>
  );
}
