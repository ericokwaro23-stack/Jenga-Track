
import { GoogleGenAI, Type } from "@google/genai";
import { ProjectType, FinishLevel, EstimationResult, MarketRates } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateDetailedEstimate(
  size: number,
  type: ProjectType,
  finish: FinishLevel,
  customNotes: string,
  overrides: MarketRates
): Promise<EstimationResult> {
  const prompt = `
    As a Kenyan Quantity Surveyor expert, provide a highly detailed construction and interior design cost estimate for a ${size}sqm ${type} project with ${finish} finish level in Kenya.
    
    CRITICAL: Use these specific USER-DEFINED MARKET RATES (KES) for the calculation where applicable:
    - Base construction cost per SQM: ${overrides.basePerSqm[finish]}
    - Labor per SQM: ${overrides.labor.ratePerSqm}
    - Trenching labor: ${overrides.labor.trenching} per lm
    - Demolition labor: ${overrides.labor.demolition} per sqm
    - Site clearance: ${overrides.labor.clearance} per sqm
    - Skilled labor daily: ${overrides.labor.skilledDaily}
    - Professional Fees (Percentage of construction): Architect ${overrides.professionals.architect * 100}%, Engineer ${overrides.professionals.engineer * 100}%, Interior Designer ${overrides.professionals.interiorDesigner * 100}%, QS ${overrides.professionals.quantitySurveyor * 100}%
    - Key Materials: Cement ${overrides.materials.cement}, Sand ${overrides.materials.sand}, Steel ${overrides.materials.steel}

    Additional project specific instructions: ${customNotes || 'None'}.

    Provide the response in JSON format including:
    1. totalCost: Number
    2. architectureCost: Number
    3. interiorCost: Number
    4. laborCost: Number
    5. professionalFees: Number
    6. breakdown: Array of phases (id, name, description, amount, percentage, items)
    
    Phases should include: Substructure, Superstructure, Roofing, Finishes, Joinery, Fittings, Professionals.
    Include specific line items for Trenching, Demolition, and Site Clearance in the Substructure or Preliminary works phase.
    Each item in 'items' should have: name, unit, quantity, rate, total.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            totalCost: { type: Type.NUMBER },
            architectureCost: { type: Type.NUMBER },
            interiorCost: { type: Type.NUMBER },
            laborCost: { type: Type.NUMBER },
            professionalFees: { type: Type.NUMBER },
            breakdown: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  amount: { type: Type.NUMBER },
                  percentage: { type: Type.NUMBER },
                  items: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        category: { type: Type.STRING },
                        quantity: { type: Type.NUMBER },
                        unit: { type: Type.STRING },
                        rate: { type: Type.NUMBER },
                        total: { type: Type.NUMBER },
                      },
                      required: ["name", "rate", "total"]
                    }
                  }
                },
                required: ["id", "name", "amount", "items"]
              }
            }
          },
          required: ["totalCost", "breakdown"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
