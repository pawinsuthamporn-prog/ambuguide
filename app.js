(function () {
  window.AMBOSS = window.AMBOSS || {};

  const state = {
    route: 'home', // 'home' | 'dm' | 'htn' | 'dlp' | 'drugs' | 'opd' | 'calculators'
    diseaseTab: 'overview', // 'overview' | 'dx' | 'flowchart' | 'start' | 'goals'
    drugInitDisease: 'ALL',
    opdInitDisease: 'dm'
  };

  const mainContent = document.getElementById('mainContent');
  const breadcrumb = document.getElementById('topbarBreadcrumb');
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const hyToggle = document.getElementById('highYieldToggle');
  const searchModal = document.getElementById('searchModal');
  const searchInput = document.getElementById('globalSearchInput');
  const searchResults = document.getElementById('globalSearchResults');
  const toastEl = document.getElementById('toast');

  window.AMBOSS.showToast = function (msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(window.AMBOSS._toastTimer);
    window.AMBOSS._toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2400);
  };

  function closeMobileSidebar() {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('open');
  }

  function navigate(route, opts = {}) {
    state.route = route;
    if (opts.tab) state.diseaseTab = opts.tab;
    else if (['dm', 'htn', 'dlp'].includes(route)) state.diseaseTab = 'overview';
    if (opts.drugDisease) state.drugInitDisease = opts.drugDisease;
    if (opts.opdDisease) state.opdInitDisease = opts.opdDisease;

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.route === route);
    });

    closeMobileSidebar();
    renderCurrentRoute();
    window.scrollTo(0, 0);
  }

  function renderHome() {
    breadcrumb.textContent = 'Clinical Library · Overview';
    const diseases = [window.AMBOSS.DM, window.AMBOSS.HTN, window.AMBOSS.DLP];

    mainContent.innerHTML = `
      <div class="hero-card" style="--hero-accent:#0f766e;">
        <div class="hero-top">
          <div>
            <div class="hero-kicker">THAI AMBULATORY MEDICINE REFERENCE</div>
            <h1 class="hero-title">คลังแนวทางเวชปฏิบัติ OPD (DM · HTN · DLP)</h1>
            <p class="hero-sub">คู่มือเวชปฏิบัติผู้ป่วยนอกสำหรับแพทย์และนักศึกษาแพทย์ไทย รวบรวมเกณฑ์วินิจฉัย Interactive Flowchart, เกณฑ์เริ่มยา, เป้าหมายการรักษา, บัญชียาหลักฯ, OPD Checklist และตัวคำนวณสำคัญไว้ในที่เดียว</p>
            <div class="hero-ref">📚 อ้างอิง: Thai DM CPG 2566 · Thai HTN 2567 · RCPT DLP 2567 + ADA/ESC ล่าสุด</div>
          </div>
          <div class="hero-actions">
            <button class="btn btn-primary" data-go="opd">📋 เปิด OPD Checklist</button>
            <button class="btn" data-go="calculators">🧮 Thai CV Risk / eGFR</button>
          </div>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:20px;">
        ${diseases
          .map(
            (d) => `
          <div class="disease-overview-card" data-go="${d.id}" style="border-top:4px solid ${d.accent};">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge ${d.id === 'dm' ? 'badge-teal' : d.id === 'htn' ? 'badge-blue' : 'badge-amber'}">${d.code}</span>
              <span style="font-size:12px;color:var(--text-muted);">เปิดอ่าน →</span>
            </div>
            <div>
              <h2 style="margin:0;font-size:18px;">${d.title}</h2>
              <div style="font-size:13px;color:var(--text-muted);">${d.thaiTitle}</div>
            </div>
            <p style="margin:0;font-size:13px;color:var(--text-secondary);">${d.summary.slice(0, 128)}...</p>
            <div style="margin-top:auto;padding-top:10px;border-top:1px solid var(--border);font-size:12px;color:var(--text-muted);">
              ⚡ ${d.highYieldPearls[0]}
            </div>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="card" data-hy="true">
        <div class="card-title">⚡ At-a-Glance: เกณฑ์ Dx & เป้าหมายหลัก (Thai Guidelines ล่าสุด)</div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>โรค</th>
                <th>เกณฑ์วินิจฉัยหลัก (Dx)</th>
                <th>เป้าหมายมาตรฐาน (End Goals)</th>
                <th>First-Line ที่พบบ่อยในไทย</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>DM (2566)</strong></td>
                <td>FPG ≥ 126 | A1C ≥ 6.5% | 2h-OGTT ≥ 200 | RPG ≥ 200 + อาการ</td>
                <td><strong>A1C &lt; 7.0%</strong> (FPG 80–130) | สูงอายุแข็งแรง 7.0–7.5% | เปราะบาง &lt; 8.0%</td>
                <td>Metformin ± SGLT2i / GLP-1 RA (ถ้ามี ASCVD/HF/CKD)</td>
              </tr>
              <tr>
                <td><strong>HTN (2567)</strong></td>
                <td>Office BP ≥ 140/90 (≥ 2 ครั้ง) หรือ HBPM ≥ 135/85</td>
                <td>อายุ 18–65 ปี: <strong>&lt; 130/80</strong> | อายุ &gt; 65 ปี: <strong>&lt; 140/90</strong></td>
                <td>Dual SPC (A+C หรือ A+D): Enalapril/Losartan + Amlodipine หรือ HCTZ</td>
              </tr>
              <tr>
                <td><strong>DLP (2567)</strong></td>
                <td>Fasting Lipid Profile + แบ่งกลุ่มเสี่ยง ASCVD / Thai CV Risk</td>
                <td>Very High Risk <strong>&lt; 55</strong> | High Risk / DM <strong>&lt; 70</strong> | CKD / Thai CV ≥ 10% <strong>&lt; 100</strong></td>
                <td>High/Mod-Intensity Statin (Atorvastatin / Rosuvastatin) → + Ezetimibe</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-3">
        <div class="disease-overview-card" data-go="drugs">
          <div class="card-title" style="margin:0;">💊 Drug Directory</div>
          <p style="margin:0;font-size:13px;color:var(--text-secondary);">ขนาดยา Initial/Max, การปรับยาตาม eGFR, ผลข้างเคียง, ข้อห้ามใช้ และสถานะบัญชียาหลักฯ พร้อมตัวกรองตามโรคร่วม</p>
        </div>
        <div class="disease-overview-card" data-go="opd">
          <div class="card-title" style="margin:0;">📋 OPD Guide & Checklist</div>
          <p style="margin:0;font-size:13px;color:var(--text-secondary);">เช็กลิสต์ Hx / PE / Lab สำหรับ 1st Dx และ Follow-up พร้อมปุ่ม Copy Note และตารางระยะเวลานัดตรวจ</p>
        </div>
        <div class="disease-overview-card" data-go="calculators">
          <div class="card-title" style="margin:0;">🧮 Clinical Calculators</div>
          <p style="margin:0;font-size:13px;color:var(--text-secondary);">คำนวณ Thai CV Risk Score (Lab/Non-Lab), CKD-EPI 2021 eGFR + เช็กความปลอดภัยยา, BMI เอเชีย และ Non-HDL-C</p>
        </div>
        <div class="disease-overview-card" data-go="vaccines">
          <div class="card-title" style="margin:0;">💉 Adult Vaccines (2569)</div>
          <p style="margin:0;font-size:13px;color:var(--text-secondary);">ตารางวัคซีนผู้ใหญ่และผู้สูงอายุ IDTHAI 2569 แยกตามช่วงอายุ โรคประจำตัว (DM/หัวใจ/ไต) หญิงตั้งครรภ์ พร้อมภาพตารางฉบับเต็ม</p>
        </div>
      </div>
    `;

    mainContent.querySelectorAll('[data-go]').forEach((el) => {
      el.addEventListener('click', () => navigate(el.dataset.go));
    });
  }

  function renderDisease(disease) {
    breadcrumb.textContent = `Clinical Library · ${disease.code} (${disease.thaiTitle})`;

    const tabs = [
      { id: 'overview', label: '⚡ Overview & High-Yield' },
      { id: 'dx', label: '1. Diagnosis (เกณฑ์ Dx)' },
      { id: 'flowchart', label: '2. Flowchart' },
      { id: 'start', label: '3. When to Start Meds' },
      { id: 'goals', label: '4. End Goals (เป้าหมาย)' },
      { id: 'lifestyle', label: '5. Lifestyle & Advise' }
    ];

    mainContent.innerHTML = `
      <div class="hero-card" style="--hero-accent:${disease.accent};">
        <div class="hero-top">
          <div>
            <div class="hero-kicker">${disease.code} · AMBULATORY GUIDELINE</div>
            <h1 class="hero-title">${disease.title} <span style="font-weight:500;font-size:19px;color:var(--text-secondary);">(${disease.thaiTitle})</span></h1>
            <p class="hero-sub">${disease.summary}</p>
            <div class="hero-ref">📘 ${disease.guidelineRef}</div>
          </div>
          <div class="hero-actions">
            <button class="btn" id="jumpDrugsBtn">💊 ดูยา ${disease.code}</button>
            <button class="btn btn-primary" id="jumpOpdBtn">📋 OPD Checklist ${disease.code}</button>
          </div>
        </div>
      </div>

      <div class="section-tabs" id="diseaseSectionTabs">
        ${tabs
          .map(
            (t) =>
              `<button class="tab-btn ${state.diseaseTab === t.id ? 'active' : ''}" data-tab="${t.id}">${t.label}</button>`
          )
          .join('')}
      </div>

      <div id="diseaseTabBody"></div>
    `;

    mainContent.querySelector('#jumpDrugsBtn').addEventListener('click', () => {
      navigate('drugs', { drugDisease: disease.code });
    });
    mainContent.querySelector('#jumpOpdBtn').addEventListener('click', () => {
      navigate('opd', { opdDisease: disease.id });
    });

    mainContent.querySelectorAll('#diseaseSectionTabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.diseaseTab = btn.dataset.tab;
        mainContent.querySelectorAll('#diseaseSectionTabs .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderDiseaseTab(disease);
      });
    });

    renderDiseaseTab(disease);
  }

  function renderDiseaseTab(disease) {
    const body = document.getElementById('diseaseTabBody');

    if (state.diseaseTab === 'overview') {
      body.innerHTML = `
        <div class="card">
          <div class="card-title">⚡ High-Yield Clinical Pearls — ${disease.code}</div>
          <ul class="pearl-list">
            ${disease.highYieldPearls
              .map(
                (p) => `
              <li class="pearl-item" data-hy="true">
                <span style="font-size:16px;">💡</span>
                <span>${p}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
        <div class="grid-2">
          <div class="card">
            <div class="card-title">🎯 เป้าหมายสำคัญ (Quick Targets)</div>
            ${disease.endGoals
              .slice(0, 3)
              .map(
                (g) => `
              <div style="padding:10px 0;border-bottom:1px solid var(--border);font-size:13.5px;" data-hy="${g.highYield}">
                <div style="font-weight:700;">${g.group}</div>
                <div style="color:var(--teal);font-weight:700;margin-top:2px;">${g.a1c} <span style="color:var(--text-secondary);font-weight:500;">· ${g.fpg}</span></div>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="card">
            <div class="card-title">🚀 เกณฑ์เริ่มยาหลัก (Quick Start)</div>
            ${disease.whenToStart
              .slice(0, 3)
              .map(
                (w) => `
              <div style="padding:10px 0;border-bottom:1px solid var(--border);font-size:13.5px;" data-hy="${w.highYield}">
                <div style="font-weight:700;">${w.scenario}</div>
                <div style="color:var(--text-secondary);margin-top:2px;">${w.action}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `;
      return;
    }

    if (state.diseaseTab === 'dx') {
      const col2 = disease.id === 'dm' ? 'Normal' : disease.id === 'htn' ? 'Normal / Elevated' : 'Optimal';
      const col3 = disease.id === 'dm' ? 'Prediabetes' : disease.id === 'htn' ? 'BP at Risk / ABPM' : 'Borderline / Secondary';
      const col4 = disease.id === 'dm' ? 'Diabetes (Dx)' : disease.id === 'htn' ? 'Hypertension (Dx)' : 'High / Critical';

      body.innerHTML = `
        <div class="card">
          <div class="card-title">🔬 เกณฑ์และวิธีการวินิจฉัย — ${disease.code}</div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>การตรวจ / หมวดหมู่</th>
                  <th>${col2}</th>
                  <th>${col3}</th>
                  <th>${col4}</th>
                  <th>หมายเหตุทางคลินิก</th>
                </tr>
              </thead>
              <tbody>
                ${disease.diagnosis.criteria
                  .map(
                    (c) => `
                  <tr data-hy="${c.highYield}">
                    <td><strong>${c.test}</strong></td>
                    <td>${c.normal}</td>
                    <td>${c.prediabetes}</td>
                    <td><strong style="color:${disease.accent};">${c.diabetes}</strong></td>
                    <td style="font-size:13px;color:var(--text-secondary);">${c.note}</td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-title">📌 หลักการยืนยันการวินิจฉัย & ข้อควรระวังในไทย</div>
          <ul style="margin:0;padding-left:20px;font-size:13.5px;display:flex;flex-direction:column;gap:8px;">
            ${disease.diagnosis.confirmationRules.map((r) => `<li>${r}</li>`).join('')}
          </ul>
        </div>
      `;
      return;
    }

    if (state.diseaseTab === 'flowchart') {
      window.AMBOSS.renderFlowchart(body, disease);
      return;
    }

    if (state.diseaseTab === 'start') {
      body.innerHTML = `
        <div class="card">
          <div class="card-title">💊 When to Start Medication — ${disease.code}</div>
          ${disease.whenToStart
            .map(
              (item) => `
            <div class="scenario-card" data-hy="${item.highYield}">
              <div class="scenario-header">
                <div class="scenario-title">${item.scenario}</div>
                <span class="badge badge-teal">${item.tag}</span>
              </div>
              <div class="scenario-action">→ ${item.action}</div>
            </div>
          `
            )
            .join('')}
        </div>
      `;
      return;
    }

    if (state.diseaseTab === 'goals') {
      const h1 = disease.id === 'dm' ? 'HbA1c Target' : disease.id === 'htn' ? 'Target BP' : 'Target LDL-C';
      const h2 = disease.id === 'dm' ? 'FPG Target' : disease.id === 'htn' ? 'Optimal Range' : 'Reduction / Condition';
      const h3 = disease.id === 'dm' ? '2-hr PPG / Other' : disease.id === 'htn' ? 'Safety Floor / Caution' : 'Non-HDL-C / Note';

      body.innerHTML = `
        <div class="card">
          <div class="card-title">🎯 Treatment End Goals — ${disease.code}</div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>กลุ่มผู้ป่วย</th>
                  <th>${h1}</th>
                  <th>${h2}</th>
                  <th>${h3}</th>
                  <th>คำอธิบายเพิ่มเติม</th>
                </tr>
              </thead>
              <tbody>
                ${disease.endGoals
                  .map(
                    (g) => `
                  <tr data-hy="${g.highYield}">
                    <td><strong>${g.group}</strong></td>
                    <td><strong style="color:${disease.accent};">${g.a1c}</strong></td>
                    <td>${g.fpg}</td>
                    <td>${g.ppg}</td>
                    <td style="font-size:13px;color:var(--text-secondary);">${g.note}</td>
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

    if (state.diseaseTab === 'lifestyle') {
      const lsm = disease.lifestyleModification;
      const advise = disease.patientAdvise || [];

      body.innerHTML = `
        ${
          lsm
            ? `
          <div class="card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
              <div class="card-title" style="margin:0;">🥗 Lifestyle Modification (การปรับเปลี่ยนพฤติกรรมตาม Guideline) — ${disease.code}</div>
            </div>
            <p style="margin:0 0 16px;font-size:13px;color:var(--text-muted);">📘 ${lsm.guidelineNote}</p>
            <div class="lsm-grid">
              ${lsm.pillars
                .map(
                  (p) => `
                <div class="lsm-card" data-hy="true">
                  <div class="lsm-card-header">
                    <span class="lsm-icon">${p.icon}</span>
                    <div>
                      <div class="lsm-title">${p.category}</div>
                      <div class="lsm-target">${p.target}</div>
                    </div>
                  </div>
                  <ul class="lsm-bullets">
                    ${p.bullets.map((b) => `<li>${b}</li>`).join('')}
                  </ul>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `
            : ''
        }

        ${
          advise.length
            ? `
          <div class="card">
            <div class="card-title">🗣️ แนวทางการให้คำแนะนำผู้ป่วย (Patient Counseling / Advise) — ${disease.code}</div>
            <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-secondary);">ประเด็นสำคัญสำหรับสื่อสารกับผู้ป่วยและญาติหน้างาน OPD</p>
            <div class="lsm-grid">
              ${advise
                .map(
                  (a) => `
                <div class="advise-card" data-hy="true">
                  <div class="advise-title"><span>${a.icon}</span> <span>${a.topic}</span></div>
                  <ul class="lsm-bullets">
                    ${a.bullets.map((b) => `<li>${b}</li>`).join('')}
                  </ul>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `
            : ''
        }
      `;
    }
  }

  function renderCurrentRoute() {
    if (state.route === 'home') return renderHome();
    if (state.route === 'dm') return renderDisease(window.AMBOSS.DM);
    if (state.route === 'htn') return renderDisease(window.AMBOSS.HTN);
    if (state.route === 'dlp') return renderDisease(window.AMBOSS.DLP);
    if (state.route === 'drugs') {
      breadcrumb.textContent = 'OPD Toolkit · Drug Directory';
      return window.AMBOSS.renderDrugDirectory(mainContent, state.drugInitDisease);
    }
    if (state.route === 'opd') {
      breadcrumb.textContent = 'OPD Toolkit · OPD Guide & Checklist';
      return window.AMBOSS.renderOpdGuide(mainContent, state.opdInitDisease);
    }
    if (state.route === 'calculators') {
      breadcrumb.textContent = 'OPD Toolkit · Clinical Calculators';
      return window.AMBOSS.renderCalculators(mainContent);
    }
    if (state.route === 'vaccines') {
      breadcrumb.textContent = 'OPD Toolkit · Adult Vaccines (IDTHAI 2569)';
      return window.AMBOSS.renderVaccines(mainContent);
    }
  }

  // ==================== GLOBAL SEARCH (CMD+K) ====================
  function buildSearchIndex() {
    const items = [];
    [window.AMBOSS.DM, window.AMBOSS.HTN, window.AMBOSS.DLP].forEach((d) => {
      items.push({
        title: `${d.code} — ${d.title} (${d.thaiTitle})`,
        sub: 'Overview & High-Yield Pearls',
        badge: d.code,
        keywords: `${d.code} ${d.title} ${d.thaiTitle} ${d.highYieldPearls.join(' ')}`,
        action: () => navigate(d.id, { tab: 'overview' })
      });
      items.push({
        title: `${d.code} · เกณฑ์วินิจฉัย (Diagnosis)`,
        sub: d.diagnosis.criteria.map((c) => c.test).join(', '),
        badge: 'Dx',
        keywords: `${d.code} dx diagnosis เกณฑ์วินิจฉัย ${d.diagnosis.criteria.map((c) => c.test + ' ' + c.diabetes).join(' ')}`,
        action: () => navigate(d.id, { tab: 'dx' })
      });
      items.push({
        title: `${d.code} · Interactive Flowchart`,
        sub: 'แนวทางการรักษาแบบ Stepwise',
        badge: 'Flowchart',
        keywords: `${d.code} flowchart algorithm แนวทางรักษา`,
        action: () => navigate(d.id, { tab: 'flowchart' })
      });
      items.push({
        title: `${d.code} · เป้าหมายการรักษา (End Goals)`,
        sub: d.endGoals.map((g) => g.a1c).slice(0, 3).join(' | '),
        badge: 'Target',
        keywords: `${d.code} target goal เป้าหมาย ${d.endGoals.map((g) => g.group + ' ' + g.a1c).join(' ')}`,
        action: () => navigate(d.id, { tab: 'goals' })
      });
    });

    window.AMBOSS.DRUGS.forEach((drug) => {
      items.push({
        title: `${drug.name} (${drug.drugClass})`,
        sub: `${drug.initialDose} · ${drug.nlem}`,
        badge: `ยา ${drug.disease}`,
        keywords: `${drug.name} ${drug.brandThai} ${drug.drugClass} ${drug.disease} ${drug.sideEffects.join(' ')} ${drug.contraindications.join(' ')} ${drug.pearls}`,
        action: () => {
          navigate('drugs', { drugDisease: drug.disease });
          setTimeout(() => {
            const inp = document.getElementById('drugSearchInput');
            if (inp) {
              inp.value = drug.name.split(' ')[0];
              inp.dispatchEvent(new Event('input'));
            }
          }, 50);
        }
      });
    });

    items.push(
      {
        title: 'OPD Guide & Interactive Checklist (1st Dx / Follow-up)',
        sub: 'ซักประวัติ ตรวจร่างกาย ส่งแล็บ และระยะเวลานัดตรวจ',
        badge: 'OPD',
        keywords: 'opd checklist history pe lab นัดตรวจ follow up 1st dx',
        action: () => navigate('opd')
      },
      {
        title: 'Clinical Calculators (Thai CV Risk, eGFR, BMI, Non-HDL)',
        sub: 'คำนวณความเสี่ยง 10 ปี, CKD-EPI 2021, เช็กขนาดยาใน CKD',
        badge: 'Calc',
        keywords: 'calculator thai cv risk egfr ckd bmi non-hdl ldl friedewald',
        action: () => navigate('calculators')
      }
    );

    return items;
  }

  const searchIndex = buildSearchIndex();

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = q
      ? searchIndex.filter((it) => (it.title + ' ' + it.sub + ' ' + it.keywords).toLowerCase().includes(q)).slice(0, 12)
      : searchIndex.slice(0, 8);

    if (matches.length === 0) {
      searchResults.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13.5px;">ไม่พบผลลัพธ์สำหรับ "${query}"</div>`;
      return;
    }

    searchResults.innerHTML = matches
      .map(
        (m, idx) => `
      <button class="search-result-item" data-sr-idx="${idx}">
        <div>
          <div style="font-weight:600;font-size:14px;color:var(--text);">${m.title}</div>
          <div style="font-size:12px;color:var(--text-muted);">${m.sub}</div>
        </div>
        <span class="badge badge-slate">${m.badge}</span>
      </button>
    `
      )
      .join('');

    searchResults.querySelectorAll('.search-result-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = matches[Number(btn.dataset.srIdx)];
        closeSearchModal();
        item.action();
      });
    });
  }

  function openSearchModal() {
    searchModal.classList.remove('hidden');
    searchInput.value = '';
    renderSearchResults('');
    setTimeout(() => searchInput.focus(), 30);
  }

  function closeSearchModal() {
    searchModal.classList.add('hidden');
  }

  // ==================== EVENT LISTENERS ====================
  document.querySelectorAll('.nav-item, .brand').forEach((el) => {
    el.addEventListener('click', () => {
      if (el.dataset.route) navigate(el.dataset.route);
    });
  });

  document.getElementById('openSidebarBtn').addEventListener('click', () => {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('open');
  });
  document.getElementById('closeSidebarBtn').addEventListener('click', closeMobileSidebar);
  sidebarOverlay.addEventListener('click', closeMobileSidebar);

  document.getElementById('openSearchBtn').addEventListener('click', openSearchModal);
  document.getElementById('closeSearchBtn').addEventListener('click', closeSearchModal);
  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearchModal();
  });
  searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    } else if (e.key === 'Escape' && !searchModal.classList.contains('hidden')) {
      closeSearchModal();
    }
  });

  // High-Yield Mode persistence
  const savedHy = localStorage.getItem('amboss_thai_hy') === '1';
  hyToggle.checked = savedHy;
  document.body.classList.toggle('high-yield-mode', savedHy);
  hyToggle.addEventListener('change', () => {
    document.body.classList.toggle('high-yield-mode', hyToggle.checked);
    localStorage.setItem('amboss_thai_hy', hyToggle.checked ? '1' : '0');
    window.AMBOSS.showToast(hyToggle.checked ? 'เปิด High-Yield Mode แล้ว' : 'ปิด High-Yield Mode แล้ว');
  });

  // Initial Render
  renderCurrentRoute();
})();
