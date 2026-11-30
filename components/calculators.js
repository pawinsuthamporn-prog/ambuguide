window.AMBOSS = window.AMBOSS || {};

window.AMBOSS.renderCalculators = function (container) {
  container.innerHTML = `
    <div class="hero-card" style="--hero-accent:#4f46e5;">
      <div class="hero-kicker">POINT-OF-CARE TOOLS</div>
      <h1 class="hero-title">Clinical Calculators · Thai OPD</h1>
      <p class="hero-sub">เครื่องมือคำนวณที่ใช้บ่อยในคลินิกอายุรกรรมผู้ป่วยนอก: Thai CV Risk Score, CKD-EPI 2021 eGFR พร้อมเช็กความปลอดภัยยา, BMI เกณฑ์เอเชีย และ Non-HDL-C</p>
    </div>

    <div class="grid-2" style="align-items:start;">
      <!-- 1. Thai CV Risk Score -->
      <div class="card">
        <div class="card-title">❤️ Thai CV Risk Score (10-Year Risk)</div>
        <p style="margin:0 0 12px;font-size:12.5px;color:var(--text-muted);">
          ประเมินความเสี่ยงโรคหัวใจและหลอดเลือดใน 10 ปีข้างหน้า (Rama-EGAT Score) สำหรับ Primary Prevention อายุ 35–70 ปี
        </p>
        <div class="calc-form">
          <div class="form-group">
            <label>รูปแบบการคำนวณ</label>
            <select id="cvMode">
              <option value="lab">มีผลเลือด (Total Cholesterol)</option>
              <option value="nonlab">ไม่มีผลเลือด (ใช้รอบเอว/ส่วนสูง)</option>
            </select>
          </div>
          <div class="form-group">
            <label>เพศ (Sex)</label>
            <select id="cvSex">
              <option value="1">ชาย (Male)</option>
              <option value="0">หญิง (Female)</option>
            </select>
          </div>
          <div class="form-group">
            <label>อายุ (ปี, 35–70)</label>
            <input id="cvAge" type="number" value="55" min="20" max="90" />
          </div>
          <div class="form-group">
            <label>Systolic BP (mmHg)</label>
            <input id="cvSbp" type="number" value="142" min="80" max="240" />
          </div>
          <div class="form-group">
            <label>เป็นเบาหวาน (DM)</label>
            <select id="cvDm">
              <option value="0">ไม่เป็น</option>
              <option value="1">เป็นเบาหวาน</option>
            </select>
          </div>
          <div class="form-group">
            <label>สูบบุหรี่ (Smoking)</label>
            <select id="cvSmoke">
              <option value="0">ไม่สูบ</option>
              <option value="1">สูบบุหรี่</option>
            </select>
          </div>
          <div class="form-group" id="cvTcWrap">
            <label>Total Cholesterol (mg/dL)</label>
            <input id="cvTc" type="number" value="220" min="100" max="500" />
          </div>
          <div class="form-group hidden" id="cvWaistWrap">
            <label>รอบเอว (ซม.) / ส่วนสูง (ซม.)</label>
            <div style="display:flex;gap:6px;">
              <input id="cvWaist" type="number" value="90" placeholder="เอว" style="width:50%;" />
              <input id="cvHeight" type="number" value="165" placeholder="สูง" style="width:50%;" />
            </div>
          </div>
        </div>
        <div id="cvResult" class="calc-result"></div>
      </div>

      <!-- 2. CKD-EPI 2021 eGFR + Drug Safety -->
      <div class="card">
        <div class="card-title">🫘 CKD-EPI 2021 eGFR + Drug Safety Check</div>
        <p style="margin:0 0 12px;font-size:12.5px;color:var(--text-muted);">
          คำนวณ eGFR (สูตร 2021 race-free) พร้อมแจ้งเตือนความปลอดภัยของยา DM / HTN / DLP ที่ต้องปรับตามไต
        </p>
        <div class="calc-form">
          <div class="form-group">
            <label>เพศ (Sex)</label>
            <select id="egfrSex">
              <option value="M">ชาย (Male)</option>
              <option value="F">หญิง (Female)</option>
            </select>
          </div>
          <div class="form-group">
            <label>อายุ (ปี)</label>
            <input id="egfrAge" type="number" value="62" min="18" max="100" />
          </div>
          <div class="form-group" style="grid-column:1/-1;">
            <label>Serum Creatinine (mg/dL)</label>
            <input id="egfrCr" type="number" step="0.01" value="1.25" min="0.2" max="15" />
          </div>
        </div>
        <div id="egfrResult" class="calc-result"></div>
      </div>

      <!-- 3. BMI (Asian Cutoff) & Waist -->
      <div class="card">
        <div class="card-title">⚖️ BMI (เกณฑ์คนเอเชีย/ไทย) & รอบเอว</div>
        <div class="calc-form">
          <div class="form-group">
            <label>น้ำหนัก (kg)</label>
            <input id="bmiWeight" type="number" step="0.1" value="72" />
          </div>
          <div class="form-group">
            <label>ส่วนสูง (cm)</label>
            <input id="bmiHeight" type="number" step="0.1" value="165" />
          </div>
          <div class="form-group">
            <label>รอบเอว (cm)</label>
            <input id="bmiWaist" type="number" step="0.5" value="92" />
          </div>
          <div class="form-group">
            <label>เพศ (ประเมินอ้วนลงพุง)</label>
            <select id="bmiSex">
              <option value="M">ชาย (เกณฑ์ < 90 ซม.)</option>
              <option value="F">หญิง (เกณฑ์ < 80 ซม.)</option>
            </select>
          </div>
        </div>
        <div id="bmiResult" class="calc-result"></div>
      </div>

      <!-- 4. Lipid Helper: Non-HDL & Friedewald LDL -->
      <div class="card">
        <div class="card-title">🧪 Lipid Helper (Non-HDL-C & Friedewald LDL)</div>
        <div class="calc-form">
          <div class="form-group">
            <label>Total Cholesterol (mg/dL)</label>
            <input id="lipTc" type="number" value="230" />
          </div>
          <div class="form-group">
            <label>HDL-C (mg/dL)</label>
            <input id="lipHdl" type="number" value="45" />
          </div>
          <div class="form-group" style="grid-column:1/-1;">
            <label>Triglycerides (mg/dL)</label>
            <input id="lipTg" type="number" value="180" />
          </div>
        </div>
        <div id="lipResult" class="calc-result"></div>
      </div>
    </div>
  `;

  // ---- 1. Thai CV Risk Logic (Official Rama-EGAT formula) ----
  function calcThaiCV() {
    const mode = container.querySelector('#cvMode').value;
    const sex = Number(container.querySelector('#cvSex').value);
    const age = Number(container.querySelector('#cvAge').value) || 50;
    const sbp = Number(container.querySelector('#cvSbp').value) || 120;
    const dm = Number(container.querySelector('#cvDm').value);
    const smoke = Number(container.querySelector('#cvSmoke').value);

    container.querySelector('#cvTcWrap').classList.toggle('hidden', mode !== 'lab');
    container.querySelector('#cvWaistWrap').classList.toggle('hidden', mode !== 'nonlab');

    let fullScore;
    if (mode === 'lab') {
      const tc = Number(container.querySelector('#cvTc').value) || 200;
      fullScore = 0.08183 * age + 0.39499 * sex + 0.02084 * sbp + 0.69974 * dm + 0.00212 * tc + 0.41916 * smoke;
    } else {
      const waist = Number(container.querySelector('#cvWaist').value) || 85;
      const height = Number(container.querySelector('#cvHeight').value) || 165;
      const whr = waist / height;
      fullScore = 0.079 * age + 0.128 * sex + 0.019350987 * sbp + 0.58454 * dm + 3.512566 * whr + 0.459 * smoke;
    }

    const baseSurvival = mode === 'lab' ? 0.964588 : 0.978296;
    const meanScore = mode === 'lab' ? 7.04423 : 7.720484;
    const riskPct = Math.min(99.9, Math.max(0.1, (1 - Math.pow(baseSurvival, Math.exp(fullScore - meanScore))) * 100));

    let tier = 'Low Risk (< 10%)';
    let badge = 'badge-success';
    let rec = 'เน้น Lifestyle modification — ยังไม่จำเป็นต้องเริ่ม Statin (ยกเว้น LDL ≥ 190 หรือมี DM/CKD/ASCVD)';
    if (riskPct >= 20) {
      tier = 'High Risk (≥ 20%)';
      badge = 'badge-danger';
      rec = 'แนะนำเริ่ม Moderate–High Intensity Statin ทันที เป้าหมาย LDL-C < 100 mg/dL (หรือ < 70 หากมี DM) + คุม BP เข้มงวด';
    } else if (riskPct >= 10) {
      tier = 'Intermediate Risk (10–19.9%)';
      badge = 'badge-amber';
      rec = 'ตาม RCPT 2567: พิจารณาเริ่ม Moderate-Intensity Statin ร่วมกับปรับพฤติกรรม เป้าหมาย LDL-C < 100 mg/dL หรือลด ≥ 30%';
    }

    container.querySelector('#cvResult').innerHTML = `
      <div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div class="calc-big-num">${riskPct.toFixed(1)}%</div>
        <span class="badge ${badge}">${tier}</span>
      </div>
      <div style="font-size:13px;color:var(--text-secondary);margin-top:8px;"><strong>คำแนะนำ (RCPT 2567):</strong> ${rec}</div>
    `;
  }

  // ---- 2. CKD-EPI 2021 eGFR Logic ----
  function calcEgfr() {
    const sex = container.querySelector('#egfrSex').value;
    const age = Number(container.querySelector('#egfrAge').value) || 50;
    const scr = Number(container.querySelector('#egfrCr').value) || 1.0;

    const kappa = sex === 'F' ? 0.7 : 0.9;
    const alpha = sex === 'F' ? -0.241 : -0.302;
    const sexFactor = sex === 'F' ? 1.012 : 1.0;
    const ratio = scr / kappa;
    const egfr = 142 * Math.pow(Math.min(ratio, 1), alpha) * Math.pow(Math.max(ratio, 1), -1.2) * Math.pow(0.9938, age) * sexFactor;

    let stage = 'G1 (≥ 90 · ปกติหรือสูง)';
    let badge = 'badge-success';
    if (egfr < 15) { stage = 'G5 (< 15 · Kidney Failure)'; badge = 'badge-danger'; }
    else if (egfr < 30) { stage = 'G4 (15–29 · Severely decreased)'; badge = 'badge-danger'; }
    else if (egfr < 45) { stage = 'G3b (30–44 · Mod-to-Severe)'; badge = 'badge-amber'; }
    else if (egfr < 60) { stage = 'G3a (45–59 · Mild-to-Mod)'; badge = 'badge-amber'; }
    else if (egfr < 90) { stage = 'G2 (60–89 · Mildly decreased)'; badge = 'badge-blue'; }

    const flags = [];
    if (egfr < 30) {
      flags.push('🔴 Metformin: ห้ามใช้ (CI)');
      flags.push('🔴 Fenofibrate / Spironolactone: ห้ามใช้');
      flags.push('🟠 Rosuvastatin: เริ่ม 5 mg ห้ามเกิน 10 mg/day (Atorvastatin ปลอดภัยกว่า)');
      flags.push(egfr >= 20 ? '🟢 SGLT2i: ยังเริ่มได้เพื่อชะลอไต (eGFR ≥ 20)' : '🟠 SGLT2i: ไม่แนะนำเริ่มใหม่เมื่อ eGFR < 20');
    } else if (egfr < 45) {
      flags.push('🟠 Metformin: ลดขนาด Max 1,000 mg/day (ไม่เริ่มใหม่)');
      flags.push('🟠 Fenofibrate: ลดขนาดลงครึ่งหนึ่ง');
      flags.push('🟢 SGLT2i: แนะนำอย่างยิ่งเพื่อชะลอ CKD!');
    } else if (egfr < 60) {
      flags.push('🟢 Metformin: ใช้ได้ตามปกติ (ติดตาม eGFR ทุก 3–6 เดือน)');
      flags.push('🟢 SGLT2i: มีข้อบ่งชี้ชะลอไตเสื่อม (CKD stage 3a)');
      flags.push('🟠 Fenofibrate: ลดขนาดลงครึ่งหนึ่ง');
    } else {
      flags.push('🟢 Metformin, SGLT2i, ACEi/ARB, Statin, Fenofibrate: ใช้ขนาดมาตรฐานได้');
    }

    container.querySelector('#egfrResult').innerHTML = `
      <div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div class="calc-big-num">${egfr.toFixed(1)} <span style="font-size:14px;font-weight:500;color:var(--text-muted);">mL/min/1.73m²</span></div>
        <span class="badge ${badge}">${stage}</span>
      </div>
      <div style="margin-top:10px;font-size:12.5px;display:flex;flex-direction:column;gap:4px;">
        ${flags.map((f) => `<div>${f}</div>`).join('')}
      </div>
    `;
  }

  // ---- 3. BMI Asian Cutoff Logic ----
  function calcBmi() {
    const w = Number(container.querySelector('#bmiWeight').value) || 60;
    const h = (Number(container.querySelector('#bmiHeight').value) || 165) / 100;
    const waist = Number(container.querySelector('#bmiWaist').value) || 80;
    const sex = container.querySelector('#bmiSex').value;
    const bmi = w / (h * h);

    let cat = 'ปกติ (Normal: 18.5–22.9)';
    let badge = 'badge-success';
    if (bmi < 18.5) { cat = 'น้ำหนักน้อย (< 18.5)'; badge = 'badge-blue'; }
    else if (bmi >= 30) { cat = 'อ้วนระดับ 2 (Obese II: ≥ 30)'; badge = 'badge-danger'; }
    else if (bmi >= 25) { cat = 'อ้วนระดับ 1 (Obese I: 25–29.9)'; badge = 'badge-danger'; }
    else if (bmi >= 23) { cat = 'น้ำหนักเกิน (Overweight: 23–24.9)'; badge = 'badge-amber'; }

    const centralObese = (sex === 'M' && waist >= 90) || (sex === 'F' && waist >= 80);
    const targetLoss5 = (w * 0.05).toFixed(1);
    const targetLoss10 = (w * 0.1).toFixed(1);

    container.querySelector('#bmiResult').innerHTML = `
      <div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div class="calc-big-num">${bmi.toFixed(1)} <span style="font-size:14px;font-weight:500;color:var(--text-muted);">kg/m²</span></div>
        <span class="badge ${badge}">${cat}</span>
      </div>
      <div style="margin-top:8px;font-size:13px;color:var(--text-secondary);">
        <div><strong>รอบเอว:</strong> ${waist} ซม. — ${centralObese ? '<span style="color:var(--danger);font-weight:600;">อ้วนลงพุง (Central Obesity)</span>' : '<span style="color:var(--success);font-weight:600;">ปกติ</span>'}</div>
        ${bmi >= 23 ? `<div style="margin-top:4px;"><strong>เป้าหมายลดน้ำหนัก 5–10%:</strong> ลด ${targetLoss5} – ${targetLoss10} kg (เพื่อคุม DM/HTN และเพิ่มโอกาส DM Remission)</div>` : ''}
      </div>
    `;
  }

  // ---- 4. Lipid Helper Logic ----
  function calcLipid() {
    const tc = Number(container.querySelector('#lipTc').value) || 0;
    const hdl = Number(container.querySelector('#lipHdl').value) || 0;
    const tg = Number(container.querySelector('#lipTg').value) || 0;
    const nonHdl = tc - hdl;
    const friedewaldValid = tg < 400;
    const ldl = friedewaldValid ? tc - hdl - tg / 5 : null;

    container.querySelector('#lipResult').innerHTML = `
      <div style="display:flex;gap:24px;flex-wrap:wrap;">
        <div>
          <div style="font-size:12px;color:var(--text-muted);font-weight:600;">Non-HDL-C</div>
          <div class="calc-big-num">${nonHdl.toFixed(0)} <span style="font-size:13px;font-weight:500;">mg/dL</span></div>
        </div>
        <div>
          <div style="font-size:12px;color:var(--text-muted);font-weight:600;">Friedewald LDL-C</div>
          <div class="calc-big-num">${friedewaldValid ? ldl.toFixed(0) : 'N/A'} ${friedewaldValid ? '<span style="font-size:13px;font-weight:500;">mg/dL</span>' : ''}</div>
        </div>
      </div>
      <div style="margin-top:8px;font-size:12.5px;color:var(--text-secondary);">
        ${!friedewaldValid ? '<div style="color:var(--danger);font-weight:600;">⚠️ TG ≥ 400 mg/dL: ห้ามใช้สูตร Friedewald! ให้ส่ง Direct LDL-C และใช้ Non-HDL-C ประเมินแทน</div>' : ''}
        ${tg >= 500 ? '<div style="color:var(--danger);font-weight:700;margin-top:4px;">🚨 TG ≥ 500 mg/dL: เสี่ยง Acute Pancreatitis → พิจารณาเริ่ม Fenofibrate ทันที!</div>' : ''}
        <div style="margin-top:4px;"><strong>เป้า Non-HDL-C:</strong> Very High Risk < 85 | High Risk / DM < 100 | Moderate Risk < 130 mg/dL</div>
      </div>
    `;
  }

  ['#cvMode', '#cvSex', '#cvAge', '#cvSbp', '#cvDm', '#cvSmoke', '#cvTc', '#cvWaist', '#cvHeight'].forEach((s) => {
    container.querySelector(s).addEventListener('input', calcThaiCV);
    container.querySelector(s).addEventListener('change', calcThaiCV);
  });
  ['#egfrSex', '#egfrAge', '#egfrCr'].forEach((s) => {
    container.querySelector(s).addEventListener('input', calcEgfr);
    container.querySelector(s).addEventListener('change', calcEgfr);
  });
  ['#bmiWeight', '#bmiHeight', '#bmiWaist', '#bmiSex'].forEach((s) => {
    container.querySelector(s).addEventListener('input', calcBmi);
    container.querySelector(s).addEventListener('change', calcBmi);
  });
  ['#lipTc', '#lipHdl', '#lipTg'].forEach((s) => {
    container.querySelector(s).addEventListener('input', calcLipid);
  });

  calcThaiCV();
  calcEgfr();
  calcBmi();
  calcLipid();
};
