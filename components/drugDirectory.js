window.AMBOSS = window.AMBOSS || {};

window.AMBOSS.renderDrugDirectory = function (container, initialDisease = 'ALL') {
  const state = {
    disease: initialDisease,
    search: '',
    nlemOnly: false,
    tag: 'ALL'
  };

  const tagOptions = [
    { id: 'ALL', label: 'ทุกโปรไฟล์ผู้ป่วย' },
    { id: 'CKD', label: 'CKD-Friendly / Renal Benefit' },
    { id: 'HFrEF', label: 'Heart Failure (HFrEF)' },
    { id: 'ASCVD', label: 'ASCVD Benefit' },
    { id: 'Pregnancy-Safe', label: 'Pregnancy-Safe' },
    { id: 'Weight-Loss', label: 'ช่วยลดน้ำหนัก' },
    { id: 'Low-Hypo', label: 'ไม่ทำให้น้ำตาลต่ำ' },
    { id: 'Elderly-Caution', label: 'ระวังในผู้สูงอายุ' }
  ];

  function getFiltered() {
    const q = state.search.trim().toLowerCase();
    return window.AMBOSS.DRUGS.filter((d) => {
      if (state.disease !== 'ALL' && d.disease !== state.disease) return false;
      if (state.nlemOnly && !d.nlem.includes('บัญชี ก')) return false;
      if (state.tag !== 'ALL' && !d.tags.includes(state.tag)) return false;
      if (q) {
        const hay = [
          d.name,
          d.brandThai,
          d.drugClass,
          d.disease,
          d.nlem,
          d.initialDose,
          d.maxDose,
          d.pearls,
          ...d.sideEffects,
          ...d.contraindications
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function diseaseBadge(disease) {
    if (disease === 'DM') return '<span class="badge badge-teal">DM</span>';
    if (disease === 'HTN') return '<span class="badge badge-blue">HTN</span>';
    return '<span class="badge badge-amber">DLP</span>';
  }

  function renderList() {
    const listWrap = container.querySelector('#drugListWrap');
    const countEl = container.querySelector('#drugCount');
    const drugs = getFiltered();
    countEl.textContent = `พบยา ${drugs.length} รายการ`;

    if (drugs.length === 0) {
      listWrap.innerHTML = `
        <div class="card" style="text-align:center;color:var(--text-muted);padding:36px;">
          ไม่พบรายการยาที่ตรงกับเงื่อนไข — ลองล้างตัวกรองหรือค้นหาด้วยคำอื่น
        </div>
      `;
      return;
    }

    listWrap.innerHTML = drugs
      .map(
        (d) => `
      <article class="drug-card">
        <div class="drug-header">
          <div>
            <h3 class="drug-name">${d.name}</h3>
            <div class="drug-brand">${d.brandThai}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            ${diseaseBadge(d.disease)}
            <span class="badge badge-slate">${d.drugClass}</span>
            <span class="badge ${d.nlem.includes('บัญชี ก') ? 'badge-success' : 'badge-amber'}">${d.nlem}</span>
          </div>
        </div>

        <div class="drug-grid">
          <div data-hy="true" style="padding:8px 10px;border-radius:8px;background:var(--surface-muted);">
            <div class="drug-field-label">Initial Dose</div>
            <div><strong>${d.initialDose}</strong></div>
          </div>
          <div data-hy="true" style="padding:8px 10px;border-radius:8px;background:var(--surface-muted);">
            <div class="drug-field-label">Max Dose</div>
            <div><strong>${d.maxDose}</strong></div>
          </div>
          <div>
            <div class="drug-field-label">Side Effects (ผลข้างเคียงสำคัญ)</div>
            <ul style="margin:4px 0 0;padding-left:16px;">
              ${d.sideEffects.map((s) => `<li>${s}</li>`).join('')}
            </ul>
          </div>
          <div data-hy="true" style="padding:8px 10px;border-radius:8px;background:#fef2f2;border:1px solid #fecaca;">
            <div class="drug-field-label" style="color:var(--danger);">Contraindications (ข้อห้ามใช้)</div>
            <ul style="margin:4px 0 0;padding-left:16px;color:#7f1d1d;">
              ${d.contraindications.map((c) => `<li>${c}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div style="margin-top:10px;font-size:13px;color:var(--text-secondary);">
          <strong>Renal / CKD Adjustment:</strong> ${d.renalAdjustment}
        </div>
        <div class="drug-pearl" data-hy="true">
          <strong>💡 Clinical Pearl (Thai OPD):</strong> ${d.pearls}
        </div>
      </article>
    `
      )
      .join('');
  }

  container.innerHTML = `
    <div class="hero-card" style="--hero-accent:#0f766e;">
      <div class="hero-kicker">PHARMACOLOGY REFERENCE</div>
      <h1 class="hero-title">Drug Directory · DM / HTN / DLP</h1>
      <p class="hero-sub">รวมขนาดยาเริ่มต้น ขนาดสูงสุด การปรับยาในโรคไต ผลข้างเคียง ข้อห้ามใช้ และสถานะบัญชียาหลักแห่งชาติ (NLEM) พร้อม Smart Filter ตามโรคร่วมของผู้ป่วย</p>
    </div>

    <div class="card">
      <div class="filter-bar">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
          <div class="pill-row" id="diseasePills">
            ${['ALL', 'DM', 'HTN', 'DLP']
              .map(
                (dis) =>
                  `<button class="filter-pill ${state.disease === dis ? 'active' : ''}" data-dis="${dis}">${
                    dis === 'ALL' ? 'ทุกโรค' : dis
                  }</button>`
              )
              .join('')}
          </div>
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;cursor:pointer;">
            <input type="checkbox" id="nlemOnlyChk" style="accent-color:var(--teal);width:15px;height:15px;" />
            เฉพาะบัญชียาหลักฯ (บัญชี ก)
          </label>
        </div>

        <input id="drugSearchInput" class="search-input" type="text" placeholder="ค้นหาชื่อยา, ชื่อการค้า (เช่น Glucophage, Norvasc), กลุ่มยา, ผลข้างเคียง (เช่น ไอแห้ง, ขาบวม)..." />

        <div>
          <div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">SMART PATIENT-PROFILE FILTER:</div>
          <div class="pill-row" id="tagPills">
            ${tagOptions
              .map(
                (t) =>
                  `<button class="filter-pill ${state.tag === t.id ? 'active' : ''}" data-tag="${t.id}">${t.label}</button>`
              )
              .join('')}
          </div>
        </div>
      </div>

      <div id="drugCount" style="font-size:13px;font-weight:600;color:var(--text-muted);margin-bottom:12px;"></div>
      <div id="drugListWrap"></div>
    </div>
  `;

  container.querySelectorAll('#diseasePills .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.disease = btn.dataset.dis;
      container.querySelectorAll('#diseasePills .filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderList();
    });
  });

  container.querySelectorAll('#tagPills .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tag = btn.dataset.tag;
      container.querySelectorAll('#tagPills .filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderList();
    });
  });

  container.querySelector('#nlemOnlyChk').addEventListener('change', (e) => {
    state.nlemOnly = e.target.checked;
    renderList();
  });

  container.querySelector('#drugSearchInput').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderList();
  });

  renderList();
};
