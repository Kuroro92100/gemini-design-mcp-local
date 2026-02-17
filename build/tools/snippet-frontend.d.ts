import { z } from "zod";
export declare const snippetFrontendSchema: {
    snippet: z.ZodString;
    techStack: z.ZodString;
    designSystem: z.ZodOptional<z.ZodString>;
    context: z.ZodString;
    insertionContext: z.ZodOptional<z.ZodString>;
};
export declare function snippetFrontend(params: {
    snippet: string;
    techStack: string;
    designSystem?: string;
    context: string;
    insertionContext?: string;
}): Promise<{
    content: {
        type: "text";
        text: string;
    }[];
}>;
