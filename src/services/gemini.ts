
// import { GoogleGenAI, Type } from "@google/genai";

// const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// export async function getTechnicalAdvice(prompt: string) {
//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-3-flash-preview",
//       contents: prompt,
//       config: {
//         systemInstruction: "You are an expert Swiss-type CNC manufacturing engineer. Provide brief, professional, and technical advice on material selection, tolerances, or manufacturing feasibility. Focus on B2B engineering contexts.",
//         maxOutputTokens: 300,
//         temperature: 0.7,
//       },
//     });
//     return response.text;
//   } catch (error) {
//     console.error("Gemini Technical Advice Error:", error);
//     return "Our engineering team will review your request personally for accurate technical advice.";
//   }
// }
