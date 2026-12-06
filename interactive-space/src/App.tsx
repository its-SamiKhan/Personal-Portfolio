import React, { useEffect } from 'react';
import { Canvas3D } from './components/3d/Canvas3D';
import { HUDOverlay } from './components/hud/HUDOverlay';
import { InspectionModal } from './components/hud/InspectionModal';
import { useGameStore } from './store/useGameStore';
import { Rocket } from 'lucide-react';

export const App: React.FC = () => {
  const { isLoading, setIsLoading } = useGameStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [setIsLoading]);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* 3D WebGL Canvas */}
      <Canvas3D />

      {/* Loading Overlay */}
      {isLoading && (
        <div id="loading-screen" className="loading-screen">
          <div className="loader-content">
            <div className="space-icon">
              <Rocket size={48} className="animate-bounce" />
            </div>
            <h2>INITIALIZING LUNAR LAB v2.0</h2>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '100%' }}></div>
            </div>
            <p id="loading-status">React Three Fiber & TypeScript Engine Loaded</p>
          </div>
        </div>
      )}

      {/* Ultra Minimal HUD */}
      <HUDOverlay />

      {/* Inspection Modal */}
      <InspectionModal />
    </div>
  );
};

export default App;
