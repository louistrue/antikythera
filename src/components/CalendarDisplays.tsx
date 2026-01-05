import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Eclipse } from 'lucide-react';
import {
  calculateSolarPosition,
  calculateLunarPhase,
  calculateNextEclipse,
  type SolarPosition,
  type LunarPhase
} from '../utils/astronomy';

export function CalendarDisplays() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [solarPosition, setSolarPosition] = useState<SolarPosition | null>(null);
  const [lunarPhase, setLunarPhase] = useState<LunarPhase | null>(null);
  const [nextEclipse, setNextEclipse] = useState<any>(null);

  useEffect(() => {
    const updateCalculations = () => {
      setSolarPosition(calculateSolarPosition(currentDate));
      setLunarPhase(calculateLunarPhase(currentDate));
      setNextEclipse(calculateNextEclipse(currentDate));
    };

    updateCalculations();

    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, [currentDate]);

  return (
    <div className="calendar-displays">
      <h2 className="section-title text-gradient">Astronomical Calendars</h2>

      <div className="calendar-grid">
        {/* Solar Calendar */}
        <motion.div
          className="calendar-card glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="card-header">
            <Sun className="icon" />
            <h3>Solar Calendar</h3>
          </div>

          {solarPosition && (
            <div className="card-content">
              <div className="data-row">
                <span className="label">Current Date:</span>
                <span className="value">{currentDate.toLocaleDateString()}</span>
              </div>

              <div className="data-row">
                <span className="label">Day of Year:</span>
                <span className="value">{solarPosition.dayOfYear} / 365</span>
              </div>

              <div className="data-row">
                <span className="label">Zodiac Sign:</span>
                <span className="value zodiac">{solarPosition.zodiacSign}</span>
              </div>

              <div className="data-row">
                <span className="label">Position:</span>
                <span className="value">{solarPosition.zodiacDegree.toFixed(1)}° in {solarPosition.zodiacSign}</span>
              </div>

              <div className="data-row">
                <span className="label">Ecliptic Longitude:</span>
                <span className="value">{solarPosition.longitude.toFixed(2)}°</span>
              </div>

              {/* Solar year progress bar */}
              <div className="progress-container">
                <div className="progress-label">Year Progress</div>
                <div className="progress-bar">
                  <motion.div
                    className="progress-fill solar"
                    initial={{ width: 0 }}
                    animate={{ width: `${(solarPosition.dayOfYear / 365) * 100}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
                <div className="progress-percentage">
                  {((solarPosition.dayOfYear / 365) * 100).toFixed(1)}%
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Lunar Calendar */}
        <motion.div
          className="calendar-card glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="card-header">
            <Moon className="icon" />
            <h3>Lunar Calendar</h3>
          </div>

          {lunarPhase && (
            <div className="card-content">
              <div className="moon-phase-display">
                <div className="moon-icon">
                  <svg width="120" height="120" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="55" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                    <circle
                      cx="60"
                      cy="60"
                      r="55"
                      fill="#f1f5f9"
                      style={{
                        clipPath: `inset(0 ${100 - lunarPhase.illumination}% 0 0)`
                      }}
                    />
                  </svg>
                </div>
                <div className="phase-name">{lunarPhase.phaseName}</div>
              </div>

              <div className="data-row">
                <span className="label">Age:</span>
                <span className="value">{lunarPhase.age.toFixed(1)} days</span>
              </div>

              <div className="data-row">
                <span className="label">Illumination:</span>
                <span className="value">{lunarPhase.illumination.toFixed(1)}%</span>
              </div>

              <div className="data-row">
                <span className="label">Phase:</span>
                <span className="value">{(lunarPhase.phase * 100).toFixed(1)}%</span>
              </div>

              {/* Lunar cycle progress */}
              <div className="progress-container">
                <div className="progress-label">Lunar Cycle</div>
                <div className="progress-bar">
                  <motion.div
                    className="progress-fill lunar"
                    initial={{ width: 0 }}
                    animate={{ width: `${lunarPhase.phase * 100}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
                <div className="progress-percentage">
                  {(lunarPhase.phase * 100).toFixed(1)}%
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Eclipse Calendar */}
        <motion.div
          className="calendar-card glass-card eclipse"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="card-header">
            <Eclipse className="icon" />
            <h3>Eclipse Prediction</h3>
          </div>

          {nextEclipse && (
            <div className="card-content">
              <div className="eclipse-display">
                <div className="eclipse-type">
                  {nextEclipse.type === 'solar' ? 'Solar Eclipse' : 'Lunar Eclipse'}
                </div>
                <div className="eclipse-icon">
                  {nextEclipse.type === 'solar' ? '☀️' : '🌙'}
                </div>
              </div>

              <div className="data-row">
                <span className="label">Expected Date:</span>
                <span className="value">{nextEclipse.date.toLocaleDateString()}</span>
              </div>

              <div className="data-row">
                <span className="label">Days Until:</span>
                <span className="value highlight">{Math.floor(nextEclipse.daysUntil)} days</span>
              </div>

              <div className="data-row">
                <span className="label">Saros Cycle:</span>
                <span className="value">223 synodic months</span>
              </div>

              <div className="eclipse-info">
                <p>
                  The Antikythera mechanism used the Saros cycle to predict eclipses.
                  This 18-year cycle was known to ancient Babylonian astronomers.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      <style>{`
        .calendar-displays {
          padding: 2rem 0;
        }

        .section-title {
          font-size: 2rem;
          margin-bottom: 2rem;
          text-align: center;
        }

        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        .calendar-card {
          padding: 1.5rem;
          transition: transform 0.3s ease;
        }

        .calendar-card:hover {
          transform: translateY(-5px);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .card-header .icon {
          width: 28px;
          height: 28px;
          color: #3b82f6;
        }

        .card-header h3 {
          margin: 0;
          font-size: 1.3rem;
          color: white;
        }

        .card-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .data-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .data-row .label {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
        }

        .data-row .value {
          color: white;
          font-weight: 500;
          font-size: 1rem;
        }

        .data-row .value.zodiac {
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 600;
        }

        .data-row .value.highlight {
          color: #3b82f6;
          font-weight: 600;
          font-size: 1.1rem;
        }

        .progress-container {
          margin-top: 1rem;
        }

        .progress-label {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
          margin-bottom: 0.5rem;
        }

        .progress-bar {
          height: 8px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
          overflow: hidden;
          position: relative;
        }

        .progress-fill {
          height: 100%;
          border-radius: 4px;
          position: relative;
        }

        .progress-fill.solar {
          background: linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%);
          box-shadow: 0 0 10px rgba(251, 191, 36, 0.5);
        }

        .progress-fill.lunar {
          background: linear-gradient(90deg, #8b5cf6 0%, #6366f1 100%);
          box-shadow: 0 0 10px rgba(139, 92, 246, 0.5);
        }

        .progress-percentage {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.8rem;
          margin-top: 0.25rem;
          text-align: right;
        }

        .moon-phase-display {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 1rem;
        }

        .moon-icon {
          margin-bottom: 0.5rem;
        }

        .phase-name {
          color: white;
          font-size: 1.2rem;
          font-weight: 600;
          text-align: center;
        }

        .eclipse-display {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .eclipse-type {
          color: white;
          font-size: 1.3rem;
          font-weight: 600;
        }

        .eclipse-icon {
          font-size: 3rem;
        }

        .eclipse-info {
          margin-top: 1rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-md);
          border-left: 3px solid #ef4444;
        }

        .eclipse-info p {
          margin: 0;
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.9rem;
          line-height: 1.5;
        }

        @media (max-width: 768px) {
          .calendar-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
