window.AMBOSS = window.AMBOSS || {};

window.AMBOSS.HTN = {
  id: 'htn',
  code: 'HTN',
  title: 'Hypertension',
  thaiTitle: 'โรคความดันโลหิตสูง',
  guidelineRef: 'แนวทางการรักษาโรคความดันโลหิตสูงในเวชปฏิบัติทั่วไป พ.ศ. 2567 (2024 Thai HTN Guidelines) + ESC 2024',
  accent: '#1d4ed8',
  summary: 'ภาวะความดันโลหิตสูงเรื้อรังที่เป็นปัจจัยเสี่ยงสำคัญที่สุดต่อ Stroke, CAD, Heart Failure และ CKD แนวทางไทยปี 2567 เพิ่มกลุ่ม "BP at risk" (130–139/80–89) เน้นวัดความดันที่บ้าน (HBPM) และแนะนำเริ่มยา 2 ชนิดร่วมกัน (SPC) ในผู้ป่วยส่วนใหญ่',

  highYieldPearls: [
    'เกณฑ์วินิจฉัย: Office BP ≥ 140/90 mmHg (อย่างน้อย 2 ครั้ง) หรือ HBPM ≥ 135/85 mmHg',
    'หมวดใหม่ปี 2567: "BP at risk" = 130–139 / 80–89 mmHg → ต้องเริ่ม Lifestyle modification ทันที',
    'เป้าหมาย BP ปี 2567: อายุ 18–65 ปี < 130/80 (เหมาะสุด 120–130/70–79) | อายุ > 65 ปี < 140/90 (เหมาะสุด 130–139/70–79)',
    'ผู้ป่วยส่วนใหญ่ควรเริ่มด้วย Dual Combination (A+C หรือ A+D) ในรูปแบบ Single-Pill Combination (SPC)',
    'ห้ามใช้ ACEi ร่วมกับ ARB เด็ดขาด! (เพิ่มความเสี่ยง AKI และ Hyperkalemia โดยไม่เพิ่มประโยชน์)'
  ],

  diagnosis: {
    criteria: [
      {
        test: 'Normal BP (ความดันปกติ)',
        normal: '< 120 และ < 80 mmHg',
        prediabetes: '—',
        diabetes: 'วัดซ้ำทุก 1–3 ปี',
        note: 'ส่งเสริมพฤติกรรมสุขภาพเพื่อคงระดับความดันปกติ',
        highYield: false
      },
      {
        test: 'High-Normal / BP at Risk (กลุ่มเสี่ยง — ใหม่ปี 2567)',
        normal: '120–129 / < 80 (Elevated)',
        prediabetes: '130–139 / 80–89 mmHg',
        diabetes: 'Lifestyle ทันที ± ยาถ้าเสี่ยงสูงมาก',
        note: 'แนะนำให้ตรวจวัดความดันที่บ้าน (HBPM) เพื่อคัดกรอง Masked Hypertension',
        highYield: true
      },
      {
        test: 'Grade 1 Hypertension',
        normal: '—',
        prediabetes: '—',
        diabetes: '140–159 / 90–99 mmHg',
        note: 'ยืนยันซ้ำอย่างน้อย 2 ครั้งห่างกัน 1–4 สัปดาห์ หรือยืนยันด้วย HBPM ≥ 135/85 mmHg',
        highYield: true
      },
      {
        test: 'Grade 2 Hypertension',
        normal: '—',
        prediabetes: '—',
        diabetes: '160–179 / 100–109 mmHg',
        note: 'เริ่มยาลดความดันทันทีร่วมกับ Lifestyle modification',
        highYield: true
      },
      {
        test: 'Grade 3 Hypertension',
        normal: '—',
        prediabetes: '—',
        diabetes: '≥ 180 / ≥ 110 mmHg',
        note: 'ประเมินภาวะฉุกเฉิน (Hypertensive Emergency: เจ็บหน้าอก เหนื่อย อ่อนแรง ตาพร่า AKI) ถ้าไม่มี HMOD เฉียบพลันให้เริ่มยาและนัดติดตามใกล้ชิด',
        highYield: true
      },
      {
        test: 'Out-of-Office BP (HBPM / ABPM)',
        normal: 'HBPM < 135/85',
        prediabetes: 'ABPM 24-hr ≥ 130/80',
        diabetes: 'HBPM ≥ 135/85 mmHg',
        note: 'วิธีทำ HBPM: วัดเช้า (ก่อนกินยา หลังปัสสาวะ) และก่อนนอน ครั้งละ 2 รอบ ห่างกัน 1 นาที ติดต่อกัน 7 วัน (ตัดวันแรกออก แล้วหาค่าเฉลี่ย)',
        highYield: true
      }
    ],
    confirmationRules: [
      'เทคนิควัด Office BP ที่ถูกต้อง: นั่งพักอย่างน้อย 5 นาที หลังพิงพนัก เท้าวางราบไม่ไขว่ห้าง แขนวางระดับหัวใจ ใช้ Cuff ขนาดพอดี งดกาแฟ/บุหรี่ 30 นาทีก่อนวัด',
      'วัดครั้งแรกควรวัดแขนทั้ง 2 ข้าง หากต่างกัน > 10 mmHg ให้ยึดข้างที่สูงกว่า (ถ้าต่าง > 20 mmHg ระวัง Subclavian stenosis / Aortic coarctation)',
      'คัดกรอง Secondary HTN เมื่อ: อายุน้อย (< 40 ปี) และเป็น Grade 2–3, Resistant HTN, Hypokalemia โดยไม่ได้กินยาขับปัสสาวะ, เสียง Renal bruit, อาการเหงื่อแตกใจสั่น (Pheo) หรือ OSA'
    ]
  },

  whenToStart: [
    {
      scenario: 'BP ≥ 160/100 mmHg (Grade 2–3) ทุกราย',
      action: 'เริ่มยาลดความดันโลหิตทันที (Dual Therapy) ควบคู่กับ Lifestyle Modification',
      tag: 'Immediate Dual Rx',
      highYield: true
    },
    {
      scenario: 'BP 140–159 / 90–99 mmHg (Grade 1) + มี CVD, DM, CKD, HMOD หรือ Thai CV Risk ≥ 10%',
      action: 'เริ่มยาลดความดันโลหิตทันทีร่วมกับปรับพฤติกรรม',
      tag: 'Immediate Rx (High Risk)',
      highYield: true
    },
    {
      scenario: 'BP 140–159 / 90–99 mmHg (Grade 1) + ความเสี่ยงต่ำ ไม่มีโรคร่วม',
      action: 'ปรับพฤติกรรม (Lifestyle) 3–6 เดือน หากความดันยังคง ≥ 140/90 ให้เริ่มยา (พิจารณา Monotherapy ได้หาก BP 140–149/90–99)',
      tag: 'Trial Lifestyle 3–6 mo',
      highYield: true
    },
    {
      scenario: 'BP at Risk (130–139 / 80–89 mmHg) + Very High Risk (เช่น Clinical CVD, DM, CKD)',
      action: 'ปรับพฤติกรรมอย่างเข้มงวด และพิจารณาเริ่มยาหากความดันยัง ≥ 130/80 หลังปรับพฤติกรรม',
      tag: 'Consider Early Rx',
      highYield: false
    }
  ],

  endGoals: [
    {
      group: 'ผู้ใหญ่ อายุ 18–65 ปี (รวมผู้ป่วย DM, CKD, CAD)',
      a1c: '< 130 / 80 mmHg',
      fpg: 'Optimal: 120–130 / 70–79',
      ppg: 'ไม่ควรลด SBP < 120 mmHg',
      note: 'เป้าหมายหลักตาม Thai HTN 2567 หากผู้ป่วยทนยาได้ดี',
      highYield: true
    },
    {
      group: 'ผู้สูงอายุ > 65 ปี (สุขภาพดี / แข็งแรง)',
      a1c: '< 140 / 90 mmHg',
      fpg: 'Optimal: 130–139 / 70–79',
      ppg: 'ระวัง Orthostatic hypotension',
      note: 'ค่อย ๆ ปรับยาและตรวจ BP ท่ายืนเสมอในผู้สูงอายุ',
      highYield: true
    },
    {
      group: 'ผู้สูงอายุเปราะบาง (Frail) หรือ อายุ ≥ 80 ปี',
      a1c: 'SBP 140–150 mmHg (Individualized)',
      fpg: 'DBP 70–79 mmHg',
      ppg: 'หลีกเลี่ยงอาการหน้ามืด/หกล้ม',
      note: 'เน้นความปลอดภัยและคุณภาพชีวิตเป็นหลัก',
      highYield: false
    },
    {
      group: 'หญิงตั้งครรภ์ (Chronic HTN in Pregnancy)',
      a1c: '< 140 / 90 mmHg',
      fpg: 'เป้าหมาย ~120–135 / 80–85',
      ppg: 'ห้ามใช้ ACEi / ARB!',
      note: 'ยาที่ปลอดภัย: Methyldopa, Nifedipine ER, Labetalol, Hydralazine',
      highYield: true
    }
  ],

  flowchart: {
    subtitle: 'แนวทางการรักษาความดันโลหิตสูงแบบ Stepwise (Thai HTN 2567) — คลิกแต่ละโหนดเพื่อดูรายละเอียด',
    nodes: [
      {
        id: 'htn-1',
        step: 'Step 1',
        title: 'ยืนยัน Dx (Office ≥ 140/90 หรือ HBPM ≥ 135/85)',
        subtitle: 'ประเมิน CV Risk, HMOD และคัดกรอง Secondary HTN',
        type: 'start',
        details: {
          summary: 'ยืนยันความดันโลหิตสูงและประเมินความเสียหายของอวัยวะเป้าหมาย (HMOD)',
          bullets: [
            'ตรวจพื้นฐาน: Cr/eGFR, Electrolytes (K+), FPG, Lipid profile, UA (ตรวจ Proteinuria), 12-lead ECG (ดู LVH/AF)',
            'ประเมิน HMOD: LVH, CKD/Albuminuria, Hypertensive retinopathy, Stroke/TIA',
            'เริ่ม Lifestyle modification ทุกราย: ลดเค็ม (Na < 2 g/day หรือเกลือ < 1 ช้อนชา), DASH diet, ออกกำลังกาย 150 นาที/สัปดาห์, ลดน้ำหนัก, งดบุหรี่/ลดแอลกอฮอล์'
          ],
          thaiNote: 'แนะนำให้คนไข้ซื้อเครื่องวัดความดันต้นแขน (Upper-arm automated cuff) จดสมุด HBPM มาให้ดูทุกนัด'
        }
      },
      {
        id: 'htn-2',
        step: 'Step 2',
        title: 'เลือก Initial Therapy: ยาเดี่ยว vs ยาคู่ (SPC)',
        subtitle: 'ส่วนใหญ่เริ่ม Dual Combination ยกเว้น Grade 1 เสี่ยงต่ำ หรือ Frail elderly',
        type: 'decision',
        branches: [
          { label: 'ส่วนใหญ่ → Dual Therapy (A+C หรือ A+D)', targetId: 'htn-3a', variant: 'primary' },
          { label: 'BP 140–149/90–99 เสี่ยงต่ำ / Frail → Monotherapy', targetId: 'htn-3b', variant: 'teal' }
        ],
        details: {
          summary: '5 กลุ่มยาหลัก (First-line): ACEi (A), ARB (A), CCB (C), Thiazide/Thiazide-like (D), และ Beta-blocker (กรณีมีข้อบ่งชี้เฉพาะ)',
          bullets: [
            'Dual Therapy ช่วยลดความดันเร็วกว่า คุมได้ตามเป้าสูงกว่า และลดอาการข้างเคียง (เช่น ACEi/ARB ช่วยลดอาการขาบวมจาก Amlodipine)',
            'เลือก Monotherapy เฉพาะ: Grade 1 ที่ BP 140–149/90–99 และความเสี่ยงต่ำ, หรือผู้สูงอายุ > 80 ปี / Frail'
          ],
          thaiNote: 'ใน รพ.รัฐที่ไม่มีเม็ดรวม SPC ในบัญชียาหลักฯ สามารถสั่งจ่าย 2 เม็ดแยก (เช่น Enalapril + Amlodipine หรือ Losartan + HCTZ) ได้ผลทางคลินิกเช่นเดียวกัน'
        }
      },
      {
        id: 'htn-3a',
        step: 'Step 2A (Preferred)',
        title: 'Dual Combination: A + C หรือ A + D',
        subtitle: 'ACEi/ARB + CCB (แนะนำมากสุด) หรือ ACEi/ARB + Thiazide/Thiazide-like',
        type: 'primary',
        details: {
          summary: 'สูตรยาคู่มาตรฐานที่แนะนำในผู้ป่วยส่วนใหญ่',
          bullets: [
            'A + C (เช่น Enalapril/Losartan + Amlodipine): เด่นในผู้ป่วย DM, Metabolic syndrome, CAD, CKD',
            'A + D (เช่น Losartan + HCTZ หรือ Perindopril + Indapamide): เด่นในผู้สูงอายุ, ประวัติ Stroke, หรือมีภาวะน้ำเกิน',
            'Beta-blocker (เช่น Bisoprolol, Carvedilol, Metoprolol): เพิ่มได้ทุกขั้นเมื่อมี CAD/Post-MI, HFrEF, AF (rate control), หรือหญิงตั้งครรภ์'
          ],
          thaiNote: 'หลังเริ่มหรือปรับ ACEi/ARB/Diuretic ควรนัดตรวจ Cr + K+ ซ้ำใน 2–4 สัปดาห์ (ยอมรับ Cr เพิ่มได้ไม่เกิน 30%)'
        }
      },
      {
        id: 'htn-3b',
        step: 'Step 2B (Selected)',
        title: 'Monotherapy (ยาเดี่ยว 1 ชนิด)',
        subtitle: 'เลือกจาก A, C, หรือ D ตามโรคร่วมและอายุ',
        type: 'teal',
        details: {
          summary: 'การเลือกยาเดี่ยวให้เหมาะกับผู้ป่วยแต่ละราย',
          bullets: [
            'ผู้สูงอายุ / Isolated Systolic HTN: CCB (Amlodipine) หรือ Thiazide-like diuretic',
            'ผู้ป่วย DM / CKD มี Albuminuria: ACEi หรือ ARB (ช่วยลด Proteinuria)',
            'หากไม่ถึงเป้าใน 4 สัปดาห์ → เพิ่มยาตัวที่ 2 เป็น Dual Therapy'
          ],
          thaiNote: 'Amlodipine 5 mg, Enalapril 5–20 mg, Losartan 50 mg, HCTZ 12.5–25 mg อยู่ในบัญชียาหลักฯ (ก) ครบทุกตัว'
        }
      },
      {
        id: 'htn-4',
        step: 'Step 3',
        title: 'ไม่ถึงเป้าใน 1–3 เดือน → Triple Therapy (A + C + D)',
        subtitle: 'ACEi/ARB + CCB + Thiazide/Thiazide-like diuretic',
        type: 'primary',
        details: {
          summary: 'ยกระดับเป็นยา 3 กลุ่มมาตรฐานในขนาดเต็มที่ที่ผู้ป่วยทนได้',
          bullets: [
            'ตรวจสอบ Adherence, การวัด HBPM, ยาที่ทำให้ความดันขึ้น (NSAIDs, Steroids, ยาลดคัดจมูก, สมุนไพร/ยาชุด)',
            'หาก eGFR < 30 mL/min/1.73m²: Thiazide มักได้ผลลดลง พิจารณาเปลี่ยนเป็น Loop diuretic (Furosemide) หรือ Chlorthalidone',
            'ปรับขนาดยาทั้ง 3 กลุ่มจนถึง Maximal tolerated dose'
          ],
          thaiNote: 'ซักประวัติการใช้ยาแก้ปวด NSAIDs / ยาหม้อ / ยาชุด เสมอ — เป็นสาเหตุพบบ่อยมากใน OPD ไทยที่ทำให้ความดันคุมไม่ได้!'
        }
      },
      {
        id: 'htn-5',
        step: 'Step 4 (Resistant HTN)',
        title: 'Resistant HTN → เพิ่ม Spironolactone',
        subtitle: 'BP ยัง ≥ 140/90 แม้ได้ A+C+D เต็มขนาดแล้ว',
        type: 'danger',
        details: {
          summary: 'แนวทางดูแลภาวะความดันโลหิตสูงดื้อยา (True Resistant HTN)',
          bullets: [
            'Step 4 ตัวเลือกแรก: Spironolactone 25–50 mg OD (ต้องตรวจ K+ < 4.5 และ eGFR ≥ 30 ก่อนเริ่ม และติดตาม K+ ใกล้ชิด)',
            'หากทน Spironolactone ไม่ได้ (Gynecomastia, HyperK) → พิจารณา Beta-blocker (Bisoprolol), Alpha-blocker (Doxazosin), หรือ Central alpha-agonist (Methyldopa/Clonidine)',
            'ส่งต่ออายุรแพทย์/ผู้เชี่ยวชาญเพื่อสืบค้น Secondary HTN (Primary aldosteronism, Renal artery stenosis, OSA, Pheochromocytoma)'
          ],
          thaiNote: 'Spironolactone 25 mg และ Doxazosin อยู่ในบัญชียาหลักฯ (ก) อย่าลืมเช็ก Pseudoresistance (กินยาไม่สม่ำเสมอ / White-coat) ก่อนเสมอ'
        }
      }
    ]
  }
};
