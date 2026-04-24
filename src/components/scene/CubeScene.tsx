import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { DataCube } from './DataCube';
import { SlicePlane } from './SlicePlane';

export function CubeScene() {
  return (
    <Canvas
      camera={{
        position: [8, 6, 8],
        fov: 50,
      }}
      className="bg-gradient-to-br from-slate-50 to-slate-100"
    >
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} />
      <directionalLight position={[-10, -10, -5]} intensity={0.3} />

      {/* Camera controls */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minPolarAngle={Math.PI / 6}  // 30 degrees from top
        maxPolarAngle={Math.PI / 2.2} // 82 degrees (prevent going below ground)
        minDistance={6}
        maxDistance={20}
      />

      {/* Main data cube */}
      <DataCube />

      {/* Slice plane */}
      <SlicePlane />

      {/* Grid helper for spatial reference */}
      <gridHelper args={[20, 20, '#94a3b8', '#cbd5e1']} position={[0, -0.5, 0]} />
    </Canvas>
  );
}
