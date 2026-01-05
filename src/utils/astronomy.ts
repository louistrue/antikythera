/**
 * Astronomical calculations for the Antikythera mechanism
 * Based on ancient Greek astronomical knowledge and modern precision
 */

export interface PlanetaryPosition {
  name: string;
  longitude: number; // degrees (0-360)
  zodiacSign: string;
  zodiacDegree: number;
}

export interface LunarPhase {
  phase: number; // 0-1 (0 = new moon, 0.5 = full moon)
  phaseName: string;
  age: number; // days since new moon
  illumination: number; // percentage
}

export interface SolarPosition {
  longitude: number;
  zodiacSign: string;
  zodiacDegree: number;
  dayOfYear: number;
}

const ZODIAC_SIGNS = [
  'Aries', 'Taurus', 'Gemini', 'Cancer',
  'Leo', 'Virgo', 'Libra', 'Scorpio',
  'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];

const BABYLONIAN_ZODIAC = [
  'MUL.MUL (Pleiades)', 'GU4.AN.NA (Bull of Heaven)',
  'MAŠ.TAB.BA (Twins)', 'AL.LUL (Crayfish)',
  'UR.GU.LA (Lion)', 'AB.SIN (Furrow)',
  'ZI.BA.AN.NA (Scales)', 'GIR.TAB (Scorpion)',
  'PA.BIL.SAG (Archer)', 'SUHUR.MAŠ (Goat-Fish)',
  'GU.LA (Great One)', 'SIM.MAH (Fishes)'
];

// Julian date calculation
export function getJulianDate(date: Date): number {
  const a = Math.floor((14 - (date.getMonth() + 1)) / 12);
  const y = date.getFullYear() + 4800 - a;
  const m = (date.getMonth() + 1) + 12 * a - 3;

  let jd = date.getDate() + Math.floor((153 * m + 2) / 5) + 365 * y +
           Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;

  // Add time component
  const hours = date.getHours() + date.getMinutes() / 60 + date.getSeconds() / 3600;
  jd += (hours - 12) / 24;

  return jd;
}

// Calculate solar position (simplified but accurate)
export function calculateSolarPosition(date: Date): SolarPosition {
  const jd = getJulianDate(date);
  const n = jd - 2451545.0; // Days since J2000.0

  // Mean longitude of the Sun
  let L = 280.460 + 0.9856474 * n;
  L = L % 360;
  if (L < 0) L += 360;

  // Mean anomaly
  let g = 357.528 + 0.9856003 * n;
  g = (g % 360) * Math.PI / 180;

  // Ecliptic longitude
  let lambda = L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g);
  lambda = lambda % 360;
  if (lambda < 0) lambda += 360;

  const zodiacIndex = Math.floor(lambda / 30);
  const zodiacDegree = lambda % 30;

  const startOfYear = new Date(date.getFullYear(), 0, 1);
  const dayOfYear = Math.floor((date.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24)) + 1;

  return {
    longitude: lambda,
    zodiacSign: ZODIAC_SIGNS[zodiacIndex],
    zodiacDegree,
    dayOfYear
  };
}

// Calculate lunar phase and position
export function calculateLunarPhase(date: Date): LunarPhase {
  const jd = getJulianDate(date);
  const n = jd - 2451549.5; // Days since reference new moon

  // Lunar synodic month
  const synodicMonth = 29.53058867;

  // Phase calculation
  const phase = (n % synodicMonth) / synodicMonth;
  const age = n % synodicMonth;

  // Illumination (simplified)
  const illumination = (1 - Math.cos(phase * 2 * Math.PI)) / 2;

  // Phase name
  let phaseName: string;
  if (phase < 0.0625 || phase > 0.9375) phaseName = 'New Moon';
  else if (phase < 0.1875) phaseName = 'Waxing Crescent';
  else if (phase < 0.3125) phaseName = 'First Quarter';
  else if (phase < 0.4375) phaseName = 'Waxing Gibbous';
  else if (phase < 0.5625) phaseName = 'Full Moon';
  else if (phase < 0.6875) phaseName = 'Waning Gibbous';
  else if (phase < 0.8125) phaseName = 'Last Quarter';
  else phaseName = 'Waning Crescent';

  return {
    phase,
    phaseName,
    age,
    illumination: illumination * 100
  };
}

// Calculate planetary positions (simplified Keplerian elements)
export function calculatePlanetaryPositions(date: Date): PlanetaryPosition[] {
  const jd = getJulianDate(date);
  const T = (jd - 2451545.0) / 36525; // Julian centuries since J2000.0

  // Orbital elements: [L0, L1, a, e, i, Ω, ϖ]
  // L = mean longitude, a = semi-major axis, e = eccentricity
  const planetData = [
    { name: 'Mercury', L0: 252.25, L1: 149472.67, period: 0.24085 },
    { name: 'Venus', L0: 181.98, L1: 58517.82, period: 0.61521 },
    { name: 'Mars', L0: 355.43, L1: 19141.70, period: 1.88082 },
    { name: 'Jupiter', L0: 34.35, L1: 3034.91, period: 11.8622 },
    { name: 'Saturn', L0: 50.08, L1: 1222.11, period: 29.4571 }
  ];

  return planetData.map(planet => {
    // Mean longitude
    let L = planet.L0 + planet.L1 * T;
    L = L % 360;
    if (L < 0) L += 360;

    const zodiacIndex = Math.floor(L / 30);
    const zodiacDegree = L % 30;

    return {
      name: planet.name,
      longitude: L,
      zodiacSign: ZODIAC_SIGNS[zodiacIndex],
      zodiacDegree
    };
  });
}

// Calculate eclipse prediction (Saros cycle based)
export function calculateNextEclipse(date: Date): {
  type: 'solar' | 'lunar',
  date: Date,
  daysUntil: number
} | null {
  const jd = getJulianDate(date);

  // Saros cycle is approximately 223 synodic months (6585.32 days)
  const sarosCycle = 6585.32;

  // Reference eclipse (example: total solar eclipse)
  const referenceJD = 2451545.0; // J2000.0

  // Find next eclipse
  const cyclesSince = (jd - referenceJD) / sarosCycle;
  const nextCycle = Math.ceil(cyclesSince);
  const nextEclipseJD = referenceJD + nextCycle * sarosCycle;

  const daysUntil = nextEclipseJD - jd;

  // Alternate between solar and lunar
  const type = nextCycle % 2 === 0 ? 'solar' : 'lunar';

  // Convert JD back to date
  const nextDate = julianToDate(nextEclipseJD);

  return {
    type,
    date: nextDate,
    daysUntil
  };
}

// Convert Julian date to Gregorian date
function julianToDate(jd: number): Date {
  const a = jd + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);

  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = 100 * b + d - 4800 + Math.floor(m / 10);

  return new Date(year, month - 1, day);
}

// Calculate Metonic cycle (Olympics calendar)
export function calculateOlympicsCountdown(date: Date): {
  daysUntilOlympics: number;
  currentOlympiad: number;
  yearInOlympiad: number;
} {
  // Olympiad = 4 years = 1461 days (including leap year)
  // First Olympiad: 776 BC
  const olympiadStart = new Date(-776, 6, 1); // July 1, 776 BC
  const olympiadLength = 1461; // days

  const daysSinceFirst = Math.floor((date.getTime() - olympiadStart.getTime()) / (1000 * 60 * 60 * 24));
  const currentOlympiad = Math.floor(daysSinceFirst / olympiadLength) + 1;
  const dayInCurrentOlympiad = daysSinceFirst % olympiadLength;
  const yearInOlympiad = Math.floor(dayInCurrentOlympiad / 365) + 1;

  // Calculate days until the START of year 4 (Olympics year)
  // Year 4 starts at day 1095 (365 * 3) of the cycle
  const olympicsStartDay = 1095; // Start of year 4
  let daysUntilOlympics;

  if (dayInCurrentOlympiad < olympicsStartDay) {
    // Before year 4: count days until year 4 starts
    daysUntilOlympics = olympicsStartDay - dayInCurrentOlympiad;
  } else {
    // In year 4: count days until next cycle's year 4
    daysUntilOlympics = olympiadLength - dayInCurrentOlympiad + olympicsStartDay;
  }

  return {
    daysUntilOlympics,
    currentOlympiad,
    yearInOlympiad
  };
}

// Get Babylonian zodiac name
export function getBabylonianZodiac(zodiacSign: string): string {
  const index = ZODIAC_SIGNS.indexOf(zodiacSign);
  return index >= 0 ? BABYLONIAN_ZODIAC[index] : '';
}

// Format degrees to degrees, minutes, seconds
export function formatDegrees(degrees: number): string {
  const d = Math.floor(degrees);
  const minFloat = (degrees - d) * 60;
  const m = Math.floor(minFloat);
  const s = Math.floor((minFloat - m) * 60);
  return `${d}° ${m}' ${s}"`;
}
