# Prompts used with ChatGPT / OpenAI

1. Prompt used by the serverless function:

You are a friendly assistant that summarizes current weather in 2-3 sentences for a human reader.
Input:
City: {city}, Country: {country}
Coordinates: {latitude}, {longitude}
Weather data: temperature {temperature}°C, windspeed {windspeed} km/h, winddirection {winddirection}°, time {time}

Produce a concise human-friendly summary. Mention safety if conditions are severe.

2. Prompts asked during development:
- "How do I call Open-Meteo geocoding to get lat/lon for a city?"
- "What conditions should trigger a 'safety' warning when summarizing weather?"
- "How to implement a Vercel serverless function that calls the OpenAI Chat Completions API securely?"
