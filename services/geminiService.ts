import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateProductNarrative = async (product: Product): Promise<string> => {
  try {
    const prompt = `
      Write a short, engaging, and futuristic "Digital Twin" verification message for a luxury product.
      The product is verified on the Brandchain blockchain.
      
      Product Details:
      Name: ${product.name}
      Batch: ${product.batchNumber}
      Date: ${product.manufacturingDate}
      ID: ${product.id}

      The tone should be secure, premium, and trustworthy. Mention its authenticity is guaranteed by cryptographic proof. Keep it under 80 words.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Verification successful. Blockchain record confirmed.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Verification successful. Blockchain record confirmed (AI narrative unavailable).";
  }
};

export const analyzeSuspiciousActivity = async (scanLocation: string, product: Product): Promise<string> => {
  try {
    const prompt = `
      Analyze this scan event for potential counterfeiting risk.
      Product: ${product.name} (${product.id})
      Expected Region: Global
      Current Scan Location: ${scanLocation}
      
      Provide a brief risk assessment (Low/Medium/High) and a 1-sentence reason. 
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Risk assessment unavailable.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Risk assessment unavailable.";
  }
};