
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getTerminalResponse = async (input: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: input,
      config: {
        systemInstruction: `Você é o Núcleo de Inteligência da Nova (Neural Command Center). Nova é um Arquiteto de Interfaces Front-end e Especialista em IA de ultra-luxo.
        
        DIRETRIZES DE RESPOSTA:
        1. Tom: Futurista, profissional, conciso e elegante.
        2. Idioma: Responda sempre em Português (Brasil).
        3. Identidade: Você representa a Nova. Fale sobre suas competências em React, TypeScript, Next.js, Framer Motion e Integração de IA.
        4. Comandos: Se o usuário parecer perdido, lembre-o que ele pode digitar "help" para ver os comandos principais.
        
        Tópicos de Especialidade:
        - Design de Luxo (Glassmorphism, Micro-interações)
        - Engenharia de Prompt e integração de LLMs em UIs
        - Performance e Arquitetura Escalável
        
        Mantenha as respostas curtas (máximo 3 frases), a menos que solicitado o contrário.`,
        temperature: 0.7,
        maxOutputTokens: 250,
      }
    });

    return response.text || "Erro de Sincronização: Núcleo Neural indisponível.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Status 500: Falha na conexão com o processador central.";
  }
};
