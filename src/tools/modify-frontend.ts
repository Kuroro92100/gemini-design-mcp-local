import { z } from "zod";
import { generateWithGemini } from "../lib/gemini.js";
import { MODIFY_FRONTEND_PROMPT, DESIGN_SYSTEM_USAGE_INSTRUCTIONS } from "../prompts/system.js";
import { stripCodeFences } from "../lib/filesystem.js";

export const modifyFrontendSchema = {
  currentCode: z.string().describe("The FULL current code of the file to modify."),
  modification: z.string().describe("What design modification to make."),
  designSystem: z.string().optional().describe("ENTIRE content of design-system.md if it exists."),
  context: z.string().describe("Functional context for the modification."),
};

export async function modifyFrontend(params: {
  currentCode: string; modification: string; designSystem?: string; context: string;
}) {
  const { currentCode, modification, designSystem, context } = params;
  const hasDS = typeof designSystem === "string" && designSystem.trim().length > 0;

  const dsSection = hasDS
    ? `${DESIGN_SYSTEM_USAGE_INSTRUCTIONS}\n\n## DESIGN SYSTEM:\n\n${designSystem}\n\n---`
    : "";

  const systemPrompt = `${MODIFY_FRONTEND_PROMPT}\n${dsSection}\n\n## FUNCTIONAL CONTEXT:\n\n${context}\n\n## CURRENT CODE:\n\n${currentCode}`;

  const raw = await generateWithGemini(systemPrompt, modification);
  return { content: [{ type: "text" as const, text: stripCodeFences(raw) }] };
}
