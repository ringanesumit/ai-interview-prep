const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

//const MODEL = "deepseek/deepseek-chat-v3-0324:free";
//const MODEL = "meta-llama/llama-3.3-70b-instruct:free";
//const MODEL = "deepseek/deepseek-r1:free";


const MODEL = "openai/gpt-oss-20b:free";

export interface Question {
  id: string;
  skill: string;
  difficulty: string;
  question: string;
  hint: string;
}

export async function generateQuestions(
  skills: string[]
): Promise<Question[]> {
  const prompt = `
Generate 10 technical interview questions.

Skills:
${skills.join(", ")}

Requirements:
- Mix Beginner, Intermediate, Advanced
- Include scenario based questions
- Include troubleshooting questions
- Include architecture questions

Return ONLY JSON.

Example:

[
 {
   "id":"1",
   "skill":"React",
   "difficulty":"Beginner",
   "question":"What is React?",
   "hint":"Think about component-based architecture."
 }
]
`;

  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    }
  );

  /*const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:5173",
        "X-Title": "AI Interview Generator",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    }
  );*/

  const data = await response.json();

  const content =
    data.choices?.[0]?.message?.content || "[]";

  return JSON.parse(
    content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim()
  );
}

export async function generateAnswer(
  question: string
): Promise<string> {
const prompt = `
You are a Senior Technical Architect preparing interview answers.

Question:
${question}

Write a professional interview answer.

Rules:

- Use Markdown headings.
- Use bullet points.
- Use numbered lists where appropriate.
- Do NOT use markdown tables.
- Do NOT use HTML.
- Do NOT use ASCII tables.
- Keep the answer concise (300-500 words).

Format exactly like this:

## Explanation

Explain the concept.

## Real-world Example

Describe one practical example.

## Best Practices

- Point 1
- Point 2
- Point 3

## Common Mistakes

- Mistake 1
- Mistake 2

## Interview Tips

Give 3 short interview tips.
`;

  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    }
  );

  /*const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:5173",
        "X-Title": "AI Interview Generator",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    }
  );*/

  const data = await response.json();

  return (
    data.choices?.[0]?.message?.content ||
    "No answer generated."
  );
}
