#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createFrontendSchema, createFrontend } from "./tools/create-frontend.js";
import { modifyFrontendSchema, modifyFrontend } from "./tools/modify-frontend.js";
import { snippetFrontendSchema, snippetFrontend } from "./tools/snippet-frontend.js";

const server = new McpServer({
  name: "gemini-design-mcp-local",
  version: "1.0.0",
});

server.tool(
  "create_frontend",
  "Create a NEW, complete frontend file with PREMIUM DESIGN quality using Gemini.",
  createFrontendSchema,
  createFrontend
);

server.tool(
  "modify_frontend",
  "Redesign a SINGLE UI element. Returns ONLY the changed code (find/replace format).",
  modifyFrontendSchema,
  modifyFrontend
);

server.tool(
  "snippet_frontend",
  "Generate JSX/HTML for a NEW UI component to INSERT into an existing file.",
  snippetFrontendSchema,
  snippetFrontend
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("gemini-design-mcp-local v1.0.0 running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
