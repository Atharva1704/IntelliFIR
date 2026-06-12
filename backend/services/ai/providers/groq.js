import axios from "axios";

export const groqProvider = async (prompt) => {
  try {
    console.log("Groq prompt:", prompt);

    const res = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content:
              "You are an expert legal assistant that outputs only IPC sections.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.2,
        max_tokens: 512,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
      }
    );
    const output = res.data?.choices?.[0]?.message?.content?.trim();
    console.log("Groq res", output);
    if (!output) {
      throw new Error("Empty response from Groq");
    }

    return output;
  } catch (err) {
    console.error("Groq API Error:", err?.response?.data || err.message);
    throw err;
  }
};
