import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, Clock } from 'lucide-react';
import { calculateOlympicsCountdown } from '../utils/astronomy';

export function OlympicsCountdown() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [olympicsData, setOlympicsData] = useState(calculateOlympicsCountdown(new Date()));

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentDate(now);
      setOlympicsData(calculateOlympicsCountdown(now));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const years = Math.floor(olympicsData.daysUntilOlympics / 365);
  const remainingDays = olympicsData.daysUntilOlympics % 365;
  const months = Math.floor(remainingDays / 30);
  const days = remainingDays % 30;

  return (
    <div className="olympics-countdown">
      <h2 className="section-title text-gradient">Olympic Games Calculator</h2>

      <div className="olympics-content">
        {/* Main Countdown */}
        <motion.div
          className="countdown-main glass-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="header">
            <Trophy className="trophy-icon" />
            <h3>Time Until Next Olympiad</h3>
          </div>

          <div className="countdown-display">
            <div className="time-unit">
              <div className="time-value">{years}</div>
              <div className="time-label">Years</div>
            </div>
            <div className="time-separator">:</div>
            <div className="time-unit">
              <div className="time-value">{months}</div>
              <div className="time-label">Months</div>
            </div>
            <div className="time-separator">:</div>
            <div className="time-unit">
              <div className="time-value">{days}</div>
              <div className="time-label">Days</div>
            </div>
          </div>

          <div className="total-days">
            <span className="label">Total:</span>
            <span className="value">{olympicsData.daysUntilOlympics.toLocaleString()} days</span>
          </div>

          {/* Progress Bar */}
          <div className="progress-container">
            <div className="progress-label">Current Olympiad Progress</div>
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{
                  width: `${((4 - (olympicsData.daysUntilOlympics / 365)) / 4) * 100}%`
                }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
            <div className="progress-info">
              <span>Year {olympicsData.yearInOlympiad} of 4</span>
              <span>{(((4 - (olympicsData.daysUntilOlympics / 365)) / 4) * 100).toFixed(1)}%</span>
            </div>
          </div>
        </motion.div>

        {/* Historical Context */}
        <motion.div
          className="olympics-info glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="header">
            <Calendar className="icon" />
            <h3>Olympiad Information</h3>
          </div>

          <div className="info-grid">
            <div className="info-item">
              <div className="info-label">Current Olympiad</div>
              <div className="info-value">{olympicsData.currentOlympiad}</div>
            </div>

            <div className="info-item">
              <div className="info-label">Year in Olympiad</div>
              <div className="info-value">{olympicsData.yearInOlympiad} / 4</div>
            </div>

            <div className="info-item">
              <div className="info-label">Olympiad Length</div>
              <div className="info-value">1,461 days</div>
            </div>

            <div className="info-item">
              <div className="info-label">First Olympiad</div>
              <div className="info-value">776 BC</div>
            </div>
          </div>

          <div className="historical-note">
            <h4>Historical Context</h4>
            <p>
              The ancient Greeks used Olympiads as a unit of time measurement. Each Olympiad
              represented a four-year period between Olympic Games. The Antikythera mechanism
              included this calculation, showing the sophistication of ancient Greek timekeeping.
            </p>
          </div>
        </motion.div>

        {/* Olympiad Timeline */}
        <motion.div
          className="olympiad-timeline glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="header">
            <Clock className="icon" />
            <h3>4-Year Cycle Timeline</h3>
          </div>

          <div className="timeline">
            {[1, 2, 3, 4].map((year) => (
              <div
                key={year}
                className={`timeline-item ${year === olympicsData.yearInOlympiad ? 'active' : ''} ${year < olympicsData.yearInOlympiad ? 'completed' : ''}`}
              >
                <div className="timeline-marker">
                  {year < olympicsData.yearInOlympiad ? '✓' : year}
                </div>
                <div className="timeline-content">
                  <div className="timeline-year">Year {year}</div>
                  {year === 4 && (
                    <div className="timeline-event">Olympic Games</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="next-games">
            <div className="games-label">Next Olympic Games</div>
            <div className="games-date">
              {new Date(currentDate.getTime() + olympicsData.daysUntilOlympics * 24 * 60 * 60 * 1000).toLocaleDateString()}
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .olympics-countdown {
          padding: 3rem 0;
        }

        .olympics-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          gap: 2rem;
        }

        .countdown-main {
          padding: 2.5rem;
          background: linear-gradient(135deg, rgba(251, 191, 36, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%);
        }

        .header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 2rem;
        }

        .trophy-icon {
          width: 32px;
          height: 32px;
          color: #fbbf24;
        }

        .icon {
          width: 24px;
          height: 24px;
          color: #3b82f6;
        }

        .header h3 {
          margin: 0;
          font-size: 1.5rem;
          color: white;
        }

        .countdown-display {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
          padding: 2rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-lg);
        }

        .time-unit {
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 120px;
        }

        .time-value {
          font-size: 4rem;
          font-weight: 700;
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          line-height: 1;
          margin-bottom: 0.5rem;
        }

        .time-label {
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.6);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .time-separator {
          font-size: 3rem;
          color: rgba(255, 255, 255, 0.3);
          font-weight: 300;
        }

        .total-days {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 2rem;
          font-size: 1.2rem;
        }

        .total-days .label {
          color: rgba(255, 255, 255, 0.6);
        }

        .total-days .value {
          color: #fbbf24;
          font-weight: 600;
        }

        .progress-container {
          margin-top: 2rem;
        }

        .progress-label {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .progress-bar {
          height: 12px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 6px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%);
          box-shadow: 0 0 10px rgba(251, 191, 36, 0.5);
          border-radius: 6px;
        }

        .progress-info {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.6);
        }

        .olympics-info {
          padding: 2rem;
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .info-item {
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-md);
          text-align: center;
        }

        .info-label {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .info-value {
          color: white;
          font-size: 1.8rem;
          font-weight: 600;
        }

        .historical-note {
          padding: 1.5rem;
          background: rgba(251, 191, 36, 0.1);
          border-radius: var(--radius-md);
          border-left: 3px solid #fbbf24;
        }

        .historical-note h4 {
          margin: 0 0 1rem 0;
          color: #fbbf24;
          font-size: 1.1rem;
        }

        .historical-note p {
          margin: 0;
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.6;
          font-size: 0.95rem;
        }

        .olympiad-timeline {
          padding: 2rem;
        }

        .timeline {
          display: flex;
          justify-content: space-between;
          margin: 2rem 0;
          position: relative;
        }

        .timeline::before {
          content: '';
          position: absolute;
          top: 20px;
          left: 10%;
          right: 10%;
          height: 2px;
          background: rgba(255, 255, 255, 0.2);
        }

        .timeline-item {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
        }

        .timeline-marker {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(255, 255, 255, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255, 255, 255, 0.6);
          font-weight: 600;
          margin-bottom: 1rem;
          transition: all 0.3s ease;
          position: relative;
          z-index: 1;
        }

        .timeline-item.completed .timeline-marker {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          border-color: #10b981;
          color: white;
        }

        .timeline-item.active .timeline-marker {
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
          border-color: #fbbf24;
          color: white;
          box-shadow: 0 0 20px rgba(251, 191, 36, 0.6);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }

        .timeline-content {
          text-align: center;
        }

        .timeline-year {
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.9rem;
          margin-bottom: 0.25rem;
        }

        .timeline-event {
          color: #fbbf24;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .next-games {
          margin-top: 2rem;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-md);
          text-align: center;
        }

        .games-label {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .games-date {
          color: #fbbf24;
          font-size: 1.5rem;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .countdown-display {
            flex-direction: column;
            gap: 1rem;
          }

          .time-separator {
            display: none;
          }

          .time-value {
            font-size: 3rem;
          }

          .info-grid {
            grid-template-columns: 1fr;
          }

          .timeline {
            flex-direction: column;
            gap: 2rem;
          }

          .timeline::before {
            top: 0;
            bottom: 0;
            left: 20px;
            right: auto;
            width: 2px;
            height: 100%;
          }

          .timeline-item {
            flex-direction: row;
            justify-content: flex-start;
            text-align: left;
          }

          .timeline-marker {
            margin-right: 1rem;
            margin-bottom: 0;
          }
        }
      `}</style>
    </div>
  );
}
