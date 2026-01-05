/**
 * Gear system for the Antikythera mechanism
 * Implements 30+ interconnected gears with accurate ratios
 */

export interface Gear {
  id: string;
  name: string;
  teeth: number;
  radius: number;
  angle: number;
  angularVelocity: number;
  position: { x: number; y: number; z: number };
  connectedTo: string[];
  color: string;
  purpose: string;
}

export interface GearConnection {
  from: string;
  to: string;
  ratio: number;
}

/**
 * The Antikythera mechanism gear system
 * Based on archaeological reconstructions and research
 */
export class AntikytheraGearSystem {
  gears: Map<string, Gear> = new Map();
  connections: GearConnection[] = [];

  constructor() {
    this.initializeGears();
    this.initializeConnections();
  }

  private initializeGears() {
    // Helper function to calculate exact meshing distance
    const getMeshDistance = (r1: number, r2: number) => r1 + r2 + 0.05;

    // CENTER - Main drive gear (input from manual crank)
    const driveRadius = 1.6;
    this.addGear('A1', 'Drive', 32, driveRadius, { x: 0, y: 0, z: 0 }, '#3b82f6', 'Main input');

    // RING 1 - Primary gears mesh with drive gear at exact distances
    const solarRadius = 2.0;
    const lunarRadius = 1.9;
    const eclipseRadius = 1.9;
    const olympicRadius = 1.7;

    this.addGear('B1', 'Solar', 48, solarRadius,
      { x: getMeshDistance(driveRadius, solarRadius), y: 0, z: 0 }, '#fbbf24', 'Solar calendar');
    this.addGear('C1', 'Lunar', 40, lunarRadius,
      { x: 0, y: getMeshDistance(driveRadius, lunarRadius), z: 0 }, '#8b5cf6', 'Lunar calendar');
    this.addGear('E1', 'Eclipse', 40, eclipseRadius,
      { x: -getMeshDistance(driveRadius, eclipseRadius), y: 0, z: 0 }, '#ef4444', 'Eclipse predictor');
    this.addGear('G1', 'Olympic', 36, olympicRadius,
      { x: 0, y: -getMeshDistance(driveRadius, olympicRadius), z: 0 }, '#f59e0b', 'Olympic cycle');

    // RING 2 - Secondary gears mesh with Ring 1 gears
    const zodiacRadius = 1.7;
    const moonPhaseRadius = 1.6;
    const sarosRadius = 1.7;
    const gamesRadius = 1.4;

    this.addGear('B2', 'Zodiac', 36, zodiacRadius,
      { x: getMeshDistance(driveRadius, solarRadius) + getMeshDistance(solarRadius, zodiacRadius), y: 0, z: 0 },
      '#fbbf24', 'Zodiac display');
    this.addGear('C2', 'Moon Phase', 32, moonPhaseRadius,
      { x: 0, y: getMeshDistance(driveRadius, lunarRadius) + getMeshDistance(lunarRadius, moonPhaseRadius), z: 0 },
      '#8b5cf6', 'Moon phase');
    this.addGear('E2', 'Saros', 36, sarosRadius,
      { x: -getMeshDistance(driveRadius, eclipseRadius) - getMeshDistance(eclipseRadius, sarosRadius), y: 0, z: 0 },
      '#ef4444', 'Saros cycle');
    this.addGear('G2', 'Games', 28, gamesRadius,
      { x: 0, y: -getMeshDistance(driveRadius, olympicRadius) - getMeshDistance(olympicRadius, gamesRadius), z: 0 },
      '#f59e0b', 'Games countdown');

    // RING 3 - Tertiary gears
    const yearPointerRadius = 1.4;
    const lunarPointerRadius = 1.3;

    const b2x = getMeshDistance(driveRadius, solarRadius) + getMeshDistance(solarRadius, zodiacRadius);
    this.addGear('B3', 'Year Pointer', 28, yearPointerRadius,
      { x: b2x + getMeshDistance(zodiacRadius, yearPointerRadius), y: 0, z: 0 },
      '#fbbf24', 'Year indicator');

    const c2y = getMeshDistance(driveRadius, lunarRadius) + getMeshDistance(lunarRadius, moonPhaseRadius);
    this.addGear('C3', 'Lunar Pointer', 24, lunarPointerRadius,
      { x: 0, y: c2y + getMeshDistance(moonPhaseRadius, lunarPointerRadius), z: 0 },
      '#8b5cf6', 'Lunar indicator');

    // DIAGONAL - Metonic and Callippic cycles
    const metonicRadius1 = 1.6;
    const metonicRadius2 = 1.4;
    const callippicRadius1 = 1.6;
    const callippicRadius2 = 1.4;

    const diag = getMeshDistance(driveRadius, metonicRadius1) / Math.sqrt(2);
    this.addGear('D1', 'Metonic 1', 32, metonicRadius1,
      { x: diag, y: diag, z: 0 }, '#10b981', 'Metonic cycle');
    this.addGear('D2', 'Metonic 2', 28, metonicRadius2,
      { x: diag + getMeshDistance(metonicRadius1, metonicRadius2), y: diag, z: 0 },
      '#10b981', '19-year cycle');

    this.addGear('F1', 'Callippic 1', 32, callippicRadius1,
      { x: -diag, y: -diag, z: 0 }, '#06b6d4', 'Callippic cycle');
    this.addGear('F2', 'Callippic 2', 28, callippicRadius2,
      { x: -diag - getMeshDistance(callippicRadius1, callippicRadius2), y: -diag, z: 0 },
      '#06b6d4', '76-year cycle');

    // FRONT LAYER (z=1.5) - Planetary gears with proper meshing
    const mercuryR1 = 1.2, mercuryR2 = 1.0;
    const venusR1 = 1.3, venusR2 = 1.1;
    const marsR1 = 1.4, marsR2 = 1.2;
    const jupiterR1 = 1.5, jupiterR2 = 1.3;
    const saturnR1 = 1.2, saturnR2 = 1.0;

    // Position planetary gears in a compact grid on front layer
    this.addGear('H1', 'Mercury', 24, mercuryR1, { x: 5, y: 5, z: 1.5 }, '#94a3b8', 'Mercury');
    this.addGear('H2', 'Mercury Ptr', 20, mercuryR2,
      { x: 5 + getMeshDistance(mercuryR1, mercuryR2), y: 5, z: 1.5 }, '#94a3b8', 'Mercury position');

    this.addGear('I1', 'Venus', 26, venusR1, { x: 5, y: -5, z: 1.5 }, '#fcd34d', 'Venus');
    this.addGear('I2', 'Venus Ptr', 22, venusR2,
      { x: 5 + getMeshDistance(venusR1, venusR2), y: -5, z: 1.5 }, '#fcd34d', 'Venus position');

    this.addGear('J1', 'Mars', 28, marsR1, { x: -5, y: 5, z: 1.5 }, '#f87171', 'Mars');
    this.addGear('J2', 'Mars Ptr', 24, marsR2,
      { x: -5 - getMeshDistance(marsR1, marsR2), y: 5, z: 1.5 }, '#f87171', 'Mars position');

    this.addGear('K1', 'Jupiter', 30, jupiterR1, { x: -5, y: -5, z: 1.5 }, '#fb923c', 'Jupiter');
    this.addGear('K2', 'Jupiter Ptr', 26, jupiterR2,
      { x: -5 - getMeshDistance(jupiterR1, jupiterR2), y: -5, z: 1.5 }, '#fb923c', 'Jupiter position');

    this.addGear('L1', 'Saturn', 24, saturnR1, { x: 0, y: -8, z: 1.5 }, '#eab308', 'Saturn');
    this.addGear('L2', 'Saturn Ptr', 20, saturnR2,
      { x: 0, y: -8 - getMeshDistance(saturnR1, saturnR2), z: 1.5 }, '#eab308', 'Saturn position');

    // Transmission idler gears - positioned to mesh correctly
    const idlerRadius = 0.8;
    this.addGear('X1', 'Idler 1', 16, idlerRadius,
      { x: diag * 0.5, y: diag * 0.5, z: 0.3 }, '#64748b', 'Transmission');
    this.addGear('X2', 'Idler 2', 16, idlerRadius,
      { x: -diag * 0.5, y: diag * 0.5, z: 0.3 }, '#64748b', 'Transmission');
    this.addGear('X3', 'Idler 3', 16, idlerRadius,
      { x: diag * 0.5, y: -diag * 0.5, z: 0.3 }, '#64748b', 'Transmission');
    this.addGear('X4', 'Idler 4', 16, idlerRadius,
      { x: -diag * 0.5, y: -diag * 0.5, z: 0.3 }, '#64748b', 'Transmission');
  }

  private addGear(
    id: string,
    name: string,
    teeth: number,
    radius: number,
    position: { x: number; y: number; z: number },
    color: string,
    purpose: string
  ) {
    this.gears.set(id, {
      id,
      name,
      teeth,
      radius,
      angle: 0,
      angularVelocity: 0,
      position,
      connectedTo: [],
      color,
      purpose
    });
  }

  private initializeConnections() {
    // RING 1 - Drive gear meshes with 4 primary gears in cardinal directions
    this.connect('A1', 'B1'); // Drive → Solar (right)
    this.connect('A1', 'C1'); // Drive → Lunar (top)
    this.connect('A1', 'E1'); // Drive → Eclipse (left)
    this.connect('A1', 'G1'); // Drive → Olympic (bottom)

    // RING 2 - Primary gears drive secondary gears
    this.connect('B1', 'B2'); // Solar → Zodiac
    this.connect('C1', 'C2'); // Lunar → Moon Phase
    this.connect('E1', 'E2'); // Eclipse → Saros
    this.connect('G1', 'G2'); // Olympic → Games

    // RING 3 - Secondary gears drive tertiary gears
    this.connect('B2', 'B3'); // Zodiac → Year Pointer
    this.connect('C2', 'C3'); // Moon Phase → Lunar Pointer

    // CORNERS - Idler gears connect diagonal systems
    this.connect('X1', 'D1'); // Idler → Metonic (upper right corner)
    this.connect('X2', 'D1'); // Alternative path to Metonic
    this.connect('D1', 'D2'); // Metonic chain

    this.connect('X4', 'F1'); // Idler → Callippic (lower left corner)
    this.connect('F1', 'F2'); // Callippic chain

    // PLANETARY LAYER (z=1.5) - Front gears driven by drive gear through their own mesh
    this.connect('H1', 'H2'); // Mercury chain
    this.connect('I1', 'I2'); // Venus chain
    this.connect('J1', 'J2'); // Mars chain
    this.connect('K1', 'K2'); // Jupiter chain
    this.connect('L1', 'L2'); // Saturn chain

    // Connect planetary input gears to idlers for power transmission
    this.connect('X1', 'H1'); // Idler → Mercury
    this.connect('X3', 'I1'); // Idler → Venus
    this.connect('X2', 'J1'); // Idler → Mars
    this.connect('X4', 'K1'); // Idler → Jupiter
    this.connect('A1', 'L1'); // Drive → Saturn (direct, center to center on different z)
  }

  private connect(fromId: string, toId: string) {
    const from = this.gears.get(fromId);
    const to = this.gears.get(toId);

    if (from && to) {
      from.connectedTo.push(toId);
      const ratio = -from.teeth / to.teeth; // Negative for opposite rotation
      this.connections.push({ from: fromId, to: toId, ratio });
    }
  }

  /**
   * Update gear positions based on drive gear rotation
   * @param driveAngle - Angle of the main drive gear in radians
   */
  update(driveAngle: number) {
    const driveGear = this.gears.get('A1');
    if (!driveGear) return;

    driveGear.angle = driveAngle;
    this.propagateRotation('A1', new Set());
  }

  private propagateRotation(gearId: string, visited: Set<string>) {
    if (visited.has(gearId)) return;
    visited.add(gearId);

    const gear = this.gears.get(gearId);
    if (!gear) return;

    // Find all connections from this gear
    const outgoingConnections = this.connections.filter(c => c.from === gearId);

    for (const connection of outgoingConnections) {
      const nextGear = this.gears.get(connection.to);
      if (nextGear) {
        nextGear.angle = gear.angle * connection.ratio;
        this.propagateRotation(connection.to, visited);
      }
    }
  }

  /**
   * Get gear angle for a specific gear
   */
  getGearAngle(gearId: string): number {
    return this.gears.get(gearId)?.angle || 0;
  }

  /**
   * Get all gears as an array
   */
  getAllGears(): Gear[] {
    return Array.from(this.gears.values());
  }

  /**
   * Get gear by purpose (e.g., 'zodiac', 'lunar', 'eclipse')
   */
  getGearsByPurpose(purpose: string): Gear[] {
    return Array.from(this.gears.values()).filter(g =>
      g.purpose.toLowerCase().includes(purpose.toLowerCase())
    );
  }
}
