import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Orbit } from 'lucide-react';
import { calculatePlanetaryPositions, type PlanetaryPosition } from '../utils/astronomy';

const PLANET_COLORS: { [key: string]: string } = {
  Mercury: '#94a3b8',
  Venus: '#fcd34d',
  Mars: '#f87171',
  Jupiter: '#fb923c',
  Saturn: '#eab308'
};

const PLANET_INFO: { [key: string]: { distance: string; period: string; size: string } } = {
  Mercury: { distance: '0.39 AU', period: '88 days', size: '4,879 km' },
  Venus: { distance: '0.72 AU', period: '225 days', size: '12,104 km' },
  Mars: { distance: '1.52 AU', period: '687 days', size: '6,779 km' },
  Jupiter: { distance: '5.20 AU', period: '12 years', size: '139,820 km' },
  Saturn: { distance: '9.54 AU', period: '29 years', size: '116,460 km' }
};

export function PlanetaryPositions() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [planets, setPlanets] = useState<PlanetaryPosition[]>([]);
  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);

  useEffect(() => {
    const updatePositions = () => {
      const now = new Date();
      setCurrentDate(now);
      setPlanets(calculatePlanetaryPositions(now));
    };

    updatePositions();
    const interval = setInterval(updatePositions, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="planetary-positions">
      <h2 className="section-title text-gradient">Planetary Position Predictions</h2>

      <div className="planetary-content">
        {/* Solar System Visualization */}
        <motion.div
          className="solar-system glass-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="system-header">
            <Orbit className="orbit-icon" />
            <h3>Current Planetary Configuration</h3>
          </div>

          <div className="orbit-display">
            {/* Sun at center */}
            <div className="sun">☉</div>

            {/* Planetary orbits */}
            {planets.map((planet, index) => {
              const orbitRadius = 50 + index * 40;
              const angle = (planet.longitude * Math.PI) / 180;
              const x = Math.cos(angle) * orbitRadius;
              const y = Math.sin(angle) * orbitRadius;

              return (
                <div key={planet.name}>
                  {/* Orbit circle */}
                  <svg className="orbit-ring" style={{ width: orbitRadius * 2, height: orbitRadius * 2 }}>
                    <circle
                      cx={orbitRadius}
                      cy={orbitRadius}
                      r={orbitRadius}
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.1)"
                      strokeWidth="1"
                      strokeDasharray="5,5"
                    />
                  </svg>

                  {/* Planet */}
                  <motion.div
                    className="planet"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      backgroundColor: PLANET_COLORS[planet.name]
                    }}
                    whileHover={{ scale: 1.5 }}
                    onClick={() => setSelectedPlanet(planet.name)}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                  >
                    <div className="planet-label">{planet.name}</div>
                  </motion.div>
                </div>
              );
            })}
          </div>

          <div className="date-display">
            <span className="label">Current Date:</span>
            <span className="value">{currentDate.toLocaleDateString()} {currentDate.toLocaleTimeString()}</span>
          </div>
        </motion.div>

        {/* Planet Cards Grid */}
        <div className="planets-grid">
          {planets.map((planet, index) => (
            <motion.div
              key={planet.name}
              className="planet-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setSelectedPlanet(planet.name)}
            >
              <div className="planet-header">
                <div
                  className="planet-icon"
                  style={{ backgroundColor: PLANET_COLORS[planet.name] }}
                />
                <h4>{planet.name}</h4>
              </div>

              <div className="planet-data">
                <div className="data-item">
                  <span className="data-label">Zodiac Position:</span>
                  <span className="data-value">{planet.zodiacSign}</span>
                </div>

                <div className="data-item">
                  <span className="data-label">Degrees in Sign:</span>
                  <span className="data-value">{planet.zodiacDegree.toFixed(2)}°</span>
                </div>

                <div className="data-item">
                  <span className="data-label">Ecliptic Longitude:</span>
                  <span className="data-value">{planet.longitude.toFixed(2)}°</span>
                </div>

                {/* Position indicator */}
                <div className="position-indicator">
                  <div className="indicator-track">
                    <motion.div
                      className="indicator-marker"
                      style={{ backgroundColor: PLANET_COLORS[planet.name] }}
                      initial={{ left: 0 }}
                      animate={{ left: `${(planet.zodiacDegree / 30) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <div className="indicator-labels">
                    <span>0°</span>
                    <span>30°</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Planet Info Modal */}
        {selectedPlanet && (
          <motion.div
            className="planet-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedPlanet(null)}
          >
            <motion.div
              className="planet-modal glass-card"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div
                  className="modal-planet-icon"
                  style={{ backgroundColor: PLANET_COLORS[selectedPlanet] }}
                />
                <h3>{selectedPlanet}</h3>
                <button className="close-btn" onClick={() => setSelectedPlanet(null)}>×</button>
              </div>

              {planets.find(p => p.name === selectedPlanet) && (
                <div className="modal-content">
                  <div className="modal-section">
                    <h4>Current Position</h4>
                    <div className="modal-data-grid">
                      <div className="modal-data-item">
                        <span className="label">Zodiac Sign:</span>
                        <span className="value">
                          {planets.find(p => p.name === selectedPlanet)?.zodiacSign}
                        </span>
                      </div>
                      <div className="modal-data-item">
                        <span className="label">Position in Sign:</span>
                        <span className="value">
                          {planets.find(p => p.name === selectedPlanet)?.zodiacDegree.toFixed(2)}°
                        </span>
                      </div>
                      <div className="modal-data-item">
                        <span className="label">Ecliptic Longitude:</span>
                        <span className="value">
                          {planets.find(p => p.name === selectedPlanet)?.longitude.toFixed(2)}°
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="modal-section">
                    <h4>Orbital Data</h4>
                    <div className="modal-data-grid">
                      <div className="modal-data-item">
                        <span className="label">Distance from Sun:</span>
                        <span className="value">{PLANET_INFO[selectedPlanet].distance}</span>
                      </div>
                      <div className="modal-data-item">
                        <span className="label">Orbital Period:</span>
                        <span className="value">{PLANET_INFO[selectedPlanet].period}</span>
                      </div>
                      <div className="modal-data-item">
                        <span className="label">Diameter:</span>
                        <span className="value">{PLANET_INFO[selectedPlanet].size}</span>
                      </div>
                    </div>
                  </div>

                  <div className="modal-note">
                    <p>
                      The Antikythera mechanism could predict the positions of the five visible
                      planets known to ancient Greeks, demonstrating remarkable astronomical
                      knowledge from over 2,000 years ago.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </div>

      <style>{`
        .planetary-positions {
          padding: 3rem 0;
        }

        .planetary-content {
          max-width: 1400px;
          margin: 0 auto;
        }

        .solar-system {
          padding: 2rem;
          margin-bottom: 2rem;
        }

        .system-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 2rem;
        }

        .orbit-icon {
          width: 28px;
          height: 28px;
          color: #3b82f6;
        }

        .system-header h3 {
          margin: 0;
          font-size: 1.5rem;
          color: white;
        }

        .orbit-display {
          position: relative;
          width: 100%;
          height: 500px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 2rem 0;
        }

        .sun {
          position: absolute;
          width: 40px;
          height: 40px;
          font-size: 2.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          filter: drop-shadow(0 0 20px #fbbf24);
        }

        .orbit-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .planet {
          position: absolute;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          cursor: pointer;
          box-shadow: 0 0 15px currentColor;
          transition: all 0.3s ease;
          z-index: 5;
        }

        .planet:hover {
          box-shadow: 0 0 25px currentColor;
        }

        .planet-label {
          position: absolute;
          top: 25px;
          left: 50%;
          transform: translateX(-50%);
          white-space: nowrap;
          font-size: 0.75rem;
          color: white;
          background: rgba(0, 0, 0, 0.7);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          pointer-events: none;
        }

        .date-display {
          text-align: center;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-md);
        }

        .date-display .label {
          color: rgba(255, 255, 255, 0.6);
          margin-right: 0.5rem;
        }

        .date-display .value {
          color: white;
          font-weight: 500;
        }

        .planets-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .planet-card {
          padding: 1.5rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .planet-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .planet-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          box-shadow: 0 0 15px currentColor;
        }

        .planet-header h4 {
          margin: 0;
          font-size: 1.3rem;
          color: white;
        }

        .planet-data {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .data-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .data-label {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
        }

        .data-value {
          color: white;
          font-weight: 500;
        }

        .position-indicator {
          margin-top: 1rem;
        }

        .indicator-track {
          position: relative;
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
          margin-bottom: 0.5rem;
        }

        .indicator-marker {
          position: absolute;
          top: 0;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          transform: translate(-50%, -25%);
          box-shadow: 0 0 10px currentColor;
        }

        .indicator-labels {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.4);
        }

        .planet-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 2rem;
        }

        .planet-modal {
          max-width: 600px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          padding: 2rem;
        }

        .modal-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
          position: relative;
        }

        .modal-planet-icon {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          box-shadow: 0 0 20px currentColor;
        }

        .modal-header h3 {
          margin: 0;
          font-size: 2rem;
          color: white;
          flex: 1;
        }

        .close-btn {
          width: 40px;
          height: 40px;
          border: none;
          background: rgba(255, 255, 255, 0.1);
          color: white;
          font-size: 2rem;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
        }

        .close-btn:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: rotate(90deg);
        }

        .modal-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .modal-section h4 {
          margin: 0 0 1rem 0;
          color: #3b82f6;
          font-size: 1.2rem;
        }

        .modal-data-grid {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .modal-data-item {
          display: flex;
          justify-content: space-between;
          padding: 0.75rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-sm);
        }

        .modal-data-item .label {
          color: rgba(255, 255, 255, 0.6);
        }

        .modal-data-item .value {
          color: white;
          font-weight: 600;
        }

        .modal-note {
          padding: 1.5rem;
          background: rgba(59, 130, 246, 0.1);
          border-radius: var(--radius-md);
          border-left: 3px solid #3b82f6;
        }

        .modal-note p {
          margin: 0;
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .orbit-display {
            height: 400px;
          }

          .planets-grid {
            grid-template-columns: 1fr;
          }

          .planet-modal {
            padding: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}
