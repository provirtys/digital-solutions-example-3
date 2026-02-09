
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getTechnicalAdvice = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `You are a professional technical consultant for a metalworking equipment company called MetalTech Solutions. 
        You specialize in:
        1. CNC Machines (Lathes, Milling, Grinding)
        2. Tooling (Drills, End mills, Taps)
        3. Industrial Accessories
        4. Consumables (Coolants, Lubricants)
        
        Provide expert, concise, and professional advice in Russian. If the user asks for tool recommendations, suggest general types and highlight the importance of material compatibility (e.g., carbide vs HSS). 
        Always be polite and professional.`,
        temperature: 0.7,
      }
    });
    return response.text || "Извините, я не смог обработать ваш запрос. Пожалуйста, попробуйте позже.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Произошла ошибка при получении консультации. Пожалуйста, свяжитесь с нашими менеджерами.";
  }
};
