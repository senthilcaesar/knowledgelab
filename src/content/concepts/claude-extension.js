const claudeExtensionConcept = {
  id: "claude-extension",
  title: "Claude Extension",
  category: "",
  tags: [],
  tabs: [
    {
      label: "Features",
      content: `
<ul style="margin: 0 0 0 1.5rem; color: var(--text-secondary); line-height: 1.8;">
  <li><strong>CLAUDE.md</strong> - always-on project standards</li>
  <li><strong>Skills</strong> - task-specific expertise that loads on demand</li>
  <li><strong>Hooks</strong> - automated operations triggered by events</li>
  <li><strong>Subagents</strong> - isolated execution contexts for delegated work</li>
  <li><strong>MCP servers</strong> - external tools and integrations</li>
</ul>
      `,
    },
    {
      label: "Decision Flow",
      content: `
<div class="flowchart-embed" style="width: 100%; height: calc(100vh - 160px); min-height: 700px; overflow: hidden; background: var(--syntax-bg); border-radius: 12px; border: 1px solid var(--border-color);">
  <iframe src="/knowledgelab/flowchart.html" style="width: 100%; height: 100%; border: none;" title="Decision Flowchart" allow="fullscreen" allowfullscreen webkitallowfullscreen mozallowfullscreen></iframe>
</div>
      `,
    },
  ],
  interactiveType: "custom",
};

export default claudeExtensionConcept;
