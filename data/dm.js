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
      scenario: 'FPG < 160 mg/dL หรือ A1C < 8.0% (วินิจฉัยใหม่ ไม่มีโรคร่วมเสี่ยงสูง)',
      action: 'ปรับเปลี่ยนพฤติกรรมชีวิต (LSM: โภชนบำบัด ออกกำลังกาย เรียนรู้การดูแลตนเอง) ไม่เกิน 3 เดือน ถ้ายังควบคุมไม่ได้ตามเป้าหมาย → เริ่มยา Metformin',
      tag: 'LSM ≤ 3 เดือน',
      highYield: true
    },
    {
      scenario: 'FPG ≥ 160 mg/dL หรือ A1C ≥ 8.0%',
      action: 'ปรับเปลี่ยนพฤติกรรมพร้อมกับเริ่มยา Metformin ทันที (หากใช้ไม่ได้เลือก SU, Glitazone, DPP-4i, SGLT2i, GLP-1 analog, α-glucosidase inhibitor หรือ Repaglinide)',
      tag: 'LSM + Metformin',
      highYield: true
    },
    {
      scenario: 'FPG ≥ 200 mg/dL หรือ A1C ≥ 9.0%',
      action: 'ปรับเปลี่ยนพฤติกรรมพร้อมอาจพิจารณาเริ่มยา 2 ชนิดร่วมกันตั้งแต่เริ่มรักษา (Metformin + SU/Glitazone หรือยาทางเลือก)',
      tag: 'Initial Dual Therapy',
      highYield: true
    },
    {
      scenario: 'มี ASCVD, Heart Failure, CKD (eGFR < 60 หรือ UACR ≥ 200), หรือโรคอ้วนรุนแรง (BMI ≥ 30) และไม่มีปัญหาค่าใช้จ่าย',
      action: 'ใช้แผนภูมิที่ 2: HF/CKD → SGLT2i† | ASCVD หรือโรคอ้วนรุนแรง → GLP-1 analog† หรือ SGLT2i† († ยาเดี่ยวหรือร่วมกับ Metformin; หากมีปัญหาค่าใช้จ่ายให้กลับไปใช้แผนภูมิที่ 1)',
      tag: 'แผนภูมิที่ 2 (Organ Protection)',
      highYield: true
    },
    {
      scenario: 'FPG ≥ 300 mg/dL หรือ A1C ≥ 10% (ร่วมกับมีอาการน้ำตาลสูง หรือรักษาอยู่แต่ยังคุมไม่ได้ ± โรค/ภาวะอื่น)',
      action: 'เริ่มยาเม็ดลดน้ำตาล† (± GLP-1 analog) ร่วมกับการฉีดอินซูลิน (NPH ก่อนนอน 21.00–23.00 น. / LAA / ULAA หรือ Premixed วันละ 1–2 ครั้ง ก่อนอาหารเช้า และ/หรือ เย็น)',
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
    subtitle: 'คลิกที่แต่ละกล่อง (Node) เพื่อดูรายละเอียดตามแนวทางเวชปฏิบัติโรคเบาหวาน พ.ศ. 2566 (แผนภูมิที่ 1 & แผนภูมิที่ 2) พร้อมภาพแผนภูมิอ้างอิงด้านล่าง',
    referenceCharts: [
      {
        title: 'แผนภูมิที่ 1: ขั้นตอนการรักษาเบาหวานชนิดที่ 2 ในผู้ใหญ่ (Standard Pathway)',
        caption: 'แนวทางเวชปฏิบัติสำหรับโรคเบาหวาน พ.ศ. 2566 († อาจพิจารณาให้ Metformin ร่วมด้วย)',
        src: 'assets/guidelines/dm-chart-1.jpg'
      },
      {
        title: 'แผนภูมิที่ 2: การรักษา T2DM ที่มีโรคอ้วนรุนแรง / ASCVD / Heart Failure / CKD',
        caption: 'สำหรับกรณีไม่มีปัญหาเรื่องค่าใช้จ่าย (*ASCVD = MI, Stroke, PAD, Any revascularization; หากมีปัญหาค่าใช้จ่ายให้กลับไปใช้แผนภูมิที่ 1)',
        src: 'assets/guidelines/dm-chart-2.jpg'
      }
    ],
    nodes: [
      {
        id: 'dm-1',
        step: 'Step 1',
        title: 'ยืนยัน Dx & ประเมินโรคร่วม/ความรุนแรง',
        subtitle: 'FPG ≥ 126 | A1C ≥ 6.5% | RPG ≥ 200 + อาการ',
        type: 'start',
        details: {
          summary: 'ยืนยันการวินิจฉัย T2DM พร้อมประเมินภาวะแทรกซ้อน โรคร่วม และระดับน้ำตาลตั้งต้น',
          bullets: [
            'คัดกรองอาการน้ำตาลสูงรุนแรง (Polyuria, Polydipsia, น้ำหนักลด) และภาวะฉุกเฉิน (DKA/HHS)',
            'ประเมินโรคร่วมสำคัญตามแผนภูมิที่ 2: โรคอ้วนรุนแรง (BMI ≥ 30), ASCVD, Heart Failure, CKD (Cr/eGFR + UACR)',
            'ระวังผู้ป่วยไทยที่มี Thalassemia/HbE ให้ยึด FPG เป็นหลักหาก A1C ไม่สัมพันธ์กับ FPG'
          ],
          thaiNote: 'อย่าลืมส่ง Baseline Cr/eGFR, Lipid profile, UACR, และตรวจตา/เท้าตั้งแต่ 1st Dx'
        }
      },
      {
        id: 'dm-2',
        step: 'Step 2 (คัดแยกแผนภูมิ)',
        title: 'มีโรคอ้วนรุนแรง / ASCVD / HF / CKD หรือไม่?',
        subtitle: 'BMI ≥ 30 | ASCVD | Heart Failure | CKD (eGFR < 60 หรือ UACR ≥ 200)',
        type: 'decision',
        branches: [
          { label: 'มี & ไม่มีปัญหาค่าใช้จ่าย → แผนภูมิที่ 2', targetId: 'dm-chart2', variant: 'teal' },
          { label: 'ไม่มี หรือ มีปัญหาค่าใช้จ่าย → แผนภูมิที่ 1 (Standard)', targetId: 'dm-std-1', variant: 'primary' }
        ],
        details: {
          summary: 'ตัดสินใจเลือกระหว่างแผนภูมิที่ 2 (Organ Protection) หรือแผนภูมิที่ 1 (Standard Pathway)',
          bullets: [
            'เกณฑ์เข้าแผนภูมิที่ 2: วินิจฉัย T2DM ใหม่ หรือเป็น T2DM อยู่เดิม ร่วมกับ BMI ≥ 30 kg/m², ASCVD (MI/Stroke/PAD/Revascularization), Heart Failure, หรือ CKD (eGFR < 60 และ/หรือ UACR ≥ 200 mg/g)',
            'หากมีปัญหาเรื่องค่าใช้จ่าย / สิทธิการรักษาไม่ครอบคลุม → ให้กลับไปใช้แผนภูมิที่ 1 (Standard Pathway)'
          ],
          thaiNote: 'ในเวชปฏิบัติจริงของไทย การเช็คสิทธิการรักษา (บัตรทอง/ประกันสังคม/จ่ายตรง) เป็นจุดตัดสินสำคัญระหว่างแผนภูมิที่ 1 และ 2'
        }
      },
      {
        id: 'dm-chart2',
        step: 'แผนภูมิที่ 2 (Organ Protection)',
        title: 'เลือกยาตามโรคร่วม (ไม่มีปัญหาค่าใช้จ่าย)',
        subtitle: 'ASCVD/อ้วน → GLP-1 หรือ SGLT2i | HF/CKD → SGLT2i',
        type: 'teal',
        details: {
          summary: 'ใช้เป็นยาเดี่ยวหรือใช้ร่วมกับ Metformin† โดยเลือกตามโรคร่วมเด่นของผู้ป่วย',
          bullets: [
            'โรคหัวใจและหลอดเลือด (ASCVD*): เลือก GLP-1 analog† หรือ SGLT2 inhibitors† (*MI, Stroke, PAD, Any revascularization)',
            'โรคหัวใจล้มเหลว (Heart Failure): เลือก SGLT2 inhibitors† (เช่น Empagliflozin 10 mg, Dapagliflozin 10 mg)',
            'โรคไตเรื้อรัง (CKD — eGFR < 60 และ/หรือ UACR ≥ 200 mg/g): เลือก SGLT2 inhibitors†',
            'โรคอ้วนรุนแรง (BMI ≥ 30 kg/m²): เลือก GLP-1 analog† หรือ SGLT2 inhibitors†',
            '† อาจพิจารณาใช้เป็นยาเดี่ยวหรือใช้ร่วมกับ Metformin (หยุด Metformin เมื่อ eGFR < 30)'
          ],
          thaiNote: 'หากผู้ป่วยมีปัญหาค่าใช้จ่ายหรือเบิกไม่ได้ → ให้กลับไปรักษาตามขั้นตอนในแผนภูมิที่ 1'
        }
      },
      {
        id: 'dm-std-1',
        step: 'แผนภูมิที่ 1 (จุดเริ่มต้นเมื่อวินิจฉัยโรค)',
        title: 'Standard Pathway: แบ่งตามระดับ FPG / A1C ตั้งต้น',
        subtitle: '< 160 / < 8% | ≥ 160 / ≥ 8% | ≥ 200 / ≥ 9% | ≥ 300 / ≥ 10%',
        type: 'decision',
        branches: [
          { label: 'FPG < 160 หรือ A1C < 8.0% → ปรับพฤติกรรม ≤ 3 เดือน', targetId: 'dm-std-lsm', variant: 'primary' },
          { label: 'FPG ≥ 160 หรือ A1C ≥ 8.0% → เริ่ม Metformin', targetId: 'dm-std-mono', variant: 'primary' },
          { label: 'FPG ≥ 200 หรือ A1C ≥ 9.0% → เริ่มยา 2 ชนิด', targetId: 'dm-std-dual', variant: 'primary' },
          { label: 'FPG ≥ 300 หรือ A1C ≥ 10% + อาการ → เริ่ม Insulin', targetId: 'dm-std-ins1', variant: 'danger' }
        ],
        details: {
          summary: 'ขั้นตอนการรักษาเบาหวานชนิดที่ 2 ในผู้ใหญ่ตามแผนภูมิที่ 1 (Thai DM CPG 2566)',
          bullets: [
            'FPG < 160 mg/dL หรือ A1C < 8.0% (ตอน 1st Dx): ทดลองปรับพฤติกรรมชีวิตอย่างเดียวไม่เกิน 3 เดือนก่อน ถ้าไม่ถึง target จึงเริ่มยา',
            'FPG ≥ 160 mg/dL หรือ A1C ≥ 8.0%: ปรับเปลี่ยนพฤติกรรมพร้อมกับเริ่มยา Metformin ทันที',
            'FPG ≥ 200 mg/dL หรือ A1C ≥ 9.0%: ปรับเปลี่ยนพฤติกรรมพร้อมอาจพิจารณาเริ่มยา 2 ชนิดร่วมกันตั้งแต่แรก',
            'FPG ≥ 300 mg/dL หรือ A1C ≥ 10% ร่วมกับมีอาการน้ำตาลสูง (หรือรักษาอยู่แล้วแต่น้ำตาลยัง ≥ 300 / A1C ≥ 10% ± โรค/ภาวะอื่น): ข้ามไปเริ่มยาเม็ดร่วมกับฉีดอินซูลินทันที'
          ],
          thaiNote: 'จำง่าย ๆ สำหรับ 1st Dx: < 160/8% ปรับ LSM 3 เดือน | ≥ 160/8% เริ่ม Metformin | ≥ 200/9% เริ่ม 2 ตัว | ≥ 300/10% + อาการ เริ่ม Insulin'
        }
      },
      {
        id: 'dm-std-lsm',
        step: 'Standard ขั้น 1A',
        title: 'ปรับเปลี่ยนพฤติกรรมชีวิต (LSM) ไม่เกิน 3 เดือน',
        subtitle: 'สำหรับ 1st Dx ที่ FPG < 160 mg/dL หรือ A1C < 8.0%',
        type: 'primary',
        details: {
          summary: 'ให้โอกาสควบคุมน้ำตาลด้วยการปรับพฤติกรรมอย่างเข้มข้นไม่เกิน 3 เดือน แล้วนัดติดตามตามเป้าหมาย',
          bullets: [
            'โภชนบำบัด (Medical Nutrition Therapy): ลดแป้งขัดสี น้ำหวาน ผลไม้หวาน คุมปริมาณพลังงาน',
            'การออกกำลังกาย: แอโรบิก ≥ 150 นาที/สัปดาห์ + เวทเทรนนิ่ง 2–3 วัน/สัปดาห์',
            'เรียนรู้โรคเบาหวานและการดูแลตนเอง (DSME)',
            'ติดตามผลไม่เกิน 3 เดือน: ถ้ายังควบคุมไม่ได้ตามเป้าหมาย (Target A1C) → เริ่มรักษาด้วยยา Metformin (ขั้น 1B)'
          ],
          thaiNote: 'หากผู้ป่วยอ้วนและตั้งใจลดน้ำหนัก 10–15% มีโอกาสเข้าสู่ภาวะเบาหวานระยะสงบ (DM Remission) ได้'
        }
      },
      {
        id: 'dm-std-mono',
        step: 'Standard ขั้น 1B (Monotherapy)',
        title: 'เริ่มยา Metformin (+ ปรับเปลี่ยนพฤติกรรม)',
        subtitle: 'First-line ทุกกรณีที่ไม่มีข้อห้าม (ปรับพฤติกรรมควบคู่เสมอ)',
        type: 'primary',
        details: {
          summary: 'เริ่มยาเดี่ยวตัวแรกคือ Metformin พร้อมปรับเปลี่ยนพฤติกรรมชีวิต',
          bullets: [
            'First-line: Metformin เริ่ม 500 mg OD/BID หลังอาหาร เพื่อลดอาการแน่นท้อง/ถ่ายเหลว (Max 2,000–2,550 mg/day; ห้ามใช้เมื่อ eGFR < 30)',
            'ยาที่เป็นทางเลือก (กรณีทน Metformin ไม่ได้หรือมีข้อห้าม): Sulfonylureas, Glitazones (Pioglitazone), DPP-4 inhibitors, SGLT-2 inhibitors, GLP-1 analog, α-glucosidase inhibitors, หรือ Repaglinide',
            'หากควบคุมไม่ได้ตามเป้าหมายใน 3 เดือน → ก้าวไปขั้นที่ 2 (ยาร่วมกัน 2 ชนิด)'
          ],
          thaiNote: 'Metformin อยู่ในบัญชียาหลักฯ (ก) ราคาถูกมาก ไม่ทำให้น้ำตาลต่ำ และไม่ทำให้น้ำหนักขึ้น'
        }
      },
      {
        id: 'dm-std-dual',
        step: 'Standard ขั้น 2 (Dual Therapy)',
        title: 'ใช้ยาร่วมกัน 2 ชนิด (เพิ่มเสริมกับ Metformin)',
        subtitle: 'ยาตัวที่ 2 ที่ควรใช้: Sulfonylureas หรือ Glitazone (หรือ 6 กลุ่มทางเลือก)',
        type: 'primary',
        details: {
          summary: 'เพิ่มยาตัวที่ 2 ร่วมกับ Metformin (หรือเริ่มพร้อมกันตั้งแต่แรกหาก FPG ≥ 200 หรือ A1C ≥ 9%)',
          bullets: [
            'ยาชนิดที่ 2 ที่ควรใช้ (คุ้มค่า/บัญชียาหลักฯ): Sulfonylureas (เช่น Glipizide, Gliclazide) หรือ Glitazone (Pioglitazone)',
            'ยาที่เป็นทางเลือก 6 กลุ่มตามลำดับในแผนภูมิ: 1) DPP-4 inhibitors, 2) SGLT-2 inhibitors, 3) α-glucosidase inhibitors, 4) Repaglinide, 5) Basal insulin, 6) GLP-1 analog',
            'ข้อควรระวัง: Sulfonylurea ระวัง Hypoglycemia (โดยเฉพาะผู้สูงอายุ/CKD) | Pioglitazone ระวังบวม น้ำหนักขึ้น และห้ามใช้ใน Heart Failure'
          ],
          thaiNote: 'ใน รพ.ชุมชน/รพ.ทั่วไป ยาตัวที่ 2 ในบัญชียาหลักฯ (ก) คือ Glipizide, Gliclazide, และ Pioglitazone'
        }
      },
      {
        id: 'dm-std-triple',
        step: 'Standard ขั้น 3 (Triple Therapy)',
        title: 'ยาเม็ดลดน้ำตาล 3 ชนิด หรือ ยาเม็ด 2 ชนิด + GLP-1 analog',
        subtitle: 'ปรับเพิ่มเมื่อใช้ยา 2 ชนิดแล้วยังไม่ถึงเป้าหมาย',
        type: 'primary',
        details: {
          summary: 'เพิ่มยาชนิดที่ 3 ที่มีกลไกการออกฤทธิ์แตกต่างกัน',
          bullets: [
            'ทางเลือกที่ 1: ยาเม็ดลดน้ำตาล 3 ชนิดที่มีกลไกต่างกัน (เช่น Metformin + SU + Pioglitazone หรือ Metformin + DPP-4i/SGLT2i + SU)',
            'ทางเลือกที่ 2: ยาเม็ดลดน้ำตาล 2 ชนิดร่วมกับ GLP-1 analog',
            'ข้อห้ามสำคัญ: ห้ามใช้ DPP-4 inhibitors ร่วมกับ GLP-1 analog (กลไก Incretin ซ้ำซ้อนกัน)',
            'ตรวจสอบ Adherence และพฤติกรรมอาหารทุกครั้งก่อนปรับขึ้นขั้นที่ 4'
          ],
          thaiNote: 'ในสิทธิบัตรทอง/รพ.ทั่วไป สูตร 3 ตัวที่พบบ่อยคือ Metformin + SU (Glipizide/Gliclazide) + Pioglitazone (หากไม่มี HF/บวม)'
        }
      },
      {
        id: 'dm-std-ins1',
        step: 'Standard ขั้น 4 (Start Insulin)',
        title: 'ยาเม็ด† (± GLP-1 analog) ร่วมกับฉีดอินซูลิน',
        subtitle: 'NPH ก่อนนอน (21.00–23.00 น.) / LAA / ULAA หรือ Premixed 1–2 ครั้ง/วัน',
        type: 'danger',
        details: {
          summary: 'เริ่มอินซูลินเมื่อยาขั้น 3 ไม่ถึงเป้า หรือกรณี FPG ≥ 300 / A1C ≥ 10% ร่วมกับมีอาการ (หรือรักษาอยู่แต่ยัง ≥ 300 / ≥ 10% ± โรค/ภาวะอื่น)',
          bullets: [
            'แบบ Basal Insulin: ฉีดอินซูลิน NPH ก่อนนอน (21.00–23.00 น.) หรือ LAA (เช่น Glargine) หรือ ULAA (เช่น Degludec) เริ่ม 10 units หรือ 0.1–0.2 U/kg/day ปรับเพิ่ม 2 units ทุก 3–7 วันตาม FPG',
            'แบบ Premixed Insulin: ฉีด Premixed human insulin (70/30) หรือ Premixed insulin analog วันละ 1–2 ครั้ง ก่อนอาหารเช้า และ/หรือ เย็น',
            '† อาจพิจารณาให้ Metformin ร่วมด้วยหากไม่มีข้อห้าม (eGFR ≥ 30) เพื่อลดขนาดอินซูลินและลดน้ำหนักขึ้น',
            'หากเปลี่ยนมาใช้ Premixed 2 ครั้ง/วัน ควรพิจารณาหยุด Sulfonylurea เพื่อลดความเสี่ยง Hypoglycemia'
          ],
          thaiNote: 'NPH และ Premixed 70/30 อยู่ในบัญชียาหลักฯ (ก) — สอนเทคนิคการฉีด การเก็บยา และ Rule of 15 แก้ Hypoglycemia ทุกครั้ง'
        }
      },
      {
        id: 'dm-std-ins2',
        step: 'Standard ขั้น 5 (Intensive Insulin / Refer)',
        title: 'ฉีดอินซูลินวันละหลายครั้งเลียนแบบคนปกติ† (Basal-Bolus)',
        subtitle: 'NPH/LAA/ULAA ก่อนนอน + RI/RAA ก่อนอาหารแต่ละมื้อ → ควรส่งต่อผู้เชี่ยวชาญ',
        type: 'success',
        details: {
          summary: 'สูตร Basal-Bolus สำหรับผู้ป่วยที่ยังคุมน้ำตาลไม่ได้ด้วย Basal หรือ Premixed insulin',
          bullets: [
            'Basal: เริ่มฉีด NPH ก่อนนอน หรือ LAA หรือ ULAA ปรับขนาดโดยดูผลระดับน้ำตาลก่อนอาหารเช้า (FPG)',
            'Bolus (Prandial): ฉีด RI หรือ RAA ก่อนอาหารแต่ละมื้อ (อาจเริ่มวันละครั้งก่อนอาหารมื้อหลักก่อน แล้วปรับขนาดโดยดูระดับน้ำตาลหลังอาหาร)',
            '† อาจพิจารณาให้ Metformin ร่วมด้วย | ควรส่งต่อผู้เชี่ยวชาญโรคเบาหวาน',
            'คำย่ออินซูลิน: RAA = Rapid Acting Insulin Analog | RI = Regular Human Insulin | NPH = Neutral Protamine Hagedorn Insulin | LAA = Long Acting Insulin Analog | ULAA = Ultra-Long Acting Insulin'
          ],
          thaiNote: 'ต้องมีเครื่องเจาะน้ำตาลปลายนิ้ว (SMBG) อย่างสม่ำเสมอ และติดตามใกล้ชิดเพื่อป้องกัน Severe Hypoglycemia'
        }
      }
    ]
  },

  lifestyleModification: {
    guidelineNote: 'แนวทางเวชปฏิบัติสำหรับโรคเบาหวาน พ.ศ. 2566 (บทที่ 5–6: พฤติกรรมการดำเนินชีวิต & DM Remission)',
    pillars: [
      {
        category: 'โภชนบำบัด (Medical Nutrition Therapy)',
        icon: '🥗',
        target: 'จานอาหารสุขภาพ 2:1:1 · ลดพลังงาน 500–750 kcal/วัน (หากอ้วน)',
        bullets: [
          'ใช้หลักจานอาหารสุขภาพ 2:1:1: ผักใบเขียว 2 ส่วน, ข้าว/แป้งไม่ขัดสี 1 ส่วน (ข้าวกล้อง/ข้าวไรซ์เบอร์รี่), เนื้อสัตว์ไขมันต่ำ/ปลา/เต้าหู้ 1 ส่วน',
          'งด/หลีกเลี่ยงเครื่องดื่มรสหวาน น้ำอัดลม ชานมไข่มุก น้ำผลไม้กล่อง และขนมหวานที่มีน้ำตาลสูง (Free sugars < 5% ของพลังงานรวม)',
          'จำกัดผลไม้รสหวานจัด (ทุเรียน มะม่วงสุก ลำไย องุ่น) เลือกผลไม้ดัชนีน้ำตาลต่ำ เช่น ฝรั่ง แอปเปิล แก้วมังกร มื้อละ 1 ส่วน (ขนาด 1 กำปั้น)',
          'เพิ่มใยอาหาร ≥ 14 กรัมต่อ 1,000 กิโลแคลอรี และลดโซเดียม < 2,000 มก./วัน (< 1 ช้อนชาเกลือ)'
        ]
      },
      {
        category: 'การควบคุมน้ำหนัก & DM Remission',
        icon: '⚖️',
        target: 'ลดน้ำหนัก ≥ 5–10% (หรือ 10–15% เพื่อหวังเบาหวานระยะสงบ)',
        bullets: [
          'ผู้ป่วยที่มีน้ำหนักเกินหรืออ้วน (BMI ≥ 23 หรือ ≥ 25 kg/m²): ตั้งเป้าลดน้ำหนักอย่างน้อย 5% ใน 3–6 เดือน จะช่วยลด HbA1c, BP และไขมันอย่างมีนัยสำคัญ',
          'หากเป็น T2DM มาไม่นาน (< 6 ปี) และลดน้ำหนักได้ 10–15% มีโอกาสเข้าสู่ภาวะเบาหวานระยะสงบ (DM Remission: A1C < 6.5% ต่อเนื่อง ≥ 3 เดือนโดยไม่ต้องใช้ยา)',
          'ควบคุมรอบเอว: ชาย < 90 ซม., หญิง < 80 ซม.'
        ]
      },
      {
        category: 'การออกกำลังกาย (Physical Activity)',
        icon: '🏃',
        target: 'แอโรบิก ≥ 150 นาที/สัปดาห์ + เวทเทรนนิ่ง ≥ 2 วัน/สัปดาห์',
        bullets: [
          'ออกกำลังกายแบบแอโรบิกความหนักปานกลาง (เดินเร็ว ปั่นจักรยาน ว่ายน้ำ) ≥ 150 นาที/สัปดาห์ กระจายอย่างน้อย 3 วัน/สัปดาห์ และไม่เว้นว่างติดต่อกันเกิน 2 วัน',
          'ออกกำลังกายแบบแรงต้าน (Resistance/Weight training) 2–3 วัน/สัปดาห์ (วันเว้นวัน) เพื่อเพิ่มมวลกล้ามเนื้อและลดภาวะดื้ออินซูลิน',
          'ลดพฤติกรรมเนือยนิ่ง: ลุกขึ้นเดินหรือยืดเหยียดทุก 30 นาทีหากนั่งทำงานนาน',
          'ผู้สูงอายุควรเพิ่มการฝึกทรงตัวและความยืดหยุ่น (Flexibility & Balance) 2–3 วัน/สัปดาห์'
        ]
      },
      {
        category: 'งดบุหรี่ แอลกอฮอล์ และการนอนหลับ',
        icon: '🚭',
        target: 'งดบุหรี่ 100% · นอน 7–8 ชม./คืน',
        bullets: [
          'งดสูบบุหรี่และบุหรี่ไฟฟ้าทุกชนิดโดยเด็ดขาด (ลดความเสี่ยง CVD และไตเสื่อมอย่างชัดเจน)',
          'จำกัดแอลกอฮอล์ (ชาย ≤ 2 ดื่มมาตรฐาน/วัน, หญิง ≤ 1 ดื่ม/วัน) และห้ามดื่มขณะท้องว่าง โดยเฉพาะผู้ที่ได้ Sulfonylurea หรือ Insulin เพราะเสี่ยงน้ำตาลต่ำรุนแรงช่วงกลางคืน',
          'นอนหลับให้เพียงพอ 7–8 ชั่วโมง/คืน และคัดกรองภาวะหยุดหายใจขณะหลับ (OSA) หากนอนกรนหรืออ้วน'
        ]
      }
    ]
  },

  patientAdvise: [
    {
      topic: 'การกินยาและฉีดยาอย่างถูกต้อง',
      icon: '💊',
      bullets: [
        'กินยา/ฉีดยาให้ตรงเวลาและสม่ำเสมอ ห้ามหยุดยาหรือลดยาเองแม้ระดับน้ำตาลจะปกติแล้ว',
        'Metformin: กินพร้อมหรือหลังอาหารทันทีเพื่อลดอาการคลื่นไส้/ถ่ายเหลว (อาการมักดีขึ้นใน 1–2 สัปดาห์)',
        'SGLT2i: ดื่มน้ำให้เพียงพอ รักษาความสะอาดจุดซ่อนเร้นหลังปัสสาวะ เพื่อลดโอกาสติดเชื้อรา/ทางเดินปัสสาวะ',
        'Insulin: สลับตำแหน่งฉีดบริเวณหน้าท้องทุกครั้งเพื่อป้องกันก้อนไต (Lipohypertrophy), ปากกาที่เปิดใช้แล้วเก็บอุณหภูมิห้องได้ ~28 วัน (ห้ามแช่ช่องแข็ง)'
      ]
    },
    {
      topic: 'การรับมือภาวะน้ำตาลต่ำ (Rule of 15) — สำคัญมากในคนได้ SU / Insulin',
      icon: '🍬',
      bullets: [
        'สังเกตอาการเตือน: ใจสั่น เหงื่อแตก มือสั่น หวิว หิวจัด ตาพร่า สับสน',
        'หากรู้สึกตัวดีและน้ำตาล < 70 mg/dL → ใช้หลัก Rule of 15: กินคาร์โบไฮเดรตดูดซึมเร็ว 15 กรัม (เช่น น้ำหวาน/น้ำผลไม้ 120–150 มล., น้ำผึ้ง 1 ช้อนโต๊ะ, หรือลูกอม 3 เม็ด)',
        'รอ 15 นาทีแล้วเจาะน้ำตาลซ้ำ หากยัง < 70 mg/dL ให้กินซ้ำอีก 15 กรัม เมื่อหายแล้วให้กินมื้ออาหารหลักหรือของว่างรองท้อง',
        'หากซึม หมดสติ หรือกลืนไม่ได้ → ห้ามกรอกน้ำ/อาหารเข้าปาก ให้รีบนำส่ง ER ทันที'
      ]
    },
    {
      topic: 'การดูแลเท้าและตรวจคัดกรองประจำปี',
      icon: '🦶',
      bullets: [
        'ตรวจดูฝ่าเท้าและซอกนิ้วเท้าทุกวัน (ใช้กระจกส่องหรือให้ญาติช่วยดู) ล้างเท้าด้วยน้ำสบู่อ่อน ๆ และเช็ดซอกนิ้วให้แห้งสนิท',
        'ห้ามเดินเท้าเปล่าแม้ในบ้าน สวมรองเท้าหุ้มส้นที่พอดีไม่บีบรัด และห้ามตัดเล็บขบ/ตาปลาเอง',
        'มาตรวจตา (Fundus exam), ตรวจเท้า, และตรวจปัสสาวะ/ไต อย่างน้อยปีละ 1 ครั้ง แม้ไม่มีอาการผิดปกติ'
      ]
    },
    {
      topic: 'Sick-Day Rules & อาการที่ต้องรีบมาโรงพยาบาลก่อนนัด',
      icon: '🚨',
      bullets: [
        'เมื่อเจ็บป่วยเฉียบพลัน (ไข้สูง ท้องเสีย อาเจียน กินไม่ได้): ดื่มน้ำให้เพียงพอ ห้ามหยุดอินซูลินเอง และควรพักยา Metformin / SGLT2i ชั่วคราวแล้วรีบปรึกษาแพทย์ (ป้องกัน Lactic acidosis / Euglycemic DKA)',
        'รีบมา ER ทันทีหาก: ซึม หอบลึก คลื่นไส้อาเจียน ปวดท้องมาก, น้ำตาล > 300 mg/dL ต่อเนื่อง, หรือมีแผลที่เท้าบวมแดง/มีหนอง/มีไข้'
      ]
    }
  ]
};
