// ToolHub Router — hash-based routing
const toolRegistry = {};

function registerTool(id, renderFn) {
  toolRegistry[id] = renderFn;
}

function route() {
  const hash = location.hash.slice(2) || 'home';
  const container = document.getElementById('tool-content');
  if (!container) return;

  const render = toolRegistry[hash];
  if (render) {
    render(container);
  } else {
    renderHome(container);
  }
}
