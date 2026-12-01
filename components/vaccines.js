window.AMBOSS = window.AMBOSS || {};

window.AMBOSS.renderVaccines = function (container) {
  const data = window.AMBOSS.VACCINES;
  const state = {
    tab: 'table', // 'table' | 'opd' | 'charts'
    filter: 'all',
    query: ''
  };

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

  function getBadgeHtml(badge) {
    if (badge === 'routine') return '<span class="badge badge-success">แนะนำพื้นฐาน</span>';
    if (badge === 'elderly') return '<span class="badge badge-blue">ผู้สูงอายุ / เสี่ยง</span>';
    if (badge === 'optional') return '<span class="badge badge-amber">พิจารณาเสริม</span>';
    return '<span class="badge badge-teal">กลุ่มเสี่ยงเฉพาะ</span>';
  }

  function renderTabBody() {
    const body = container.querySelector('#vaccineTabBody');

    if (state.tab === 'table') {
      const q = state.query.trim().toLowerCase();
      const rows = data.schedule.filter((v) => {
        const matchTag = state.filter === 'all' || v.tags.includes(state.filter);
        const matchQ =
          !q ||
          v.name.toLowerCase().includes(q) ||
          v.ageRec.toLowerCase().includes(q) ||
          v.riskGroups.toLowerCase().includes(q) ||
          v.contraindication.toLowerCase().includes(q);
        return matchTag && matchQ;
      });

      body.innerHTML = `
        <div class="card">
          <div class="filter-bar" style="margin-bottom:14px;">
            <input type="text" id="vaxSearchInput" class="search-input" placeholder="ค้นหาวัคซีน เช่น Influenza, Pneumococcal, งูสวัด, RSV, Dengue, ตั้งครรภ์..." value="${state.query}" />
            <div class="pill-row" id="vaxFilterPills">
              <button class="filter-pill ${state.filter === 'all' ? 'active' : ''}" data-vf="all">ทั้งหมด (${data.schedule.length})</button>
              <button class="filter-pill ${state.filter === 'ncd' ? 'active' : ''}" data-vf="ncd">🏥 โรคเรื้อรัง (DM/HTN/หัวใจ/ไต)</button>
              <button class="filter-pill ${state.filter === 'elderly' ? 'active' : ''}" data-vf="elderly">👴 ผู้สูงอายุ (≥ 50–75 ปี)</button>
              <button class="filter-pill ${state.filter === 'preg' ? 'active' : ''}" data-vf="preg">🤰 หญิงตั้งครรภ์</button>
              <button class="filter-pill ${state.filter === 'live' ? 'active' : ''}" data-vf="live">⚠️ วัคซีนเชื้อเป็น (Live)</button>
            </div>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th style="min-width:190px;">วัคซีน & ชนิด</th>
                  <th style="min-width:220px;">คำแนะนำตามช่วงอายุ</th>
                  <th style="min-width:240px;">กลุ่มเสี่ยง / โรคประจำตัว (ตารางที่ 2)</th>
                  <th style="min-width:190px;">ข้อห้ามใช้ / ข้อควรระวัง</th>
                </tr>
              </thead>
              <tbody>
                ${
                  rows.length
                    ? rows
                        .map(
                          (v) => `
                  <tr>
                    <td>
                      <div style="font-weight:700;color:var(--text);margin-bottom:4px;">${v.name}</div>
                      <div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;">
                        ${getBadgeHtml(v.badge)}
                        <span style="font-size:11.5px;color:var(--text-muted);">${v.type}</span>
                      </div>
                    </td>
                    <td style="font-size:13px;line-height:1.5;">${v.ageRec}</td>
                    <td style="font-size:13px;line-height:1.5;">${v.riskGroups}</td>
                    <td style="font-size:12.5px;line-height:1.5;color:${v.contraindication.includes('ห้ามฉีด') ? '#b91c1c' : 'var(--text-secondary)'};">${v.contraindication}</td>
                  </tr>
                `
                        )
                        .join('')
                    : '<tr><td colspan="4" style="text-align:center;padding:24px;color:var(--text-muted);">ไม่พบวัคซีนที่ตรงกับคำค้นหา</td></tr>'
                }
              </tbody>
            </table>
          </div>
        </div>
      `;

      const input = body.querySelector('#vaxSearchInput');
      input.addEventListener('input', () => {
        state.query = input.value;
        const pos = input.selectionStart;
        renderTabBody();
        const newInput = container.querySelector('#vaxSearchInput');
        if (newInput) {
          newInput.focus();
          newInput.setSelectionRange(pos, pos);
        }
      });

      body.querySelectorAll('#vaxFilterPills .filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.filter = btn.dataset.vf;
          renderTabBody();
        });
      });
      return;
    }

    if (state.tab === 'opd') {
      body.innerHTML = `
        <div class="card">
          <div class="card-title">⚡ High-Yield Pearls — วัคซีนผู้ใหญ่และผู้สูงอายุ (พ.ศ. 2569)</div>
          <ul class="pearl-list">
            ${data.highYieldPearls
              .map(
                (p) => `
              <li class="pearl-item" data-hy="true">
                <span style="font-size:16px;">💉</span>
                <span>${p}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>

        <div class="card">
          <div class="card-title">🏥 Quick Reference: เลือกวัคซีนตามกลุ่มผู้ป่วยหน้างาน OPD</div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th style="width:230px;">กลุ่มผู้ป่วย</th>
                  <th>วัคซีนที่ควรแนะนำเป็นหลัก (Priority)</th>
                  <th>วัคซีนเสริม / ข้อควรระวังสำคัญ</th>
                </tr>
              </thead>
              <tbody>
                ${data.opdProfiles
                  .map(
                    (row) => `
                  <tr>
                    <td><strong>${row.profile}</strong></td>
                    <td style="font-size:13.5px;color:#0f766e;font-weight:600;line-height:1.5;">${row.mustHave}</td>
                    <td style="font-size:13px;color:var(--text-secondary);line-height:1.5;">${row.consider}</td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      return;
    }

    if (state.tab === 'seetext') {
      const notes = data.seeTextNotes || [];
      body.innerHTML = `
        <div class="card">
          <div class="card-title">📖 ขยายความ "See text" จากตารางวัคซีน IDTHAI 2569</div>
          <p style="margin:0 0 16px;font-size:13.5px;color:var(--text-secondary);">สรุปรายละเอียดสูตรเข็ม ขนาดยา และระยะห่างของทุกช่องที่ระบุคำว่า <strong>"See text"</strong> ในตารางที่ 1 และตารางที่ 2 ฉบับทางการ</p>
          <div class="lsm-grid">
            ${notes
              .map(
                (item) => `
              <div class="lsm-card" data-hy="true">
                <div class="lsm-card-header">
                  <span class="lsm-icon">${item.icon}</span>
                  <div>
                    <div class="lsm-title">${item.title}</div>
                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${item.tableRef}</div>
                    <div class="lsm-target">${item.highlight}</div>
                  </div>
                </div>
                <ul class="lsm-bullets">
                  ${item.bullets.map((b) => `<li>${b}</li>`).join('')}
                </ul>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `;
      return;
    }

    if (state.tab === 'charts') {
      body.innerHTML = `
        <div class="card">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <div class="card-title" style="margin:0;">🖼️ ตารางคำแนะนำการให้วัคซีนฉบับทางการ (IDTHAI 2569 / 2026)</div>
            <button type="button" class="btn btn-primary" id="jumpSeeTextFromChartsBtn" style="padding:5px 11px;font-size:12.5px;">📖 อ่านขยายความ "See text" ทั้งหมด</button>
          </div>
          <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-secondary);">คลิกที่ภาพตารางเพื่อขยายดูรายละเอียดขนาดเต็มจอ — หากเจอช่องที่เขียนว่า <strong>See text</strong> กดปุ่มด้านบนเพื่อดูสูตรเต็มได้เลย</p>
          <div class="ref-charts-grid">
            ${data.referenceCharts
              .map(
                (chart, i) => `
              <figure class="ref-chart-card" data-chart-idx="${i}" role="button" tabindex="0">
                <div class="ref-chart-thumb">
                  <img src="${chart.src}" alt="${chart.title}" loading="lazy" />
                  <span class="ref-chart-zoom-hint">🔍 คลิกเพื่อขยาย</span>
                </div>
                <figcaption class="ref-chart-meta">
                  <div class="ref-chart-title">${chart.title}</div>
                  <div class="ref-chart-caption">${chart.caption}</div>
                </figcaption>
              </figure>
            `
              )
              .join('')}
          </div>
        </div>
      `;

      const jumpSeeTextBtn = body.querySelector('#jumpSeeTextFromChartsBtn');
      if (jumpSeeTextBtn) {
        jumpSeeTextBtn.addEventListener('click', () => {
          state.tab = 'seetext';
          container.querySelectorAll('#vaccineSectionTabs .tab-btn').forEach((b) => {
            b.classList.toggle('active', b.dataset.vtab === 'seetext');
          });
          renderTabBody();
        });
      }

      body.querySelectorAll('.ref-chart-card').forEach((card) => {
        const idx = Number(card.dataset.chartIdx);
        const trigger = () => openLightbox(data.referenceCharts[idx]);
        card.addEventListener('click', trigger);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            trigger();
          }
        });
      });
    }
  }

  container.innerHTML = `
    <div class="hero-card" style="--hero-accent:#7c3aed;">
      <div class="hero-kicker">PREVENTIVE MEDICINE · IDTHAI 2026</div>
      <h1 class="hero-title">Adult & Elderly Immunization Schedule (พ.ศ. 2569)</h1>
      <p class="hero-sub">ตารางสรุปวัคซีนที่แนะนำสำหรับผู้ใหญ่และผู้สูงอายุ จำแนกตามช่วงอายุและโรคประจำตัว (DM, หัวใจ, ปอด, ไต, หญิงตั้งครรภ์, ภูมิคุ้มกันบกพร่อง) พร้อมภาพตาราง Guideline ฉบับทางการ</p>
      <div class="hero-ref">📘 ${data.guidelineRef}</div>
    </div>

    <div class="section-tabs" id="vaccineSectionTabs">
      <button class="tab-btn active" data-vtab="table">📋 ตารางสรุปวัคซีนทั้งหมด</button>
      <button class="tab-btn" data-vtab="seetext">📖 ขยายความ "See text" (สูตรวัคซีน)</button>
      <button class="tab-btn" data-vtab="opd">🏥 Quick Check ตามกลุ่มผู้ป่วย OPD</button>
      <button class="tab-btn" data-vtab="charts">🖼️ ตาราง Guideline ฉบับเต็ม (2569)</button>
    </div>

    <div id="vaccineTabBody"></div>
  `;

  container.querySelectorAll('#vaccineSectionTabs .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tab = btn.dataset.vtab;
      container.querySelectorAll('#vaccineSectionTabs .tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderTabBody();
    });
  });

  renderTabBody();
};
