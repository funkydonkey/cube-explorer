import { CubeScene } from './components/scene/CubeScene';
import { InfoPanel } from './components/ui/InfoPanel';
import { Header } from './components/ui/Header';
import { Controls } from './components/ui/Controls';
import { GuidedTour } from './components/ui/GuidedTour';

function App() {
  return (
    <div className="w-screen h-screen flex flex-col overflow-hidden bg-slate-50">
      {/* Header */}
      <Header />

      {/* Main content area */}
      <div className="flex-1 flex overflow-hidden">
        {/* 3D Canvas */}
        <div className="flex-1 relative cube-scene">
          <CubeScene />
        </div>

        {/* Info Panel - right sidebar */}
        <div className="info-panel">
          <InfoPanel />
        </div>
      </div>

      {/* Bottom controls */}
      <Controls />

      {/* Guided tour */}
      <GuidedTour />
    </div>
  );
}

export default App;
