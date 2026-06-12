// services/ai/index.js
export const sendToAI = async (provider, prompt) => {
  return await provider(prompt);
};
