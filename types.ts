
export enum ProjectType {
  ARCHITECTURE = 'Architecture',
  INTERIOR_DESIGN = 'Interior Design',
  BOTH = 'Both'
}

export enum FinishLevel {
  BASIC = 'Basic',
  STANDARD = 'Standard',
  PREMIUM = 'Premium'
}

export interface CostItem {
  name: string;
  category: string;
  quantity: number;
  unit: string;
  rate: number;
  total: number;
}

export interface PhaseBreakdown {
  id: string;
  name: string;
  description: string;
  percentage: number;
  amount: number;
  items: CostItem[];
}

export interface MarketRates {
  labor: { 
    trenching: number;
    demolition: number;
    clearance: number;
    skilledDaily: number;
    unskilledDaily: number;
    ratePerSqm: number;
  };
  professionals: { 
    architect: number;
    engineer: number;
    quantitySurveyor: number;
    interiorDesigner: number;
    projectManager: number;
  };
  materials: { 
    cement: number;
    sand: number;
    ballast: number;
    blocks: number;
    timber: number;
    steel: number;
  };
  basePerSqm: { [key in FinishLevel]: number };
}

export interface EstimationResult {
  totalCost: number;
  architectureCost: number;
  interiorCost: number;
  laborCost: number;
  professionalFees: number;
  breakdown: PhaseBreakdown[];
  overridesUsed?: Partial<MarketRates>;
}
