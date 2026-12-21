const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

async function getPolicyAdvice(city, score) {
  const prompt = `
You are an expert clean-air policy advisor.

Analyze this city's clean-air plan data and give practical recommendations for the government.

CITY:
${JSON.stringify(city, null, 2)}

ROBUSTNESS SCORE:
${JSON.stringify(score, null, 2)}

Your job:
1. Identify the most important weaknesses.
2. Recommend 3-5 concrete actions.
3. For every action specify:
   - action
   - agency
   - role (Planning, Implementing, Enforcing, or Monitoring)
   - KPI
   - reason

Do NOT invent pollution data or change the robustness score.
Base your recommendations only on the supplied data.

Return ONLY valid JSON in this format:

{
  "priority": "HIGH | MEDIUM | LOW",
  "diagnosis": "short explanation",
  "recommendations": [
    {
      "action": "specific action",
      "agency": "responsible agency",
      "role": "Planning",
      "kpi": "measurable KPI",
      "reason": "why this should be done"
    }
  ]
}
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt
  });

  const text = response.text;

  // Remove possible markdown code fences
  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
}

module.exports = {
  ai,
  getPolicyAdvice
};