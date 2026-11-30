window.AMBOSS = window.AMBOSS || {};

window.AMBOSS.renderFlowchart = function (container, disease) {
  const nodes = disease.flowchart.nodes;
  const refCharts = disease.flowchart.referenceCharts || [];
  let selectedId = nodes[0].id;

  function openLightbox(chart) {
    const existing = document.getElementById('chartLightboxModal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'chartLightboxModal';
    modal.className = 'chart-lightbox';
    modal.innerHTML = `
      <div class="chart-lightbox-inner" role="dialog" aria-modal="true">
        <div class="chart-lightbox-header">
          <div>
            <div class="chart-lightbox-title">${chart.title}</div>
            ${chart.caption ? `<div class="chart-lightbox-caption">${chart.caption}</div>` : ''}
          </div>
          <button type="button" class="chart-lightbox-close" aria-label="Close">✕</button>
        </div>
        <div class="chart-lightbox-body">
          <img src="${chart.src}" alt="${chart.title}" />
        </div>
      </div>
    `;

    function close() {
      modal.remove();
      document.removeEventListener('keydown', onKeyDown);
    }

    function onKeyDown(e) {
      if (e.key === 'Escape') close();
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
    modal.querySelector('.chart-lightbox-close').addEventListener('click', close);
    document.addEventListener('keydown', onKeyDown);
    document.body.appendChild(modal);
  }

  function render() {
    const selected = nodes.find((n) => n.id === selectedId) || nodes[0];

    container.innerHTML = `
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
          <div class="card-title" style="margin:0;">🔀 Interactive Management Flowchart — ${disease.code}</div>
          ${
            refCharts.length
              ? `<button type="button" class="btn" id="jumpToRefChartsBtn" style="padding:5px 11px;font-size:12.5px;">🖼️ ดูแผนภูมิ Guideline ฉบับเต็ม (${refCharts.length})</button>`
              : ''
          }
        </div>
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

      ${
        refCharts.length
          ? `
        <div class="card" id="guidelineRefChartsSection">
          <div class="card-title">🖼️ แผนภูมิอ้างอิงจาก Guideline ฉบับเต็ม (${disease.code})</div>
          <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-secondary);">คลิกที่ภาพแผนภูมิเพื่อขยายดูรายละเอียดขนาดเต็มจอ</p>
          <div class="ref-charts-grid">
            ${refCharts
              .map(
                (chart, i) => `
              <figure class="ref-chart-card" data-chart-idx="${i}" role="button" tabindex="0">
                <div class="ref-chart-thumb">
                  <img src="${chart.src}" alt="${chart.title}" loading="lazy" />
                  <span class="ref-chart-zoom-hint">🔍 คลิกเพื่อขยาย</span>
                </div>
                <figcaption class="ref-chart-meta">
                  <div class="ref-chart-title">${chart.title}</div>
                  ${chart.caption ? `<div class="ref-chart-caption">${chart.caption}</div>` : ''}
                </figcaption>
              </figure>
            `
              )
              .join('')}
          </div>
        </div>
      `
          : ''
      }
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

    const jumpBtn = container.querySelector('#jumpToRefChartsBtn');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        const sec = container.querySelector('#guidelineRefChartsSection');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    container.querySelectorAll('.ref-chart-card').forEach((card) => {
      const idx = Number(card.dataset.chartIdx);
      const trigger = () => openLightbox(refCharts[idx]);
      card.addEventListener('click', trigger);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          trigger();
        }
      });
    });
  }

  render();
};
