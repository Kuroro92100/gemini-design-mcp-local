import { z } from "zod";
import { generateWithGemini } from "../lib/gemini.js";
import { SNIPPET_FRONTEND_PROMPT, DESIGN_SYSTEM_USAGE_INSTRUCTIONS } from "../prompts/system.js";
import { stripCodeFences } from "../lib/filesystem.js";

export const snippetFrontendSchema = {
  snippet: z.string().describe("What UI component/snippet to generate."),
  techStack: z.string().describe("Tech stack to use."),
  designSystem: z.string().optional().describe("ENTIRE content of design-system.md if it exists."),
  context: z.string().describe("Functional context."),
  insertionContext: z.string().optional().describe("Where in the file this snippet will be inserted."),
};

export async function snippetFrontend(params: {
  snippet: string; techStack: string; designSystem?: string; context: string; insertionContext?: string;
}) {
  const { snippet, techStack, designSystem, context, insertionContext } = params;
  const hasDS = typeof designSystem === "string" && designSystem.trim().length > 0;

  const dsSection = hasDS
    ? `${DESIGN_SYSTEM_USAGE_INSTRUCTIONS}\n\n## DESIGN SYSTEM:\n\n${designSystem}\n\n---`
    : "";

  const insertCtx = insertionContext ? `\n\n## INSERTION CONTEXT:\n\n${insertionContext}` : "";

  const systemPrompt = `${SNIPPET_FRONTEND_PROMPT}\n${dsSection}\n\n## FUNCTIONAL CONTEXT:\n\n${context}${insertCtx}\n\nTECH STACK: ${techStack}`;

  const raw = await generateWithGemini(systemPrompt, snippet);
  return { content: [{ type: "text" as const, text: stripCodeFences(raw) }] };
}
