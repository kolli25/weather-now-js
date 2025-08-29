// serverless function for Vercel: /api/summary
// Uses OpenAI Chat Completions via REST fetch.
// Requires env var: OPENAI_API_KEY

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = req.body;

  if (!body || !body.weather || !body.city) {
    return res.status(400).json({ error: "Invalid payload" });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "OpenAI API key not configured" });
  }

  // Prompt for LLM
  const prompt = `
You are a friendly assistant that summarizes current weather in 2-3 sentences for a human reader.
Input:
City: ${body.city}${body.country ? `, ${body.country}` : ""}
Coordinates: ${body.latitude}, ${body.longitude}
Weather data: temperature ${body.weather.temperature}°C, windspeed ${body.weather.windspeed} km/h, winddirection ${body.weather.winddirection}°, time ${body.weather.time}

Produce a concise human-friendly summary. Mention safety if conditions are severe (example: high winds or extreme temperatures).
`;

  try {
    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo", // safer default, you can try gpt-4o-mini if available
        messages: [{ role: "user", content: prompt }],
        max_tokens: 180,
        temperature: 0.2,
      }),
    });

    if (!openaiRes.ok) {
      const text = await openaiRes.text();
      return res.status(502).json({ error: "OpenAI error", detail: text });
    }

    const json = await openaiRes.json();
    const msg = json.choices?.[0]?.message?.content || "";

    return res.status(200).json({ summary: msg.trim() });
  } catch (err) {
    console.error("LLM error:", err);
    return res.status(500).json({ error: "LLM request failed" });
  }
}
