import { z } from "zod";

export const scaleSchema = z.enum(["refined", "balanced", "zoomed"]);

const scaleDescriptions: Record<string, string> = {
  refined: `**SCALE: REFINED**
Smaller, more elegant typography. Compact buttons. Cards with constrained widths.
Tighter spacing. Smaller icons. Reference: Linear.app, Raycast, Notion.
The interface should feel like a premium Swiss watch: precise, elegant.`,

  balanced: `**SCALE: BALANCED**
Standard, conventional sizing. Typical defaults. Middle-ground for general-purpose apps.`,

  zoomed: `**SCALE: ZOOMED**
Large, prominent typography. Big, chunky buttons. Wide cards.
Generous spacing. Large icons. Reference: Bold marketing sites, accessibility-focused UIs.`,
};

export function getScaleInstructions(scale: string): string {
  const desc = scaleDescriptions[scale] || scaleDescriptions.balanced;
  return `\n${desc}\n\nThe scale above is MANDATORY.\n`;
}
