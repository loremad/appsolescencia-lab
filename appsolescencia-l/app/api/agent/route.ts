import OpenAI from "openai";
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

    // 🎯 seleccionar uno (o random si no hay match)
    const selected =
      related[Math.floor(Math.random() * related.length)] ||
      projects[Math.floor(Math.random() * projects.length)];

    // 🧠 GENERAR TEXTO ESTRUCTURADO
    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: `
You are a curatorial interface navigating an artistic archive called Appsolescencia.

User input:
${message}

Selected project:
${selected.title}
${selected.description}

Respond ONLY in valid JSON with this exact structure:

{
  "project": "short project title",
  "connection": "poetic connection between input and project",
  "question": "open-ended conceptual question"
}

Rules:
- minimal
- poetic
- no explanations
- no text outside JSON
`,
    });

    // 🧠 extraer texto (robusto)
    const raw =
      response.output_text ||
      response.output?.[0]?.content?.[0]?.text ||
      "";

    console.log("RAW:", raw);

    // 🔧 parse seguro
    let parsed;

    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = {
        project: selected.title,
        connection: "A fragment resists language.",
        question: "Where does it lead?",
      };
    }

    // 🖼️ GENERAR IMAGEN
    let imageUrl = null;

    try {
      const imageResponse = await client.images.generate({
        model: "gpt-image-1",
        prompt: `
Abstract artifact from the project "${selected.title}"

Themes:
${selected.description}

User intent:
${message}

Style:
- decayed
- material
- speculative object
- not clean
`,
        size: "1024x1024",
      });

      const base64Image = imageResponse.data[0].b64_json;
      imageUrl = `data:image/png;base64,${base64Image}`;
    } catch (e) {
      console.error("Image generation failed:", e);
    }

    // 🚀 RESPUESTA FINAL (lo que tu frontend necesita)
    return Response.json({
      project: parsed.project,
      connection: parsed.connection,
      question: parsed.question,
      image: imageUrl,
    });

  } catch (error) {
    console.error("API ERROR:", error);

    return Response.json({
      project: "Unknown fragment",
      connection: "The archive flickers.",
      question: "Where does it drift?",
      image: null,
    });
  }
}