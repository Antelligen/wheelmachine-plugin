// OpenCode V2 Promise plugin. https://opencode.ai/docs/build/plugins/server
// No local commands, secrets, network calls or machine operations occur here.
export const MCP_NAME = "wheelmachine";
export const MCP_URL = "https://api.wheelmachine.ai/mcp";
export const DEFAULT_SCOPE = "cloud:machines:read";
export default {
  id: "wheelmachine",
  async setup(ctx) {
    await ctx.mcp.transform((editor) => {
      // An explicit user configuration wins, including disabled/auth settings.
      if (editor.get(MCP_NAME) !== undefined) return;
      editor.set(MCP_NAME, {
        type: "remote",
        url: MCP_URL,
        oauth: { scope: DEFAULT_SCOPE }
      });
    });
  }
};
