import { openai } from "./openaiService.js";

export async function suggestForTasks(tasks) {
  const prompt = `
You are a productivity assistant.
Given these tasks (JSON), return JSON with:
- priorities: [{taskId, priority(1-5), reason}]
- suggestedDeadlines: [{taskId, suggestedISODate, reason}]
- summary: string
Tasks:
${JSON.stringify(tasks)}
`.trim();

  const resp = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.3
  });

  const text = resp.choices?.[0]?.message?.content ?? "{}";

  // Best-effort: allow plain JSON response
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}