window.AMBOSS = window.AMBOSS || {};

window.AMBOSS.renderOpdGuide = function (container, initialDisease = 'dm') {
  const state = {
    disease: initialDisease,
    visitType: 'firstDx', // 'firstDx' | 'followUp'
    checked: {}
  };

  function getVisitData() {
    return window.AMBOSS.OPD.diseases[state.disease][state.visitType];
  }

  function buildSummaryText() {
    const disLabel = window.AMBOSS.OPD.diseases[state.disease].label;
    const visitLabel = state.visitType === 'firstDx' ? '1st Diagnosis Workup' : 'Follow-up Visit';
    const data = getVisitData();

    const formatSection = (title, key, arr) => {
      const picked = arr.filter((_, i) => state.checked[`${state.disease}-${state.visitType}-${key}-${i}`]);
      if (picked.length === 0) return '';
      return `${title}:\n${picked.map((x) => `  [x] ${x}`).join('\n')}\n`;
    };

    const body =
      formatSection('History Taking (Hx)', 'hx', data.hx) +
      formatSection('Physical Exam (PE)', 'pe', data.pe) +
      formatSection('Investigations / Labs', 'labs', data.labs);

    if (!body.trim()) {
      return `[OPD Checklist — ${disLabel} | ${visitLabel}]\n(ติ๊กเลือกรายการที่ตรวจ/ส่งแล็บด้านซ้ายเพื่อสร้าง Note อัตโนมัติ)`;
    }
    return `[OPD Note — ${disLabel} | ${visitLabel}]\n${body}`;
  }

  function updatePreview() {
    const pre = container.querySelector('#opdNotePreview');
    if (pre) pre.textContent = buildSummaryText();
  }

  function renderBody() {
    const data = getVisitData();
    const renderGroup = (title, icon, key, items) => `
      <div class="card">
        <div class="card-title">${icon} ${title}</div>
        <div>
          ${items
            .map((text, idx) => {
              const id = `${state.disease}-${state.visitType}-${key}-${idx}`;
              const isChecked = !!state.checked[id];
              return `
                <label class="checklist-item ${isChecked ? 'checked' : ''}">
                  <input type="checkbox" data-chk-id="${id}" ${isChecked ? 'checked' : ''} />
                  <span>${text}</span>
                </label>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    const bodyWrap = container.querySelector('#opdChecklistBody');
    bodyWrap.innerHTML = `
      <div class="grid-2" style="align-items:start;">
        <div>
          ${renderGroup('History Taking (ซักประวัติ)', '🩺', 'hx', data.hx)}
          ${renderGroup('Physical Examination (ตรวจร่างกาย)', '🔍', 'pe', data.pe)}
        </div>
        <div>
          ${renderGroup('Investigations & Labs (ส่งตรวจ)', '🧪', 'labs', data.labs)}

          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
              <div class="card-title" style="margin:0;">📋 OPD Note & Order Template</div>
              <div style="display:flex;gap:6px;">
                <button class="btn" id="selectAllOpdBtn" style="padding:5px 10px;font-size:12px;">ติ๊กทั้งหมด</button>
                <button class="btn btn-primary" id="copyOpdNoteBtn" style="padding:5px 10px;font-size:12px;">Copy Note</button>
              </div>
            </div>
            <div id="opdNotePreview" class="note-preview"></div>
          </div>
        </div>
      </div>
    `;

    bodyWrap.querySelectorAll('input[type="checkbox"]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const id = chk.dataset.chkId;
        state.checked[id] = chk.checked;
        chk.closest('.checklist-item').classList.toggle('checked', chk.checked);
        updatePreview();
      });
    });

    bodyWrap.querySelector('#selectAllOpdBtn').addEventListener('click', () => {
      ['hx', 'pe', 'labs'].forEach((k) => {
        data[k].forEach((_, i) => {
          state.checked[`${state.disease}-${state.visitType}-${k}-${i}`] = true;
        });
      });
      renderBody();
    });

    bodyWrap.querySelector('#copyOpdNoteBtn').addEventListener('click', () => {
      const txt = buildSummaryText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => window.AMBOSS.showToast('คัดลอก OPD Note เรียบร้อยแล้ว!'));
      } else {
        window.AMBOSS.showToast('คัดลอกข้อความจากกล่องด้านล่างได้เลย');
      }
    });

    updatePreview();
  }

  container.innerHTML = `
    <div class="hero-card" style="--hero-accent:#0284c7;">
      <div class="hero-kicker">AMBULATORY WORKFLOW</div>
      <h1 class="hero-title">OPD Guide & Interactive Checklist</h1>
      <p class="hero-sub">แนวทางซักประวัติ ตรวจร่างกาย ส่งตรวจทางห้องปฏิบัติการ สำหรับทั้งผู้ป่วยวินิจฉัยครั้งแรก (1st Dx) และนัดติดตาม (Follow-up) พร้อมคำแนะนำระยะเวลานัดตรวจ</p>
    </div>

    <div class="card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
      <div class="pill-row" id="opdDisTabs">
        ${Object.keys(window.AMBOSS.OPD.diseases)
          .map(
            (key) =>
              `<button class="filter-pill ${state.disease === key ? 'active' : ''}" data-opd-dis="${key}">${window.AMBOSS.OPD.diseases[key].label}</button>`
          )
          .join('')}
      </div>
      <div class="pill-row" id="opdVisitTabs">
        <button class="filter-pill active" data-visit="firstDx">🆕 1st Diagnosis (วินิจฉัยใหม่)</button>
        <button class="filter-pill" data-visit="followUp">🔄 Follow-up (นัดติดตาม)</button>
      </div>
    </div>

    <div id="opdChecklistBody"></div>

    <div class="card" data-hy="true">
      <div class="card-title">📅 แนวทางการนัดติดตาม (Recommended Follow-up Intervals)</div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th style="width:200px;">ระยะเวลานัด</th>
              <th>ลักษณะผู้ป่วยที่เหมาะสม</th>
            </tr>
          </thead>
          <tbody>
            ${window.AMBOSS.OPD.followUpIntervals
              .map((row) => {
                const badgeClass =
                  row.badge === 'urgent'
                    ? 'badge-danger'
                    : row.badge === 'short'
                    ? 'badge-amber'
                    : row.badge === 'medium'
                    ? 'badge-blue'
                    : 'badge-success';
                return `
                  <tr>
                    <td><span class="badge ${badgeClass}" style="font-size:12.5px;padding:4px 10px;">${row.interval}</span></td>
                    <td>
                      <ul style="margin:0;padding-left:18px;">
                        ${row.profiles.map((p) => `<li style="margin-bottom:4px;">${p}</li>`).join('')}
                      </ul>
                    </td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card" style="border-color:var(--danger-border);background:#fefafa;" data-hy="true">
      <div class="card-title" style="color:var(--danger);">🚨 OPD Red Flags (ภาวะฉุกเฉินที่ต้องส่ง ER / จัดการทันที)</div>
      <ul style="margin:0;padding-left:20px;color:#7f1d1d;font-size:13.5px;display:flex;flex-direction:column;gap:6px;">
        ${window.AMBOSS.OPD.redFlags.map((r) => `<li>${r}</li>`).join('')}
      </ul>
    </div>
  `;

  container.querySelectorAll('#opdDisTabs .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.disease = btn.dataset.opdDis;
      container.querySelectorAll('#opdDisTabs .filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderBody();
    });
  });

  container.querySelectorAll('#opdVisitTabs .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.visitType = btn.dataset.visit;
      container.querySelectorAll('#opdVisitTabs .filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderBody();
    });
  });

  renderBody();
};
