import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { calculateSolarPosition, getBabylonianZodiac } from '../utils/astronomy';

const ZODIAC_INFO = [
  { greek: 'Aries', babylonian: 'MUL.MUL (Pleiades)', symbol: '♈', dates: 'Mar 21 - Apr 19' },
  { greek: 'Taurus', babylonian: 'GU4.AN.NA (Bull of Heaven)', symbol: '♉', dates: 'Apr 20 - May 20' },
  { greek: 'Gemini', babylonian: 'MAŠ.TAB.BA (Twins)', symbol: '♊', dates: 'May 21 - Jun 20' },
  { greek: 'Cancer', babylonian: 'AL.LUL (Crayfish)', symbol: '♋', dates: 'Jun 21 - Jul 22' },
  { greek: 'Leo', babylonian: 'UR.GU.LA (Lion)', symbol: '♌', dates: 'Jul 23 - Aug 22' },
  { greek: 'Virgo', babylonian: 'AB.SIN (Furrow)', symbol: '♍', dates: 'Aug 23 - Sep 22' },
  { greek: 'Libra', babylonian: 'ZI.BA.AN.NA (Scales)', symbol: '♎', dates: 'Sep 23 - Oct 22' },
  { greek: 'Scorpio', babylonian: 'GIR.TAB (Scorpion)', symbol: '♏', dates: 'Oct 23 - Nov 21' },
  { greek: 'Sagittarius', babylonian: 'PA.BIL.SAG (Archer)', symbol: '♐', dates: 'Nov 22 - Dec 21' },
  { greek: 'Capricorn', babylonian: 'SUHUR.MAŠ (Goat-Fish)', symbol: '♑', dates: 'Dec 22 - Jan 19' },
  { greek: 'Aquarius', babylonian: 'GU.LA (Great One)', symbol: '♒', dates: 'Jan 20 - Feb 18' },
  { greek: 'Pisces', babylonian: 'SIM.MAH (Fishes)', symbol: '♓', dates: 'Feb 19 - Mar 20' }
];

export function BabylonianZodiac() {
  const [solarPosition, setSolarPosition] = useState(calculateSolarPosition(new Date()));
  const [selectedZodiac, setSelectedZodiac] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setSolarPosition(calculateSolarPosition(now));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const currentZodiacIndex = ZODIAC_INFO.findIndex(z => z.greek === solarPosition.zodiacSign);
  const babylonianName = getBabylonianZodiac(solarPosition.zodiacSign);

  return (
    <div className="babylonian-zodiac">
      <h2 className="section-title text-gradient">Babylonian Zodiac Display</h2>

      <div className="zodiac-content">
        {/* Current Position Display */}
        <motion.div
          className="current-position glass-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="position-header">
            <Star className="star-icon" />
            <h3>Current Celestial Position</h3>
          </div>

          <div className="position-display">
            <div className="zodiac-symbol">{ZODIAC_INFO[currentZodiacIndex]?.symbol}</div>
            <div className="zodiac-names">
              <div className="greek-name">{solarPosition.zodiacSign}</div>
              <div className="babylonian-name">{babylonianName}</div>
            </div>
          </div>

          <div className="position-details">
            <div className="detail-row">
              <span className="label">Position in Sign:</span>
              <span className="value">{solarPosition.zodiacDegree.toFixed(2)}°</span>
            </div>
            <div className="detail-row">
              <span className="label">Ecliptic Longitude:</span>
              <span className="value">{solarPosition.longitude.toFixed(2)}°</span>
            </div>
            <div className="detail-row">
              <span className="label">Day of Year:</span>
              <span className="value">{solarPosition.dayOfYear}</span>
            </div>
          </div>
        </motion.div>

        {/* Zodiac Wheel */}
        <div className="zodiac-wheel-container">
          <motion.div
            className="zodiac-wheel"
            initial={{ opacity: 0, rotate: -180 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            {ZODIAC_INFO.map((zodiac, index) => {
              const angle = (index * 30) - 90; // Start from top
              const isActive = index === currentZodiacIndex;
              const rotation = angle + 15; // Center of sign

              return (
                <motion.div
                  key={zodiac.greek}
                  className={`zodiac-segment ${isActive ? 'active' : ''}`}
                  style={{
                    transform: `rotate(${rotation}deg) translateY(-150px)`
                  }}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setSelectedZodiac(index)}
                >
                  <div className="segment-content" style={{ transform: `rotate(-${rotation}deg)` }}>
                    <div className="symbol">{zodiac.symbol}</div>
                    <div className="name">{zodiac.greek}</div>
                  </div>
                </motion.div>
              );
            })}

            {/* Center indicator */}
            <div className="wheel-center">
              <div className="center-dot"></div>
              <motion.div
                className="pointer"
                animate={{ rotate: currentZodiacIndex * 30 }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </motion.div>
        </div>

        {/* Zodiac Details */}
        {selectedZodiac !== null && (
          <motion.div
            className="zodiac-details glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h4>{ZODIAC_INFO[selectedZodiac].greek}</h4>
            <div className="details-grid">
              <div className="detail-item">
                <span className="label">Greek Name:</span>
                <span className="value">{ZODIAC_INFO[selectedZodiac].greek}</span>
              </div>
              <div className="detail-item">
                <span className="label">Babylonian Name:</span>
                <span className="value">{ZODIAC_INFO[selectedZodiac].babylonian}</span>
              </div>
              <div className="detail-item">
                <span className="label">Symbol:</span>
                <span className="value symbol-large">{ZODIAC_INFO[selectedZodiac].symbol}</span>
              </div>
              <div className="detail-item">
                <span className="label">Dates:</span>
                <span className="value">{ZODIAC_INFO[selectedZodiac].dates}</span>
              </div>
            </div>
            <button className="btn-glass" onClick={() => setSelectedZodiac(null)}>
              Close
            </button>
          </motion.div>
        )}
      </div>

      <style>{`
        .babylonian-zodiac {
          padding: 3rem 0;
        }

        .zodiac-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 500px 1fr;
          gap: 2rem;
          align-items: start;
        }

        .current-position {
          padding: 2rem;
        }

        .position-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .star-icon {
          width: 24px;
          height: 24px;
          color: #fbbf24;
        }

        .position-header h3 {
          margin: 0;
          font-size: 1.2rem;
          color: white;
        }

        .position-display {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-md);
        }

        .zodiac-symbol {
          font-size: 4rem;
          line-height: 1;
        }

        .zodiac-names {
          flex: 1;
        }

        .greek-name {
          font-size: 1.5rem;
          font-weight: 600;
          color: white;
          margin-bottom: 0.5rem;
        }

        .babylonian-name {
          font-size: 1rem;
          color: #3b82f6;
          font-style: italic;
        }

        .position-details {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .detail-row .label {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
        }

        .detail-row .value {
          color: white;
          font-weight: 500;
        }

        .zodiac-wheel-container {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 2rem;
        }

        .zodiac-wheel {
          position: relative;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%);
          border: 2px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 0 40px rgba(59, 130, 246, 0.2);
        }

        .zodiac-segment {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 80px;
          height: 80px;
          margin: -40px 0 0 -40px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .zodiac-segment.active .segment-content {
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.6);
          transform: scale(1.2);
        }

        .segment-content {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .zodiac-segment:hover .segment-content {
          background: rgba(59, 130, 246, 0.3);
          box-shadow: 0 0 15px rgba(59, 130, 246, 0.4);
        }

        .segment-content .symbol {
          font-size: 2rem;
          line-height: 1;
          margin-bottom: 0.25rem;
        }

        .segment-content .name {
          font-size: 0.7rem;
          color: rgba(255, 255, 255, 0.8);
          text-align: center;
        }

        .wheel-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .center-dot {
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          border-radius: 50%;
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
        }

        .pointer {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 4px;
          height: 150px;
          background: linear-gradient(to bottom, #3b82f6 0%, transparent 100%);
          transform-origin: top center;
          margin: -150px 0 0 -2px;
        }

        .zodiac-details {
          padding: 2rem;
        }

        .zodiac-details h4 {
          margin: 0 0 1.5rem 0;
          font-size: 1.5rem;
          color: white;
          text-align: center;
        }

        .details-grid {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .detail-item {
          display: flex;
          justify-content: space-between;
          padding: 0.75rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-sm);
        }

        .detail-item .label {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
        }

        .detail-item .value {
          color: white;
          font-weight: 500;
        }

        .detail-item .value.symbol-large {
          font-size: 1.5rem;
        }

        @media (max-width: 1024px) {
          .zodiac-content {
            grid-template-columns: 1fr;
          }

          .zodiac-wheel-container {
            order: -1;
          }
        }

        @media (max-width: 768px) {
          .zodiac-wheel {
            width: 300px;
            height: 300px;
          }

          .zodiac-segment {
            width: 60px;
            height: 60px;
            margin: -30px 0 0 -30px;
          }

          .segment-content .symbol {
            font-size: 1.5rem;
          }

          .segment-content .name {
            font-size: 0.6rem;
          }
        }
      `}</style>
    </div>
  );
}
