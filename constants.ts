
import { MarketRates, FinishLevel } from './types';

export const DEFAULT_MARKET_RATES: MarketRates = {
  // Rates in KES
  basePerSqm: {
    [FinishLevel.BASIC]: 35000,
    [FinishLevel.STANDARD]: 55000,
    [FinishLevel.PREMIUM]: 85000,
  },
  labor: {
    trenching: 350, // per linear metre
    demolition: 1200, // per sqm
    clearance: 150, // per sqm
    skilledDaily: 1500,
    unskilledDaily: 800,
    ratePerSqm: 6500, // Weighted average labor cost per sqm
  },
  professionals: {
    architect: 0.06, // 6% of project cost
    engineer: 0.03, // 3%
    quantitySurveyor: 0.02, // 2%
    interiorDesigner: 0.04, // 4%
    projectManager: 0.02,
  },
  materials: {
    cement: 750, // per 50kg bag
    sand: 1800, // per ton
    ballast: 1600, // per ton
    blocks: 65, // per piece
    timber: 80, // per ft
    steel: 140, // per kg
  }
};

export const CATEGORIES = [
  'Sub-structure',
  'Super-structure (Walls/Frames)',
  'Roofing',
  'Finishes (Wall/Floor)',
  'Windows & Doors',
  'Electrical & Plumbing',
  'Interior Joinery',
  'Furniture & Fixtures',
  'External Works'
];
