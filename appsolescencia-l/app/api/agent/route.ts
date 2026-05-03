import OpenAI from "openai/index.js";
import { projects } from "../../../data/projects.js";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const input = message.toLowerCase();

    // 🔍 buscar proyectos relacionados
    const related = projects.filter((p) =>
      p.concepts.some((c) => input.includes(c))
    );

    const context = related
      .map((p) => `${p.title}: ${p.description}`)
      .join("\n");

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: `
You are a curatorial interface for an artistic practice called Appsolescencia.

User input:
${message}

Relevant projects:
${context}

Instructions:
- speak in a poetic, minimal tone
- connect ideas, not explain them
- suggest a conceptual path
`,
    });

    return Response.json({
      reply: response.output_text,
    });
  } catch (error) {
    console.error(error);
    return Response.json({
      reply: "Something is shifting, but not yet visible.",
    });
  }
}