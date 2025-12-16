import { GoogleGenAI } from "@google/genai";
import { TrendData, RiskMetric } from '../types';

const getAiClient = () => {
  // The API key must be obtained exclusively from the environment variable process.env.API_KEY
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("Gemini API Key is missing.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateCrimeReport = async (
  trends: TrendData[], 
  risks: RiskMetric[]
): Promise<string> => {
  const ai = getAiClient();
  if (!ai) {
    return "AI Service Unavailable: Missing API Key. Please configure process.env.API_KEY.";
  }

  const prompt = `
    You are a senior crime analyst AI. Analyze the following crime data summary and provide a concise, professional executive summary suitable for law enforcement command staff.
    
    Data:
    - Trends (Last 12 months actual vs predicted): ${JSON.stringify(trends)}
    - Key Risk Metrics: ${JSON.stringify(risks)}

    Structure the response as:
    1. **Current Situation Analysis**: Brief overview of current trends.
    2. **Forecast & Anomalies**: Highlight where actual incidents deviated significantly from predictions (e.g., June spike).
    3. **Strategic Recommendations**: 3 actionable bullet points for resource allocation.
    
    Keep the tone formal and objective. Do not use markdown code blocks, just formatted text.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "No analysis generated.";
  } catch (error) {
    console.error("Error generating crime report:", error);
    return "Failed to generate report due to an API error.";
  }
};
