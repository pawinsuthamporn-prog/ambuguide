window.AMBOSS = window.AMBOSS || {};

window.AMBOSS.renderFlowchart = function (container, disease) {
  const nodes = disease.flowchart.nodes;
  let selectedId = nodes[0].id;

  function render() {
    const selected = nodes.find((n) => n.id === selectedId) || nodes[0];

    container.innerHTML = `
      <div class="card">
        <div class="card-title">🔀 Interactive Management Flowchart — ${disease.code}</div>
        <p style="margin:0 0 16px;font-size:13.5px;color:var(--text-secondary);">${disease.flowchart.subtitle}</p>
        <div class="flowchart-layout">
          <div class="flow-canvas">
            ${nodes
              .map(
                (node, idx) => `
              <div class="flow-node type-${node.type} ${node.id === selectedId ? 'selected' : ''}" data-node-id="${node.id}" role="button" tabindex="0">
                <div class="flow-step-tag">${node.step}</div>
                <div class="flow-node-title">${node.title}</div>
                <div class="flow-node-sub">${node.subtitle}</div>
                ${
                  node.branches
                    ? `<div class="flow-branches">
                        ${node.branches
                          .map(
                            (b) => `<button type="button" class="branch-pill" data-jump-id="${b.targetId}">↳ ${b.label}</button>`
                          )
                          .join('')}
                      </div>`
                    : ''
                }
              </div>
              ${idx < nodes.length - 1 ? '<div class="flow-arrow">↓</div>' : ''}
            `
              )
              .join('')}
          </div>

          <aside class="flow-inspector">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
              <span class="badge badge-teal">${selected.step}</span>
              <span style="font-size:12px;color:var(--text-muted);">Clinical Node Inspector</span>
            </div>
            <h3 style="margin:0 0 8px;font-size:17px;">${selected.title}</h3>
            <p style="margin:0 0 12px;font-size:13.5px;color:var(--text-secondary);">${selected.details.summary}</p>
            <ul style="margin:0;padding-left:18px;font-size:13.5px;display:flex;flex-direction:column;gap:8px;">
              ${selected.details.bullets.map((b) => `<li>${b}</li>`).join('')}
            </ul>
            ${
              selected.details.thaiNote
                ? `<div class="inspector-thai-note"><strong>🇹🇭 Thai OPD / บัญชียาหลักฯ Note:</strong><br/>${selected.details.thaiNote}</div>`
                : ''
            }
          </aside>
        </div>
      </div>
    `;

    container.querySelectorAll('.flow-node').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('.branch-pill')) return;
        selectedId = el.dataset.nodeId;
        render();
      });
    });

    container.querySelectorAll('.branch-pill').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedId = btn.dataset.jumpId;
        render();
        const targetNode = container.querySelector(`[data-node-id="${selectedId}"]`);
        if (targetNode) targetNode.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  render();
};
