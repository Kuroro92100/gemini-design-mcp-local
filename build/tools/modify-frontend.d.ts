import { z } from "zod";
export declare const modifyFrontendSchema: {
    currentCode: z.ZodString;
    modification: z.ZodString;
    designSystem: z.ZodOptional<z.ZodString>;
    context: z.ZodString;
};
export declare function modifyFrontend(params: {
    currentCode: string;
    modification: string;
    designSystem?: string;
    context: string;
}): Promise<{
    content: {
        type: "text";
        text: string;
    }[];
}>;
