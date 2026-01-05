import { useRef, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import {
  calculateSolarPosition,
  calculateLunarPhase,
  calculatePlanetaryPositions,
  calculateOlympicsCountdown
} from '../utils/astronomy';

// Enhanced gear component with better detail
function SimpleGear({ position, radius, teeth, rotation, color }: any) {
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.rotation.z = rotation;
    }
  }, [rotation]);

  return (
    <group position={position}>
      <group ref={groupRef}>
        {/* Main gear disc with better geometry */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[radius, radius, 0.25, teeth * 2]} />
          <meshStandardMaterial
            color={color}
            metalness={0.85}
            roughness={0.25}
            envMapIntensity={1.0}
          />
        </mesh>
        {/* Inner rim detail */}
        <mesh castShadow>
          <cylinderGeometry args={[radius * 0.7, radius * 0.7, 0.3, 32]} />
          <meshStandardMaterial
            color={color}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        {/* Spoke details */}
        {[...Array(6)].map((_, i) => {
          const angle = (i * Math.PI * 2) / 6;
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * radius * 0.4,
                Math.sin(angle) * radius * 0.4,
                0
              ]}
              rotation={[0, 0, angle]}
              castShadow
            >
              <boxGeometry args={[0.08, radius * 0.6, 0.2]} />
              <meshStandardMaterial color={color} metalness={0.8} roughness={0.3} />
            </mesh>
          );
        })}
        {/* Center hub */}
        <mesh castShadow>
          <cylinderGeometry args={[0.2, 0.2, 0.35, 16]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.95} roughness={0.1} />
        </mesh>
      </group>
      {/* Axle (doesn't rotate) */}
      <mesh>
        <cylinderGeometry args={[0.08, 0.08, 0.6, 12]} />
        <meshStandardMaterial color="#2d3748" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

// Authentic Antikythera mechanism scene
function AntikytheraScene({ dateOffset }: { dateOffset: number }) {
  const rotation = dateOffset * 0.1;

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 3, 8]} fov={50} />
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={5}
        maxDistance={15}
        autoRotate={false}
      />

      {/* Enhanced lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight position={[-5, 3, -5]} intensity={0.5} />
      <pointLight position={[0, 5, 0]} intensity={0.6} color="#fbbf24" />
      <pointLight position={[0, -2, 3]} intensity={0.3} color="#3b82f6" />

      {/* Base plate - ancient bronze with better detail */}
      <mesh position={[0, 0, -0.5]} receiveShadow>
        <boxGeometry args={[8, 6, 0.4]} />
        <meshStandardMaterial
          color="#8b6914"
          metalness={0.5}
          roughness={0.6}
          envMapIntensity={0.8}
        />
      </mesh>
      {/* Base frame border */}
      <mesh position={[0, 0, -0.3]}>
        <boxGeometry args={[8.2, 6.2, 0.1]} />
        <meshStandardMaterial color="#654321" metalness={0.3} roughness={0.7} />
      </mesh>

      {/* Main drive gear (center) */}
      <SimpleGear position={[0, 0, 0]} radius={0.8} teeth={32} rotation={rotation} color="#cd7f32" />

      {/* Solar calendar gear - meshes with drive gear on right */}
      <SimpleGear position={[2.1, 0, 0]} radius={0.9} teeth={48} rotation={-rotation * 1.1} color="#fbbf24" />

      {/* Lunar calendar gear - meshes with drive gear on left */}
      <SimpleGear position={[-2.0, 0, 0]} radius={0.85} teeth={40} rotation={rotation * 1.05} color="#8b5cf6" />

      {/* Olympic games gear - meshes with drive gear on bottom */}
      <SimpleGear position={[0, -1.85, 0]} radius={0.75} teeth={36} rotation={-rotation * 0.95} color="#f59e0b" />

      {/* Eclipse predictor - meshes with drive gear on top */}
      <SimpleGear position={[0, 1.9, 0]} radius={0.8} teeth={40} rotation={rotation * 1.0} color="#ef4444" />

      {/* Planetary gears (smaller, on front layer z=0.5) */}
      {/* Mercury - meshes with solar gear */}
      <SimpleGear position={[3.3, 0.8, 0.5]} radius={0.5} teeth={24} rotation={-rotation * 1.5} color="#94a3b8" />

      {/* Venus - meshes with eclipse gear */}
      <SimpleGear position={[-1.0, 2.9, 0.5]} radius={0.55} teeth={28} rotation={rotation * 1.3} color="#fcd34d" />

      {/* Mars - meshes with olympic gear */}
      <SimpleGear position={[1.1, -2.8, 0.5]} radius={0.5} teeth={26} rotation={-rotation * 1.2} color="#f87171" />

      {/* Support frame */}
      <mesh position={[0, 0, -0.3]}>
        <torusGeometry args={[3, 0.1, 16, 100]} />
        <meshStandardMaterial color="#4a5568" metalness={0.7} roughness={0.4} />
      </mesh>
    </>
  );
}

export function MechanismVisualization() {
  const [dateOffset, setDateOffset] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    if (!isAnimating) return;
    const interval = setInterval(() => {
      setDateOffset(prev => prev + 0.01); // Much slower: 0.01 instead of 0.1
      // Update date based on rotation (1 full rotation = 1 year)
      const days = (dateOffset / (Math.PI * 2)) * 365;
      const newDate = new Date();
      newDate.setDate(newDate.getDate() + days);
      setCurrentDate(newDate);
    }, 50);
    return () => clearInterval(interval);
  }, [isAnimating, dateOffset]);

  const solarPos = calculateSolarPosition(currentDate);
  const lunarPhase = calculateLunarPhase(currentDate);
  const planets = calculatePlanetaryPositions(currentDate);
  const olympics = calculateOlympicsCountdown(currentDate);

  return (
    <div className="mechanism-full">
      <div className="mechanism-3d">
        <Canvas shadows>
          <AntikytheraScene dateOffset={dateOffset} />
        </Canvas>
      </div>

      <div className="dials-panel">
        <h3>Mechanism Dials</h3>

        {/* Solar Dial */}
        <motion.div className="dial-container" whileHover={{ scale: 1.02 }}>
          <div className="dial solar-dial">
            <div className="dial-center">☀</div>
            <motion.div
              className="dial-pointer"
              style={{ rotate: (solarPos.longitude / 360) * 360 }}
            />
            {[...Array(12)].map((_, i) => {
              const angle = i * 30;
              return (
                <div
                  key={i}
                  className="dial-mark"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-80px) rotate(-${angle}deg)`,
                  }}
                >
                  {['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'][i]}
                </div>
              );
            })}
          </div>
          <div className="dial-label">
            <strong>Solar Position</strong>
            <span>{solarPos.zodiacSign} - {solarPos.zodiacDegree.toFixed(1)}°</span>
          </div>
        </motion.div>

        {/* Lunar Dial */}
        <motion.div className="dial-container" whileHover={{ scale: 1.02 }}>
          <div className="dial lunar-dial">
            <div className="dial-center">🌙</div>
            <motion.div
              className="dial-pointer lunar"
              style={{ rotate: lunarPhase.phase * 360 }}
            />
            <div className="moon-phase-visual">
              <div
                className="moon-illumination"
                style={{ width: `${lunarPhase.illumination}%` }}
              />
            </div>
          </div>
          <div className="dial-label">
            <strong>Lunar Phase</strong>
            <span>{lunarPhase.phaseName} - {lunarPhase.illumination.toFixed(0)}%</span>
          </div>
        </motion.div>

        {/* Olympics Dial */}
        <motion.div className="dial-container" whileHover={{ scale: 1.02 }}>
          <div className="dial olympic-dial">
            <div className="dial-center">🏛️</div>
            <motion.div
              className="dial-pointer olympic"
              style={{ rotate: ((olympics.yearInOlympiad - 1) / 4) * 360 }}
            />
            {[1, 2, 3, 4].map((year) => {
              const angle = (year - 1) * 90;
              return (
                <div
                  key={year}
                  className="olympic-mark"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-70px) rotate(-${angle}deg)`,
                  }}
                >
                  {year === 4 ? '🏆' : year}
                </div>
              );
            })}
          </div>
          <div className="dial-label">
            <strong>Olympiad</strong>
            <span>Year {olympics.yearInOlympiad} of 4</span>
            <span className="small">{olympics.daysUntilOlympics} days until games</span>
          </div>
        </motion.div>

        {/* Planetary Positions */}
        <div className="planets-mini">
          <strong>Planetary Positions</strong>
          {planets.slice(0, 3).map((planet) => (
            <div key={planet.name} className="planet-row">
              <span className="planet-name">{planet.name}</span>
              <div className="planet-dial-mini">
                <div
                  className="planet-pointer-mini"
                  style={{
                    transform: `rotate(${planet.longitude}deg)`,
                    backgroundColor:
                      planet.name === 'Mercury' ? '#94a3b8' :
                      planet.name === 'Venus' ? '#fcd34d' : '#f87171'
                  }}
                />
              </div>
              <span className="planet-sign">{planet.zodiacSign}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="controls-panel">
        <button
          className={`btn-control ${isAnimating ? 'active' : ''}`}
          onClick={() => setIsAnimating(!isAnimating)}
        >
          {isAnimating ? '⏸ Pause' : '▶ Animate'}
        </button>
        <button className="btn-control" onClick={() => setDateOffset(0)}>
          🔄 Reset
        </button>
        <div className="date-display">
          {currentDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </div>
      </div>

      <style>{`
        .mechanism-full {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 2rem;
          height: 600px;
          background: linear-gradient(135deg, rgba(15, 15, 18, 0.9) 0%, rgba(5, 5, 5, 0.95) 100%);
          border-radius: var(--radius-lg);
          padding: 2rem;
          position: relative;
        }

        .mechanism-3d {
          border-radius: var(--radius-md);
          overflow: hidden;
          background: rgba(0, 0, 0, 0.3);
        }

        .dials-panel {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          overflow-y: auto;
          padding-right: 1rem;
        }

        .dials-panel h3 {
          margin: 0;
          color: white;
          font-size: 1.5rem;
          text-align: center;
        }

        .dial-container {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-md);
          padding: 1rem;
        }

        .dial {
          width: 180px;
          height: 180px;
          border-radius: 50%;
          position: relative;
          margin: 0 auto 1rem;
          background: radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%);
          border: 3px solid rgba(255, 255, 255, 0.2);
        }

        .dial-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 2rem;
          z-index: 10;
        }

        .dial-pointer {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 4px;
          height: 70px;
          background: linear-gradient(to top, #3b82f6, transparent);
          transform-origin: bottom center;
          margin-left: -2px;
          margin-top: -70px;
          border-radius: 2px;
          box-shadow: 0 0 10px #3b82f6;
        }

        .dial-pointer.lunar {
          background: linear-gradient(to top, #8b5cf6, transparent);
          box-shadow: 0 0 10px #8b5cf6;
        }

        .dial-pointer.olympic {
          background: linear-gradient(to top, #f59e0b, transparent);
          box-shadow: 0 0 10px #f59e0b;
        }

        .dial-mark {
          font-size: 1.2rem;
        }

        .olympic-mark {
          font-size: 1.2rem;
          color: white;
        }

        .moon-phase-visual {
          position: absolute;
          bottom: 10px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 8px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 4px;
          overflow: hidden;
        }

        .moon-illumination {
          height: 100%;
          background: #8b5cf6;
          border-radius: 4px;
          transition: width 0.3s;
        }

        .dial-label {
          text-align: center;
          color: white;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .dial-label strong {
          font-size: 1rem;
          color: #3b82f6;
        }

        .dial-label span {
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.8);
        }

        .dial-label span.small {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.5);
        }

        .planets-mini {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-md);
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .planets-mini strong {
          color: #3b82f6;
          margin-bottom: 0.5rem;
        }

        .planet-row {
          display: grid;
          grid-template-columns: 80px 50px 1fr;
          align-items: center;
          gap: 0.5rem;
        }

        .planet-name {
          color: white;
          font-size: 0.9rem;
        }

        .planet-dial-mini {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.2);
          position: relative;
          background: rgba(0, 0, 0, 0.3);
        }

        .planet-pointer-mini {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 3px;
          height: 15px;
          transform-origin: bottom center;
          margin-left: -1.5px;
          margin-top: -15px;
          border-radius: 2px;
        }

        .planet-sign {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.85rem;
        }

        .controls-panel {
          position: absolute;
          bottom: 2rem;
          left: 2rem;
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .btn-control {
          background: rgba(59, 130, 246, 0.2);
          border: 1px solid rgba(59, 130, 246, 0.5);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all 0.3s;
          font-size: 1rem;
          font-weight: 500;
        }

        .btn-control:hover {
          background: rgba(59, 130, 246, 0.4);
          transform: translateY(-2px);
        }

        .btn-control.active {
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.6);
        }

        .date-display {
          background: rgba(0, 0, 0, 0.5);
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius-md);
          color: white;
          font-weight: 500;
        }

        @media (max-width: 1200px) {
          .mechanism-full {
            grid-template-columns: 1fr;
            height: auto;
          }

          .controls-panel {
            position: static;
            margin-top: 1rem;
          }
        }
      `}</style>
    </div>
  );
}
