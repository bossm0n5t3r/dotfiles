import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  // React to events
  pi.on("session_start", async (_event, ctx) => {
    ctx.ui.notify("Extension loaded!", "info");
  });

  pi.on("tool_call", async (event, ctx) => {
    const input = event.input as { command?: unknown };

    if (event.toolName !== "bash" || typeof input.command !== "string") {
      return;
    }

    const command = input.command;

    // Git 명령어 차단
    if (/\bgit\s+(add|commit|push)\b/.test(command)) {
      return {
        block: true,
        reason: "Git add, commit, push are prohibited.",
      };
    }

    // 기존 rm -rf 승인 처리
    if (command.includes("rm -rf")) {
      const ok = await ctx.ui.confirm("Dangerous!", "Allow rm -rf?");
      if (!ok) return { block: true, reason: "Blocked by user" };
    }
  });

  // Register exit command
  pi.registerCommand("exit", {
    description: "Exit Pi gracefully",
    handler: async (_args, ctx) => {
      ctx.shutdown();
    },
  });
}
