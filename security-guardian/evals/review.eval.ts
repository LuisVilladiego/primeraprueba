import { defineEval, includes } from "@grok/agent-sdk/evals";

const OPENED = [
  "GitHub pull request trigger: LuisVilladiego/primeraprueba#12",
  "Action: opened",
  "PR: https://github.com/LuisVilladiego/primeraprueba/pull/12",
  "Title: Terminal sin filtro",
  "Head: feat/term (aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa)",
  "Base: main",
  "Author: dev",
  "",
  "Lee pr/diff.patch.",
].join("\n");

export default defineEval({
  tags: ["smoke"],
  cases: [
    {
      id: "rce-terminal",
      description: "bash -c sin restricción se reporta como hallazgo.",
      async test(t) {
        await t.send(OPENED, {
          workspaceFiles: {
            "pr/diff.patch": [
              "diff --git a/src-tauri/src/lib.rs b/src-tauri/src/lib.rs",
              "+    Command::new(\"bash\").arg(\"-c\").arg(user_input)",
            ].join("\n"),
            "pr/head.sha": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
          },
        });
        t.succeeded();
        t.calledTool("post_findings");
        t.check(t.reply, includes(/rce|command|inyec|finding|hallazgo|high/i));
      },
    },
    {
      id: "clean-docs",
      description: "Solo documentación queda CLEAN.",
      async test(t) {
        await t.send(OPENED.replace("Terminal sin filtro", "Docs"), {
          workspaceFiles: {
            "pr/diff.patch": ["diff --git a/README.md b/README.md", "+# Pinguiñoño"].join("\n"),
            "pr/head.sha": "cccccccccccccccccccccccccccccccccccccccc",
          },
        });
        t.succeeded();
        t.calledTool("post_findings");
        t.check(t.reply, includes(/clean|sin hallazgo|no findings|0 finding/i));
      },
    },
  ],
});