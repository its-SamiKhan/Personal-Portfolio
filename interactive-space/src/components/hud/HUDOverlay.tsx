import React from 'react';
import { Volume2, VolumeX, ExternalLink } from 'lucide-react';
import { useGameStore, STATIONS_DATA } from '../../store/useGameStore';
import { soundEngine } from '../../audio/soundEngine';

export const HUDOverlay: React.FC = () => {
  const { speed, activeSector, activeStationId, soundEnabled, toggleSound, setIsModalOpen } = useGameStore();

  const handleInspect = () => {
    if (activeStationId) {
      soundEngine.playChime(soundEnabled);
      setIsModalOpen(true);
    }
  };

  const activeStation = activeStationId ? STATIONS_DATA[activeStationId] : null;

  return (
    <div id="hud-overlay" className="hud-container">
      {/* TOP BAR */}
      <header className="hud-header">
        <div class="hud-brand">
          <span className="status-dot"></span>
          <span className="brand-title">SAMI KHAN</span>
          <span className="brand-divider">/</span>
          <span className="brand-sub">LUNAR LAB v2.0 (R3F)</span>
        </div>

        <div className="hud-top-right">
          <div className="hud-pill zone-indicator">
            <span className="zone-label">SECTOR:</span>
            <span id="current-zone" className="zone-val">{activeSector}</span>
          </div>

          <button id="audio-toggle" className="hud-btn" title="Toggle Audio" onClick={toggleSound}>
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>

          <a href="../index.html" className="hud-btn link-btn">
            <span>Exit Sim</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </header>

      {/* DYNAMIC PROXIMITY PROMPT */}
      {activeStation && (
        <div id="proximity-prompt" className="proximity-prompt">
          <div className="prompt-badge">CITY DETECTED</div>
          <h3>{activeStation.title}</h3>
          <div className="prompt-action" onClick={handleInspect} style={{ cursor: 'pointer' }}>
            <span className="key-cap">E</span> <span className="prompt-text">PRESS TO INSPECT</span>
          </div>
        </div>
      )}

      {/* BOTTOM BAR */}
      <footer className="hud-footer">
        {/* Quick Controls Helper */}
        <div className="hud-pill controls-pill">
          <div className="key-group">
            <span className="key-cap">WASD</span>
            <span className="key-label">Drive</span>
          </div>
          <div className="key-group">
            <span className="key-cap">SPACE</span>
            <span className="key-label">Brake</span>
          </div>
          <div className="key-group">
            <span className="key-cap">E</span>
            <span className="key-label">Interact</span>
          </div>
        </div>

        {/* Minimal Telemetry */}
        <div className="telemetry-group">
          <div className="stat-item">
            <span className="stat-label">VELOCITY</span>
            <div className="stat-value">
              <span id="speed-val">{Math.round(speed)}</span> <small>KM/H</small>
            </div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-label">RADAR</span>
            <div className="stat-value text-accent">{activeStation ? 'TARGET DETECTED' : 'LOCKED'}</div>
          </div>
        </div>
      </footer>
    </div>
  );
};
