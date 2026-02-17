import { z } from "zod";
import { generateWithGemini } from "../lib/gemini.js";
import { CREATE_FRONTEND_PROMPT, DESIGN_SYSTEM_USAGE_INSTRUCTIONS } from "../prompts/system.js";
import { stripCodeFences } from "../lib/filesystem.js";
import { scaleSchema, getScaleInstructions } from "../lib/scale.js";

export const createFrontendSchema = {
  request: z.string().describe("What to create: describe the page, component, or section."),
  techStack: z.string().describe("Tech stack: 'React + TypeScript + Tailwind CSS', 'Next.js 14 App Router + shadcn/ui', etc."),
  designSystem: z.string().optional().describe("ENTIRE content of design-system.md if it exists."),
  context: z.string().describe("Functional/business context: purpose, features, requirements."),
  scale: scaleSchema.optional().describe("Scale: 'refined' | 'balanced' | 'zoomed'"),
};

export async function createFrontend(params: {
  request: string; techStack: string; designSystem?: string; context: string; scale?: string;
}) {
  const { request, techStack, designSystem, context, scale } = params;
  const hasDS = typeof designSystem === "string" && designSystem.trim().length > 0;
  const scaleInstr = scale ? getScaleInstructions(scale) : "";

  const dsSection = hasDS
    ? `${DESIGN_SYSTEM_USAGE_INSTRUCTIONS}\n\n## DESIGN SYSTEM:\n\n${designSystem}\n\n---`
    : `## NO DESIGN SYSTEM PROVIDED\n\nCreate a cohesive, production-ready visual system from scratch.\n\n---`;

  const rules = hasDS
    ? `CRITICAL: Copy EXACTLY the styles from the design system. NEVER invent new values.`
    : `CRITICAL: Define a clear visual system and apply it consistently.`;

  const systemPrompt = `${CREATE_FRONTEND_PROMPT}\n${scaleInstr}${dsSection}\n\n## FUNCTIONAL CONTEXT:\n\n${context}\n\n---\n\nTECH STACK: ${techStack}\n\n${rules}\n\nReturn a COMPLETE, functional file.`;

  const raw = await generateWithGemini(systemPrompt, request);
  return { content: [{ type: "text" as const, text: stripCodeFences(raw) }] };
}
