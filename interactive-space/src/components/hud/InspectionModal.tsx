import React from 'react';
import { X, ExternalLink } from 'lucide-react';
import { useGameStore, STATIONS_DATA } from '../../store/useGameStore';

export const InspectionModal: React.FC = () => {
  const { isModalOpen, activeStationId, setIsModalOpen } = useGameStore();

  if (!isModalOpen || !activeStationId) return null;

  const data = STATIONS_DATA[activeStationId];
  if (!data) return null;

  return (
    <div id="inspection-modal" className="modal-overlay">
      <div className="modal-card">
        <button id="modal-close" className="modal-close-btn" onClick={() => setIsModalOpen(false)}>
          <X size={24} />
        </button>

        <div className="modal-header">
          <span className="modal-category">{data.category}</span>
          <h2>{data.title}</h2>
          <span className="modal-subtitle">{data.subtitle}</span>
        </div>

        <div className="modal-body">
          <p>{data.desc}</p>
          <ul>
            {data.bullets.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
        </div>

        <div className="modal-footer">
          <div className="modal-links-container">
            {data.links.map((link, idx) => (
              <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" className="modal-link-btn">
                <i className={link.icon}></i> {link.text} <ExternalLink size={12} />
              </a>
            ))}
          </div>
          <button className="btn modal-action-btn" onClick={() => setIsModalOpen(false)}>
            Resume Exploration
          </button>
        </div>
      </div>
    </div>
  );
};
