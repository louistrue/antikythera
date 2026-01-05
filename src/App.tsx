import { motion } from 'framer-motion';
import { Cog, Star, Globe, Trophy, Github, Sun } from 'lucide-react';
import { MechanismVisualization } from './components/MechanismVisualization';

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center glass px-8 py-4 rounded-full">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 font-bold text-xl"
          >
            <div className="p-2 bg-accent-gradient rounded-lg">
              <Cog className="w-5 h-5 text-white" />
            </div>
            <span>Antikythera</span>
          </motion.div>

          <div className="flex items-center gap-6">
            <a href="#mechanism" className="text-secondary hover:text-white transition-colors">Mechanism</a>
            <a href="#info" className="text-secondary hover:text-white transition-colors">Capabilities</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-white transition-colors">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-32 px-6">
        {/* Compact Hero Section */}
        <section className="max-w-7xl mx-auto text-center py-16 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass border-glass-bright text-accent-primary text-sm font-semibold mb-4">
              Ancient Greek Technology - 100 BC
            </span>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              <span className="text-gradient text-glow">Antikythera Mechanism</span>
            </h1>
            <p className="text-lg text-secondary max-w-2xl mx-auto mb-8">
              The world's oldest known analog computer. Track celestial movements,
              predict eclipses, and calculate astronomical events with bronze gears.
            </p>
          </motion.div>
        </section>

        {/* Mechanism Visualization */}
        <section id="mechanism" className="max-w-7xl mx-auto pb-24">
          <MechanismVisualization />
        </section>

        {/* Compact Information Grid */}
        <section id="info" className="max-w-7xl mx-auto pb-24">
          <h2 className="text-3xl font-bold text-center mb-8">
            <span className="text-gradient">Capabilities</span>
          </h2>

          <div className="capabilities-grid">
            {/* Astronomical Calendars */}
            <motion.div
              className="capability-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="capability-header">
                <Sun className="capability-icon" style={{ color: '#fbbf24' }} />
                <h3>Astronomical Calendars</h3>
              </div>
              <ul className="capability-list">
                <li><strong>Solar Calendar:</strong> Tracks 365-day year and zodiac positions</li>
                <li><strong>Lunar Calendar:</strong> 29.5-day synodic month, moon phases</li>
                <li><strong>Eclipse Prediction:</strong> Saros cycle (223 months ≈ 18 years)</li>
                <li><strong>Metonic Cycle:</strong> 19-year calendar synchronization</li>
              </ul>
            </motion.div>

            {/* Babylonian Zodiac */}
            <motion.div
              className="capability-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="capability-header">
                <Star className="capability-icon" style={{ color: '#8b5cf6' }} />
                <h3>Babylonian Zodiac</h3>
              </div>
              <div className="zodiac-compact">
                {['♈ Aries (MUL.MUL)', '♉ Taurus (GU4.AN.NA)', '♊ Gemini (MAŠ.TAB.BA)',
                  '♋ Cancer (AL.LUL)', '♌ Leo (UR.GU.LA)', '♍ Virgo (AB.SIN)',
                  '♎ Libra (ZI.BA.AN.NA)', '♏ Scorpio (GIR.TAB)', '♐ Sagittarius (PA.BIL.SAG)',
                  '♑ Capricorn (SUHUR.MAŠ)', '♒ Aquarius (GU.LA)', '♓ Pisces (SIM.MAH)'].map((sign, i) => (
                  <div key={i} className="zodiac-item">{sign}</div>
                ))}
              </div>
            </motion.div>

            {/* Olympic Games */}
            <motion.div
              className="capability-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="capability-header">
                <Trophy className="capability-icon" style={{ color: '#f59e0b' }} />
                <h3>Olympic Games Calculator</h3>
              </div>
              <ul className="capability-list">
                <li><strong>4-Year Olympiad Cycle</strong></li>
                <li>Countdown to next Olympic Games</li>
                <li>Year within current Olympiad (1-4)</li>
                <li>First Olympiad: 776 BC</li>
                <li>1 Olympiad = 1,461 days (with leap year)</li>
              </ul>
            </motion.div>

            {/* Planetary Tracking */}
            <motion.div
              className="capability-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="capability-header">
                <Globe className="capability-icon" style={{ color: '#3b82f6' }} />
                <h3>Planetary Positions</h3>
              </div>
              <div className="planets-list">
                <div className="planet-item">
                  <span className="planet-dot" style={{ background: '#94a3b8' }}></span>
                  <strong>Mercury:</strong> 88-day orbit
                </div>
                <div className="planet-item">
                  <span className="planet-dot" style={{ background: '#fcd34d' }}></span>
                  <strong>Venus:</strong> 225-day orbit
                </div>
                <div className="planet-item">
                  <span className="planet-dot" style={{ background: '#f87171' }}></span>
                  <strong>Mars:</strong> 687-day orbit
                </div>
                <div className="planet-item">
                  <span className="planet-dot" style={{ background: '#fb923c' }}></span>
                  <strong>Jupiter:</strong> 12-year orbit
                </div>
                <div className="planet-item">
                  <span className="planet-dot" style={{ background: '#eab308' }}></span>
                  <strong>Saturn:</strong> 29-year orbit
                </div>
              </div>
            </motion.div>
          </div>

          <style>{`
            .capabilities-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
              gap: 2rem;
            }

            .capability-card {
              padding: 2rem;
            }

            .capability-header {
              display: flex;
              align-items: center;
              gap: 1rem;
              margin-bottom: 1.5rem;
              padding-bottom: 1rem;
              border-bottom: 2px solid rgba(255, 255, 255, 0.1);
            }

            .capability-icon {
              width: 32px;
              height: 32px;
            }

            .capability-header h3 {
              margin: 0;
              font-size: 1.4rem;
              color: white;
            }

            .capability-list {
              list-style: none;
              padding: 0;
              margin: 0;
              display: flex;
              flex-direction: column;
              gap: 0.75rem;
            }

            .capability-list li {
              color: rgba(255, 255, 255, 0.8);
              font-size: 0.95rem;
              line-height: 1.6;
              padding-left: 1.5rem;
              position: relative;
            }

            .capability-list li::before {
              content: '▸';
              position: absolute;
              left: 0;
              color: #3b82f6;
              font-weight: bold;
            }

            .capability-list li strong {
              color: white;
            }

            .zodiac-compact {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 0.5rem;
            }

            .zodiac-item {
              padding: 0.5rem;
              background: rgba(255, 255, 255, 0.05);
              border-radius: var(--radius-sm);
              font-size: 0.85rem;
              color: rgba(255, 255, 255, 0.9);
              border-left: 2px solid #8b5cf6;
            }

            .planets-list {
              display: flex;
              flex-direction: column;
              gap: 1rem;
            }

            .planet-item {
              display: flex;
              align-items: center;
              gap: 0.75rem;
              color: rgba(255, 255, 255, 0.8);
              font-size: 0.95rem;
            }

            .planet-dot {
              width: 12px;
              height: 12px;
              border-radius: 50%;
              box-shadow: 0 0 8px currentColor;
            }

            .planet-item strong {
              color: white;
            }

            @media (max-width: 768px) {
              .capabilities-grid {
                grid-template-columns: 1fr;
              }

              .zodiac-compact {
                grid-template-columns: 1fr;
              }
            }
          `}</style>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-glass py-8 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted text-sm">
            Interactive demonstration of ancient Greek astronomical computing - 100 BC
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
