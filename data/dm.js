window.AMBOSS = window.AMBOSS || {};

window.AMBOSS.DM = {
  id: 'dm',
  code: 'DM',
  title: 'Diabetes Mellitus (T2DM)',
  thaiTitle: 'โรคเบาหวานชนิดที่ 2',
  guidelineRef: 'แนวทางเวชปฏิบัติสำหรับโรคเบาหวาน พ.ศ. 2566 (DM Thailand CPG 2023) + ADA 2025/2026',
  accent: '#0f766e',
  summary: 'โรคเรื้อรังที่มีระดับน้ำตาลในเลือดสูงจากภาวะดื้อต่ออินซูลิน (Insulin resistance) ร่วมกับความบกพร่องในการหลั่งอินซูลิน เน้นการควบคุมระดับน้ำตาลควบคู่กับการป้องกันอวัยวะเป้าหมาย (Cardiorenal protection) และการเข้าสู่ภาวะเบาหวานระยะสงบ (DM Remission)',

  highYieldPearls: [
    'HbA1c ≥ 6.5% หรือ FPG ≥ 126 mg/dL (ต้องยืนยันซ้ำ 1 ครั้งหากไม่มีอาการชัดเจน)',
    'ระวังในคนไทย: Thalassemia / HbE / Iron deficiency anemia / CKD อาจทำให้ค่า HbA1c คลาดเคลื่อน ให้ใช้ FPG หรือ OGTT แทน',
    'ถ้ามี ASCVD, Heart Failure, หรือ CKD → ให้เริ่ม SGLT2i หรือ GLP-1 RA ที่มีหลักฐานป้องกันอวัยวะ ไม่ขึ้นกับระดับ HbA1c ตั้งต้น',
    'A1C ≥ 10% หรือ FPG ≥ 250–300 mg/dL ร่วมกับอาการ Catabolic (น้ำหนักลด ปัสสาวะบ่อย) → พิจารณาเริ่ม Insulin ทันที',
    'Metformin: ห้ามใช้เมื่อ eGFR < 30 mL/min/1.73m² และปรับลดขนาด (max 1,000 mg/day) เมื่อ eGFR 30–44'
  ],

  diagnosis: {
    criteria: [
      {
        test: 'Fasting Plasma Glucose (FPG)',
        normal: '< 100 mg/dL',
        prediabetes: '100 – 125 mg/dL (IFG)',
        diabetes: '≥ 126 mg/dL (≥ 7.0 mmol/L)',
        note: 'ต้องงดอาหารและเครื่องดื่มที่มีพลังงานอย่างน้อย 8 ชั่วโมง (ดื่มน้ำเปล่าได้)',
        highYield: true
      },
      {
        test: 'HbA1c (NGSP-standardized)',
        normal: '< 5.7%',
        prediabetes: '5.7 – 6.4%',
        diabetes: '≥ 6.5% (≥ 48 mmol/mol)',
        note: 'ไม่ต้องงดอาหาร แต่ห้ามใช้แปลผลในผู้ที่มี Hemoglobinopathy (เช่น Thalassemia, HbE), โลหิตจางรุนแรง, CKD ระยะท้าย หรือตั้งครรภ์',
        highYield: true
      },
      {
        test: '2-hour PG หลัง 75g OGTT',
        normal: '< 140 mg/dL',
        prediabetes: '140 – 199 mg/dL (IGT)',
        diabetes: '≥ 200 mg/dL (≥ 11.1 mmol/L)',
        note: 'ไวที่สุดในการวินิจฉัยภาวะน้ำตาลหลังอาหารสูง แต่ไม่สะดวกในเวชปฏิบัติทั่วไป',
        highYield: false
      },
      {
        test: 'Random Plasma Glucose + Classic Symptoms',
        normal: '—',
        prediabetes: '—',
        diabetes: '≥ 200 mg/dL ร่วมกับอาการ',
        note: 'อาการชัดเจน ได้แก่ Polyuria, Polydipsia, Unexplained weight loss → วินิจฉัยได้ทันทีโดยไม่ต้องตรวจซ้ำ',
        highYield: true
      }
    ],
    confirmationRules: [
      'หากไม่มีอาการของภาวะน้ำตาลสูงชัดเจน ต้องยืนยันด้วยการตรวจซ้ำอีก 1 ครั้ง (ใช้วิธีเดิมหรือส่ง 2 วิธีพร้อมกันในเลือดชุดเดียว เช่น FPG + HbA1c)',
      'หากผล FPG และ HbA1c ขัดแย้งกัน ให้ยึดค่าที่เกินเกณฑ์และตรวจซ้ำค่าที่เกินเกณฑ์นั้นเพื่อยืนยัน',
      'กลุ่มเสี่ยงที่ควรคัดกรองเบาหวาน: อายุ ≥ 35 ปีทุกคน, หรืออายุน้อยกว่า 35 ปีที่มี BMI ≥ 25 kg/m² (หรือ ≥ 23 ในคนเอเชีย) ร่วมกับปัจจัยเสี่ยง (ประวัติครอบครัว, HTN, DLP, PCOS, ประวัติ GDM, อ้วนลงพุง)'
    ]
  },

  whenToStart: [
    {
      scenario: 'A1C 6.5 – 7.4% (วินิจฉัยใหม่ ไม่มีโรคร่วมรุนแรง)',
      action: 'Lifestyle Modification (คุมอาหาร ลดน้ำหนัก ออกกำลังกาย) + พิจารณาเริ่ม Metformin ทันที (หรือทดลองปรับพฤติกรรม 3 เดือนหากผู้ป่วยพร้อมทำ DM Remission)',
      tag: 'Monotherapy / Remission',
      highYield: true
    },
    {
      scenario: 'A1C ≥ 7.5% หรือสูงกว่าเป้าหมาย ≥ 1.5%',
      action: 'เริ่ม Initial Dual Therapy (Metformin + ยาตัวที่ 2) ตั้งแต่แรกเพื่อลดความล้มเหลวในการคุมน้ำตาลระยะยาว',
      tag: 'Initial Dual Therapy',
      highYield: true
    },
    {
      scenario: 'มี ASCVD, Heart Failure (HFrEF/HFpEF), หรือ CKD (eGFR < 60 หรือ UACR ≥ 30)',
      action: 'เพิ่ม SGLT2i (เช่น Empagliflozin, Dapagliflozin) หรือ GLP-1 RA ที่มีหลักฐานป้องกันหัวใจและไต โดยไม่ขึ้นกับค่า A1C ตั้งต้นหรือการใช้ Metformin',
      tag: 'Organ Protection',
      highYield: true
    },
    {
      scenario: 'FPG ≥ 250–300 mg/dL หรือ A1C ≥ 10% หรือมี Catabolic symptoms / Ketonuria',
      action: 'เริ่ม Insulin therapy ทันที (เช่น Basal insulin หรือ Premixed/Basal-bolus) เพื่อแก้ภาวะ Glucose toxicity เมื่อคุมได้แล้วสามารถปรับลดหรือเปลี่ยนเป็นยากินได้',
      tag: 'Early Insulin',
      highYield: true
    }
  ],

  endGoals: [
    {
      group: 'ผู้ใหญ่ทั่วไป (ส่วนใหญ่)',
      a1c: '< 7.0%',
      fpg: '80 – 130 mg/dL',
      ppg: '< 180 mg/dL',
      note: 'เป้าหมายมาตรฐานเพื่อลด Microvascular complications',
      highYield: true
    },
    {
      group: 'อายุน้อย เป็นไม่นาน ไม่มีโรคร่วม / หวัง DM Remission',
      a1c: '< 6.5%',
      fpg: '80 – 110 mg/dL',
      ppg: '< 140 mg/dL',
      note: 'เฉพาะกรณีที่ทำได้โดยไม่เกิด Hypoglycemia',
      highYield: false
    },
    {
      group: 'ผู้สูงอายุ (> 65 ปี) สุขภาพแข็งแรงดี',
      a1c: '7.0 – 7.5%',
      fpg: '90 – 130 mg/dL',
      ppg: '< 180 mg/dL',
      note: 'เน้นปลอดภัยและลดความเสี่ยงน้ำตาลต่ำ',
      highYield: true
    },
    {
      group: 'ผู้สูงอายุมีโรคร่วมซับซ้อน / ประวัติ Severe Hypoglycemia / CKD ขั้นสูง',
      a1c: '< 8.0%',
      fpg: '100 – 150 mg/dL',
      ppg: '< 200 mg/dL',
      note: 'ผ่อนคลายเป้าหมายเพื่อหลีกเลี่ยงอันตรายจาก Hypoglycemia',
      highYield: true
    },
    {
      group: 'ผู้ป่วยเปราะบางมาก (Severe Frailty / End-of-life)',
      a1c: 'ไม่เน้นตัวเลข A1C',
      fpg: '100 – 180 mg/dL',
      ppg: '< 200 mg/dL',
      note: 'ป้องกันอาการน้ำตาลสูงเฉียบพลันและภาวะน้ำตาลต่ำ เน้นคุณภาพชีวิต',
      highYield: false
    },
    {
      group: 'เป้าหมายโรคร่วมในผู้ป่วย DM',
      a1c: 'BP < 130/80 mmHg',
      fpg: 'LDL-C < 70 mg/dL (< 55 ถ้ามี ASCVD)',
      ppg: 'ลดน้ำหนัก 5–10% (10–15% เพื่อ Remission)',
      note: 'ต้องคุมแบบ Multifactorial ควบคู่กันเสมอ',
      highYield: true
    }
  ],

  flowchart: {
    subtitle: 'คลิกที่แต่ละกล่อง (Node) เพื่อดูรายละเอียดเกณฑ์การตัดสินใจ ขนาดยา และสิทธิบัญชียาหลักฯ',
    nodes: [
      {
        id: 'dm-1',
        step: 'Step 1',
        title: 'ยืนยัน Dx & ประเมินผู้ป่วย',
        subtitle: 'FPG ≥ 126 | A1C ≥ 6.5% | RPG ≥ 200 + อาการ',
        type: 'start',
        details: {
          summary: 'ยืนยันการวินิจฉัย T2DM พร้อมประเมินภาวะแทรกซ้อนและโรคร่วมตั้งแต่วันแรก',
          bullets: [
            'คัดกรองอาการ Catabolic (น้ำหนักลดมาก ปัสสาวะบ่อย กระหายน้ำ) และภาวะฉุกเฉิน (DKA/HHS)',
            'ประเมิน Comorbidities สำคัญ: ASCVD, Heart Failure, CKD (ตรวจ Cr/eGFR + UACR), Obesity',
            'ระวังผู้ป่วยไทยที่มี Thalassemia/HbE ให้ยึด FPG เป็นหลักหาก A1C ไม่สัมพันธ์กับ FPG'
          ],
          thaiNote: 'อย่าลืมส่ง Baseline Cr/eGFR, Lipid profile, UACR, และตรวจตา/เท้าตั้งแต่ 1st Dx'
        }
      },
      {
        id: 'dm-2',
        step: 'Step 2',
        title: 'มีภาวะน้ำตาลสูงรุนแรงหรือไม่?',
        subtitle: 'A1C ≥ 10% หรือ FPG ≥ 250–300 หรือ Catabolic',
        type: 'decision',
        branches: [
          { label: 'ใช่ → เริ่ม Insulin ทันที', targetId: 'dm-3a', variant: 'danger' },
          { label: 'ไม่ใช่ → ประเมิน Cardiorenal Risk', targetId: 'dm-3b', variant: 'primary' }
        ],
        details: {
          summary: 'แยกผู้ป่วยที่ต้องการ Insulin เร่งด่วนออกจากผู้ป่วยที่เริ่มยากินได้',
          bullets: [
            'หากมีอาการ Polyuria/Polydipsia ชัดเจน น้ำหนักลด หรือมี Ketone → มีภาวะ Insulin deficiency / Glucose toxicity',
            'การให้ Insulin ระยะสั้นช่วยพัก Beta-cell และลดความเสี่ยง DKA/HHS'
          ],
          thaiNote: 'ใน รพ.ชุมชน/รพ.ทั่วไป สามารถเริ่ม NPH (0.1–0.2 U/kg/day ก่อนนอน) หรือ Premixed 70/30 ซึ่งอยู่ในบัญชียาหลักฯ (ก)'
        }
      },
      {
        id: 'dm-3a',
        step: 'Branch A',
        title: 'เริ่ม Insulin Therapy ± Metformin',
        subtitle: 'Basal Insulin 0.1–0.2 U/kg/day (10 U hs) หรือ Premixed',
        type: 'danger',
        details: {
          summary: 'แนวทางการเริ่มและปรับขนาด Insulin ใน OPD',
          bullets: [
            'Basal Insulin (NPH หรือ Glargine): เริ่ม 10 units หรือ 0.1–0.2 units/kg ก่อนนอน ปรับเพิ่ม 2 units ทุก 3–7 วัน จน FPG 80–130 mg/dL',
            'หากคุม FPG ได้แล้วแต่ A1C ยังสูง → พิจารณาเปลี่ยนเป็น Premixed (เช้า-เย็น) หรือเพิ่ม Prandial insulin / GLP-1 RA',
            'ให้ Metformin ร่วมด้วยหากไม่มีข้อห้าม (eGFR ≥ 30) เพื่อลดขนาด Insulin และลดน้ำหนักขึ้น'
          ],
          thaiNote: 'สอนเทคนิคฉีดยา การเก็บรักษา และ Rule of 15 สำหรับแก้ Hypoglycemia ทุกครั้ง'
        }
      },
      {
        id: 'dm-3b',
        step: 'Branch B',
        title: 'มี ASCVD / HF / CKD หรือไม่?',
        subtitle: 'ประเมินข้อบ่งชี้ Organ-Protective Agents',
        type: 'decision',
        branches: [
          { label: 'มี ASCVD / HF / CKD', targetId: 'dm-4a', variant: 'teal' },
          { label: 'ไม่มี (เน้นคุมน้ำตาล/น้ำหนัก/ราคา)', targetId: 'dm-4b', variant: 'primary' }
        ],
        details: {
          summary: 'ตาม Thai DM 2566 & ADA ล่าสุด: การเลือกยาต้องดู Organ Protection เป็นอันดับแรก ไม่ใช่ดูแค่ระดับน้ำตาล',
          bullets: [
            'ASCVD: ประวัติ MI, Stroke, PAD, Coronary revascularization',
            'HF: HFrEF หรือ HFpEF',
            'CKD: eGFR < 60 mL/min/1.73m² หรือ UACR ≥ 30 mg/g'
          ],
          thaiNote: 'กลุ่มเสี่ยงสูงเหล่านี้ได้ประโยชน์ชัดเจนจาก SGLT2i / GLP-1 RA แม้ A1C จะอยู่ใกล้เป้าหมายแล้ว'
        }
      },
      {
        id: 'dm-4a',
        step: 'Organ Protection',
        title: 'Metformin + SGLT2i หรือ GLP-1 RA',
        subtitle: 'HF/CKD → เน้น SGLT2i | ASCVD/อ้วน → SGLT2i หรือ GLP-1 RA',
        type: 'teal',
        details: {
          summary: 'เลือกยากลุ่มป้องกันหัวใจและไตควบคู่กับการปรับพฤติกรรม',
          bullets: [
            'Heart Failure (HFrEF/HFpEF): เลือก SGLT2i (Empagliflozin 10 mg หรือ Dapagliflozin 10 mg OD)',
            'CKD (eGFR ≥ 20): เลือก SGLT2i เพื่อชะลอไตเสื่อมและลด Proteinuria (หาก eGFR < 20 หรือทนไม่ได้ → พิจารณา GLP-1 RA)',
            'ASCVD เด่น: เลือก GLP-1 RA (Semaglutide, Liraglutide, Dulaglutide) หรือ SGLT2i',
            'ตรวจสอบ eGFR ก่อนให้ Metformin (หยุดเมื่อ eGFR < 30)'
          ],
          thaiNote: 'หมายเหตุสิทธิการรักษาในไทย: SGLT2i/GLP-1 RA บางตัวอยู่นอกบัญชียาหลักฯ (เบิกจ่ายตรงได้ตามเงื่อนไขเฉพาะ เช่น HF/CKD) หากเบิกไม่ได้ให้ปรึกษาแผนการรักษาและใช้ Metformin + ยาในบัญชีอย่างเหมาะสม'
        }
      },
      {
        id: 'dm-4b',
        step: 'Standard Pathway',
        title: 'Lifestyle + First-line Metformin',
        subtitle: 'A1C ≥ 7.5% → พิจารณา Initial Dual Therapy',
        type: 'primary',
        details: {
          summary: 'ผู้ป่วยทั่วไปที่ยังไม่มี ASCVD / HF / CKD',
          bullets: [
            'เริ่ม Metformin 500 mg OD/BID หลังอาหาร เพื่อลดอาการข้างเคียงทางเดินอาหาร (Max 2,000–2,550 mg/day)',
            'หาก A1C ≥ 7.5% (หรือสูงกว่าเป้า ≥ 1.5%) พิจารณาเริ่ม 2 ตัวตั้งแต่ต้น',
            'เลือกยาตัวที่ 2 ตามเป้าหมายผู้ป่วย: ลดเสี่ยงน้ำตาลต่ำ (DPP-4i, SGLT2i, TZD, GLP-1 RA), ลดน้ำหนัก (GLP-1 RA, SGLT2i), ประหยัด/บัญชียาหลักฯ (SU เช่น Glipizide/Gliclazide, Pioglitazone)'
          ],
          thaiNote: 'ในไทย: Sulfonylurea (Glipizide, Gliclazide) และ Pioglitazone อยู่ในบัญชียาหลักฯ (ก) ราคาถูก แต่ต้องระวัง Hypoglycemia (SU) และบวม/HF (Pioglitazone)'
        }
      },
      {
        id: 'dm-5',
        step: 'Step 5 (Follow-up)',
        title: 'ติดตาม HbA1c ทุก 3 เดือน & ปรับยา',
        subtitle: 'ไม่ถึงเป้า → เพิ่มยาตัวที่ 2–3 หรือ Injectable (GLP-1 RA / Basal Insulin)',
        type: 'success',
        details: {
          summary: 'หลีกเลี่ยง Clinical Inertia — ปรับยาทุก 3 เดือนหาก A1C ยังไม่ถึงเป้าหมาย',
          bullets: [
            'ตรวจสอบ Adherence, เทคนิคการกิน/ฉีดยา, และอาหารก่อนเพิ่มยาทุกครั้ง',
            'Triple therapy: ห้ามใช้ DPP-4i ร่วมกับ GLP-1 RA (กลไกซ้ำซ้อน)',
            'หากใช้ยากิน 3 ชนิดขนาดเต็มที่แล้วยังไม่ถึงเป้า → พิจารณา GLP-1 RA (ถ้ายังไม่ได้ใช้) หรือ Basal Insulin',
            'เมื่อคุมได้คงที่ตามเป้าหมาย → ติดตาม A1C ทุก 6 เดือน'
          ],
          thaiNote: 'อย่าลืมตรวจคัดกรองภาวะแทรกซ้อนประจำปี: Eye exam, Foot exam, UACR, Cr/eGFR, Lipid profile'
        }
      }
    ]
  }
};
