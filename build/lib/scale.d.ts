import { z } from "zod";
export declare const scaleSchema: z.ZodEnum<["refined", "balanced", "zoomed"]>;
export declare function getScaleInstructions(scale: string): string;
