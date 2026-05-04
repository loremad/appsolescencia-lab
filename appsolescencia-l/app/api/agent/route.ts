import OpenAI from "openai";
import { projects } from "../../../data/projects.js";
import fs from "fs";
import path from "path";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// 📁 leer media automáticamente desde carpeta
function getMedia(folder: string) {
  const dir = path.join(process.cwd(), "public/media", folder);

  try {
    const files = fs.readdirSync(dir);

    return files.map((file) => `/media/${folder}/${file}`);
  } catch (err) {
    console.error("No media folder for:", folder);
    return [];
  }
}

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    const input = message.toLowerCase();

    // 🔍 1. buscar proyecto relacionado
    const related = projects.filter((p) =>
      p.concepts.some((c) => input.includes(c))
    );

    const selected =
      related[Math.floor(Math.random() * related.length)] ||
      projects[Math.floor(Math.random() * projects.length)];

    // 🔗 2. elegir conexión REAL
    const connection =
      selected.connections[
        Math.floor(Math.random() * selected.connections.length)
      ];

    const nextProject = projects.find(
      (p) => p.id === connection.to
    );

    // 🧠 3. generar texto (poético)
    let poeticConnection = connection.reason;

    try {
      const response = await client.responses.create({
        model: "gpt-4.1-mini",
        input: `
Connect these two artistic projects in one short poetic sentence:

Project A:
${selected.title}

Project B:
${nextProject?.title}

Context:
${connection.reason}

Rules:
- one sentence
- minimal
- material-based
- no explanation
`,
      });

      poeticConnection =
        response.output_text ||
        response.output?.[0]?.content?.[0]?.text ||
        connection.reason;
    } catch (e) {
      console.error("Poetic generation failed:", e);
    }

    // 🖼️ 4. cargar media desde carpeta
    const media = getMedia(selected.id);

    // 🚀 5. respuesta final
    return Response.json({
      project: selected.title,
      connection: poeticConnection,
      question: nextProject?.title || "Where does this lead?",
      media,
    });

  } catch (error) {
    console.error("API ERROR:", error);

    return Response.json({
      project: "Unknown fragment",
      connection: "The archive flickers.",
      question: "Where does it drift?",
      media: [],
    });
  }
}