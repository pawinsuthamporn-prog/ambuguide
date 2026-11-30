window.AMBOSS = window.AMBOSS || {};

window.AMBOSS.renderOpdGuide = function (container, initialDisease = 'dm') {
  const allDiseaseKeys = Object.keys(window.AMBOSS.OPD.diseases);
  const initialList = Array.isArray(initialDisease)
    ? initialDisease.filter((k) => allDiseaseKeys.includes(k))
    : allDiseaseKeys.includes(initialDisease)
    ? [initialDisease]
    : ['dm'];

  const state = {
    diseases: new Set(initialList.length ? initialList : ['dm']),
    visitType: 'firstDx', // 'firstDx' | 'followUp'
    checked: {}
  };

  function getSelectedDiseases() {
    return allDiseaseKeys.filter((k) => state.diseases.has(k));
  }

  function getShortCode(disKey) {
    return disKey.toUpperCase();
  }

  function buildSummaryText() {
    const selected = getSelectedDiseases();
    const visitLabel = state.visitType === 'firstDx' ? '1st Diagnosis Workup' : 'Follow-up Visit';

    if (selected.length === 0) {
      return `[OPD Checklist | ${visitLabel}]\n(เลือกโรคประจำตัว (U/D) ด้านบนเพื่อแสดงรายการตรวจ)`;
    }

    const isMulti = selected.length > 1;
    const disHeader = isMulti
      ? selected.map((k) => getShortCode(k)).join(' + ')
      : window.AMBOSS.OPD.diseases[selected[0]].label;

    const formatSection = (title, key) => {
      const pickedLines = [];
      selected.forEach((disKey) => {
        const items = window.AMBOSS.OPD.diseases[disKey][state.visitType][key];
        items.forEach((text, i) => {
          if (state.checked[`${disKey}-${state.visitType}-${key}-${i}`]) {
            const prefix = isMulti ? `[${getShortCode(disKey)}] ` : '';
            pickedLines.push(`  [x] ${prefix}${text}`);
          }
        });
      });
      if (pickedLines.length === 0) return '';
      return `${title}:\n${pickedLines.join('\n')}\n`;
    };

    const body =
      formatSection('History Taking (Hx)', 'hx') +
      formatSection('Physical Exam (PE)', 'pe') +
      formatSection('Investigations / Labs', 'labs');

    if (!body.trim()) {
      return `[OPD Checklist — ${disHeader} | ${visitLabel}]\n(ติ๊กเลือกรายการที่ตรวจ/ส่งแล็บด้านซ้ายเพื่อสร้าง Note อัตโนมัติ)`;
    }
    return `[OPD Note — ${disHeader} | ${visitLabel}]\n${body}`;
  }

  function updatePreview() {
    const pre = container.querySelector('#opdNotePreview');
    if (pre) pre.textContent = buildSummaryText();
  }

  function syncDiseaseTabs() {
    container.querySelectorAll('#opdDisTabs .opd-dis-pill').forEach((btn) => {
      const key = btn.dataset.opdDis;
      const isActive = state.diseases.has(key);
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
      const chkIcon = btn.querySelector('.pill-check');
      if (chkIcon) chkIcon.textContent = isActive ? '✓' : '+';
    });
  }

  function renderBody() {
    const selected = getSelectedDiseases();
    const isMulti = selected.length > 1;
    const bodyWrap = container.querySelector('#opdChecklistBody');

    if (selected.length === 0) {
      bodyWrap.innerHTML = `
        <div class="card opd-empty-state">
          <div style="font-size:28px;margin-bottom:8px;">🩺</div>
          <div style="font-weight:700;font-size:15px;color:var(--text);margin-bottom:6px;">
            ยังไม่ได้เลือกโรคประจำตัว (U/D)
          </div>
          <div style="font-size:13.5px;margin-bottom:14px;">
            กดเลือกโรคด้านบน (เลือกได้มากกว่า 1 โรคสำหรับผู้ป่วยที่มีหลาย U/D)
          </div>
          <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:8px;">
            <button class="btn btn-primary" id="selectAllDiseasesEmptyBtn" style="padding:7px 14px;font-size:13px;">
              เลือกทั้ง 3 โรค (DM + HTN + DLP)
            </button>
          </div>
        </div>
      `;
      bodyWrap.querySelector('#selectAllDiseasesEmptyBtn').addEventListener('click', () => {
        allDiseaseKeys.forEach((k) => state.diseases.add(k));
        syncDiseaseTabs();
        renderBody();
      });
      return;
    }

    const renderGroup = (title, icon, key) => `
      <div class="card">
        <div class="card-title">${icon} ${title}</div>
        <div>
          ${selected
            .map((disKey) => {
              const disObj = window.AMBOSS.OPD.diseases[disKey];
              const items = disObj[state.visitType][key];
              const itemsHtml = items
                .map((text, idx) => {
                  const id = `${disKey}-${state.visitType}-${key}-${idx}`;
                  const isChecked = !!state.checked[id];
                  return `
                    <label class="checklist-item ${isChecked ? 'checked' : ''}">
                      <input type="checkbox" data-chk-id="${id}" ${isChecked ? 'checked' : ''} />
                      <span>${text}</span>
                    </label>
                  `;
                })
                .join('');

              if (!isMulti) {
                return itemsHtml;
              }
              return `
                <div class="opd-group-section">
                  <div class="opd-group-badge dis-${disKey}">${disObj.label}</div>
                  ${itemsHtml}
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    bodyWrap.innerHTML = `
      <div class="grid-2" style="align-items:start;">
        <div>
          ${renderGroup('History Taking (ซักประวัติ)', '🩺', 'hx')}
          ${renderGroup('Physical Examination (ตรวจร่างกาย)', '🔍', 'pe')}
        </div>
        <div>
          ${renderGroup('Investigations & Labs (ส่งตรวจ)', '🧪', 'labs')}

          <div class="card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
              <div class="card-title" style="margin:0;">📋 OPD Note & Order Template</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                <button class="btn" id="selectAllOpdBtn" style="padding:5px 10px;font-size:12px;">ติ๊กทั้งหมด</button>
                <button class="btn btn-reset" id="deselectAllOpdBtn" style="padding:5px 10px;font-size:12px;">ล้างที่ติ๊ก</button>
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
      selected.forEach((disKey) => {
        const data = window.AMBOSS.OPD.diseases[disKey][state.visitType];
        ['hx', 'pe', 'labs'].forEach((k) => {
          data[k].forEach((_, i) => {
            state.checked[`${disKey}-${state.visitType}-${k}-${i}`] = true;
          });
        });
      });
      renderBody();
    });

    bodyWrap.querySelector('#deselectAllOpdBtn').addEventListener('click', () => {
      selected.forEach((disKey) => {
        const data = window.AMBOSS.OPD.diseases[disKey][state.visitType];
        ['hx', 'pe', 'labs'].forEach((k) => {
          data[k].forEach((_, i) => {
            delete state.checked[`${disKey}-${state.visitType}-${k}-${i}`];
          });
        });
      });
      renderBody();
      window.AMBOSS.showToast('ล้างรายการที่ติ๊กทั้งหมดแล้ว');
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
      <p class="hero-sub">แนวทางซักประวัติ ตรวจร่างกาย ส่งตรวจทางห้องปฏิบัติการ สำหรับทั้งผู้ป่วยวินิจฉัยครั้งแรก (1st Dx) และนัดติดตาม (Follow-up) รองรับการเลือกหลายโรคประจำตัว (U/D) พร้อมกัน</p>
    </div>

    <div class="card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
      <div class="pill-row" id="opdDisTabs" style="align-items:center;">
        <span class="opd-control-label">U/D (เลือกได้หลายโรค):</span>
        ${allDiseaseKeys
          .map((key) => {
            const isActive = state.diseases.has(key);
            return `<button class="filter-pill opd-dis-pill ${isActive ? 'active' : ''}" data-opd-dis="${key}" aria-pressed="${isActive}"><span class="pill-check">${isActive ? '✓' : '+'}</span> ${window.AMBOSS.OPD.diseases[key].label}</button>`;
          })
          .join('')}
        <button class="filter-pill" id="selectAllUdBtn" title="เลือกครบทั้ง 3 โรค">เลือกทั้งหมด</button>
      </div>
      <div class="pill-row" id="opdVisitTabs" style="align-items:center;">
        <button class="filter-pill active" data-visit="firstDx">🆕 1st Diagnosis (วินิจฉัยใหม่)</button>
        <button class="filter-pill" data-visit="followUp">🔄 Follow-up (นัดติดตาม)</button>
        <button class="filter-pill btn-reset" id="resetOpdAllBtn" title="ล้างโรคที่เลือกและรายการที่ติ๊กทั้งหมด">↺ Reset</button>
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

  container.querySelectorAll('#opdDisTabs .opd-dis-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.opdDis;
      if (state.diseases.has(key)) {
        state.diseases.delete(key);
      } else {
        state.diseases.add(key);
      }
      syncDiseaseTabs();
      renderBody();
    });
  });

  container.querySelector('#selectAllUdBtn').addEventListener('click', () => {
    allDiseaseKeys.forEach((k) => state.diseases.add(k));
    syncDiseaseTabs();
    renderBody();
  });

  container.querySelector('#resetOpdAllBtn').addEventListener('click', () => {
    state.diseases.clear();
    state.checked = {};
    syncDiseaseTabs();
    renderBody();
    window.AMBOSS.showToast('รีเซ็ต U/D และรายการที่ติ๊กทั้งหมดแล้ว');
  });

  container.querySelectorAll('#opdVisitTabs .filter-pill[data-visit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.visitType = btn.dataset.visit;
      container.querySelectorAll('#opdVisitTabs .filter-pill[data-visit]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderBody();
    });
  });

  renderBody();
};
