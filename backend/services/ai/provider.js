// services/ai/provider.js
import { geminiProvider } from "./providers/gemini.js";
import { groqProvider } from "./providers/groq.js";

export const getAIProvider = () => {
  const type = process.env.LLM_PROVIDER;

  if (type === "groq") return groqProvider;
  return geminiProvider;
};
