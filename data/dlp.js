window.AMBOSS = window.AMBOSS || {};

window.AMBOSS.DLP = {
  id: 'dlp',
  code: 'DLP',
  title: 'Dyslipidemia',
  thaiTitle: 'ภาวะไขมันในเลือดผิดปกติ',
  guidelineRef: 'แนวทางเวชปฏิบัติการบำบัดภาวะไขมันผิดปกติในเลือดเพื่อป้องกันโรคหัวใจและหลอดเลือด พ.ศ. 2567 (2024 RCPT Dyslipidemia CPG)',
  accent: '#b45309',
  summary: 'ความผิดปกติของระดับไขมันในเลือด (LDL-C สูง, TG สูง, หรือ HDL-C ต่ำ) หัวใจสำคัญของการรักษาตาม RCPT 2567 คือการแบ่งระดับความเสี่ยง ASCVD เพื่อกำหนดเป้าหมาย LDL-C ("The Lower, The Better") และเลือกความแรงของ Statin ให้เหมาะสม',

  highYieldPearls: [
    'Very High Risk ASCVD (ACS, CCS+multivessel, Stroke+ASCVD): เป้าหมาย LDL-C < 55 mg/dL และลดจาก Baseline ≥ 50%',
    'High Risk ASCVD หรือ DM อายุ ≥ 40 ปี (หรือมีปัจจัยเสี่ยง): เป้าหมาย LDL-C < 70 mg/dL',
    'CKD 3a–5ND อายุ ≥ 50 ปี (LDL ≥ 100) หรือ Thai CV Risk ≥ 10%: เป้าหมาย LDL-C < 100 mg/dL',
    'LDL-C ≥ 190 mg/dL (สงสัย FH): เริ่ม High-intensity statin ทันทีโดยไม่ต้องคำนวณ CV Risk',
    'TG ≥ 500 mg/dL: เสี่ยง Acute Pancreatitis → เริ่ม Fibrate (เช่น Fenofibrate) ทันที! (ห้ามใช้ Gemfibrozil ร่วมกับ Statin)',
    'ติดตาม Lipid profile หลังเริ่ม/ปรับยาที่ 4–6 สัปดาห์ (ไม่จำเป็นต้องตรวจ CK/LFT ซ้ำเป็นประจำหากไม่มีอาการ)'
  ],

  diagnosis: {
    criteria: [
      {
        test: 'LDL-C (เป้าหมายหลักในการรักษา)',
        normal: '< 100 mg/dL (Optimal)',
        prediabetes: '130–159 (Borderline)',
        diabetes: '≥ 160 (High) | ≥ 190 (Very High / FH)',
        note: 'คำนวณได้จาก Friedewald (LDL = TC - HDL - TG/5) เมื่อ TG < 400 mg/dL หาก TG ≥ 400 ต้องส่ง Direct LDL-C และดู Non-HDL-C ร่วมด้วย',
        highYield: true
      },
      {
        test: 'Triglycerides (TG)',
        normal: '< 150 mg/dL',
        prediabetes: '150–499 mg/dL (Mild–Mod)',
        diabetes: '≥ 500 mg/dL (Severe — เสี่ยง Pancreatitis)',
        note: 'หากส่ง Non-fasting lipid แล้ว TG > 400 mg/dL ให้เจาะซ้ำแบบ Fasting 9–12 ชม.',
        highYield: true
      },
      {
        test: 'HDL-C',
        normal: 'ชาย ≥ 40 | หญิง ≥ 50 mg/dL',
        prediabetes: '—',
        diabetes: 'ชาย < 40 | หญิง < 50 mg/dL (Low HDL)',
        note: 'HDL ต่ำเป็น Risk marker ของ ASCVD เน้นปรับพฤติกรรม (ออกกำลังกาย งดบุหรี่ ลดน้ำหนัก) ไม่มียาเพิ่ม HDL ที่ลด CV event ชัดเจน',
        highYield: false
      },
      {
        test: 'Non-HDL-C (TC − HDL-C)',
        normal: 'Target = LDL target + 30 mg/dL',
        prediabetes: 'เช่น ถ้าเป้า LDL < 70 → Non-HDL < 100',
        diabetes: 'เป้าหมายรอง (Secondary target)',
        note: 'สะท้อนอนุภาค Atherogenic lipoproteins ทั้งหมด มีประโยชน์มากในผู้ป่วย DM, อ้วน หรือ TG สูง',
        highYield: true
      }
    ],
    confirmationRules: [
      'คัดกรอง Lipid profile ในผู้ใหญ่ไทยอายุ ≥ 35 ปีทุกคน (หรืออายุน้อยกว่านี้หากมี DM, HTN, อ้วน, สูบบุหรี่, หรือประวัติครอบครัวเป็น CVD ก่อนวัยอันควร)',
      'ก่อนเริ่มยาลดไขมัน ต้องคัดกรอง Secondary causes เสมอ: Uncontrolled DM, Hypothyroidism (ส่ง TSH), Nephrotic syndrome (UA), Cholestatic liver disease (LFT), ดื่มแอลกอฮอล์หนัก, ยา (Steroids, Thiazide, Beta-blocker, Protease inhibitors)',
      'ตรวจ Baseline ALT (LFT) ก่อนเริ่ม Statin ทุกราย ส่วน CK ตรวจเฉพาะผู้ที่มีความเสี่ยงสูงหรือมีอาการปวดกล้ามเนื้อ'
    ]
  },

  whenToStart: [
    {
      scenario: 'Clinical ASCVD (ACS, Stable CAD, Ischemic Stroke/TIA, PAD)',
      action: 'เริ่ม High-Intensity Statin ทันที (Atorvastatin 40–80 mg หรือ Rosuvastatin 20–40 mg)',
      tag: 'Secondary Prevention',
      highYield: true
    },
    {
      scenario: 'LDL-C ≥ 190 mg/dL (Severe Hypercholesterolemia / สงสัย FH)',
      action: 'เริ่ม High-Intensity Statin ทันทีโดยไม่ต้องคำนวณ Thai CV Risk Score',
      tag: 'High-Intensity Statin',
      highYield: true
    },
    {
      scenario: 'Diabetes Mellitus อายุ ≥ 40 ปี (หรือ < 40 ปีที่มีปัจจัยเสี่ยง ASCVD)',
      action: 'เริ่ม Moderate-to-High Intensity Statin (High-intensity หากมีหลายปัจจัยเสี่ยง/อวัยวะเสื่อม)',
      tag: 'DM Statin Benefit',
      highYield: true
    },
    {
      scenario: 'CKD ระยะ 3a–5ND (eGFR < 60 ยังไม่ฟอกไต) อายุ ≥ 50 ปี และ LDL-C ≥ 100 mg/dL',
      action: 'เริ่ม Moderate-Intensity Statin (เช่น Atorvastatin 20 mg หรือ Simvastatin 20–40 mg) ± Ezetimibe',
      tag: 'CKD Statin Benefit',
      highYield: true
    },
    {
      scenario: 'ประชากรทั่วไป → ประเมิน Thai CV Risk Score ≥ 10%',
      action: 'ปรับพฤติกรรม + เริ่ม Moderate-Intensity Statin (หาก Thai CV Risk < 10% ให้ปรับพฤติกรรมก่อน พิจารณายาถ้า LDL ยัง ≥ 160–190)',
      tag: 'Thai CV Risk ≥ 10%',
      highYield: true
    },
    {
      scenario: 'Triglycerides ≥ 500 mg/dL (โดยเฉพาะ ≥ 1,000 mg/dL)',
      action: 'คุมอาหารไขมันต่ำ งดแอลกอฮอล์ คุมเบาหวาน + เริ่ม Fenofibrate ทันทีเพื่อป้องกัน Acute Pancreatitis',
      tag: 'Prevent Pancreatitis',
      highYield: true
    }
  ],

  endGoals: [
    {
      group: 'Very High Risk ASCVD (ACS, Multivessel CAD, Stroke+ASCVD)',
      a1c: 'LDL-C < 55 mg/dL',
      fpg: 'และลดลง ≥ 50% จาก Baseline',
      ppg: 'Non-HDL-C < 85 mg/dL',
      note: 'หากใช้ Max Statin แล้วยังไม่ถึงเป้า → เพิ่ม Ezetimibe → พิจารณา PCSK9i',
      highYield: true
    },
    {
      group: 'High Risk ASCVD (Non-cardioembolic stroke/TIA ที่มี atherosclerosis)',
      a1c: 'LDL-C < 70 mg/dL',
      fpg: 'และลดลง ≥ 50% จาก Baseline',
      ppg: 'Non-HDL-C < 100 mg/dL',
      note: 'ใช้ High-intensity statin เป็นแกนหลัก',
      highYield: true
    },
    {
      group: 'Diabetes Mellitus (อายุ ≥ 40 ปี หรือมีปัจจัยเสี่ยง)',
      a1c: 'LDL-C < 70 mg/dL',
      fpg: '(หากมี ASCVD ร่วมด้วย → < 55 mg/dL)',
      ppg: 'Non-HDL-C < 100 mg/dL',
      note: 'ลดลง ≥ 50% ในกลุ่มเสี่ยงสูงมาก',
      highYield: true
    },
    {
      group: 'CKD ระยะ 3a–5ND (อายุ ≥ 50 ปี, ยังไม่ฟอกไต)',
      a1c: 'LDL-C < 100 mg/dL',
      fpg: 'หรือลดลง ≥ 30–50%',
      ppg: 'Non-HDL-C < 130 mg/dL',
      note: 'หลีกเลี่ยงการเริ่ม Statin ใหม่ในผู้ป่วยที่ฟอกไต (ESRD on HD) แล้ว ยกเว้นกินอยู่ก่อนแล้วให้กินต่อได้',
      highYield: true
    },
    {
      group: 'Primary Prevention (Thai CV Risk ≥ 10%)',
      a1c: 'LDL-C < 100 mg/dL',
      fpg: 'หรือลดลง ≥ 30% จาก Baseline',
      ppg: 'Non-HDL-C < 130 mg/dL',
      note: 'คำนวณความเสี่ยงด้วย Thai CV Risk Score ในแท็บ Calculators ได้เลย',
      highYield: true
    },
    {
      group: 'Severe Hypercholesterolemia / FH (LDL ≥ 190)',
      a1c: 'LDL-C < 100 mg/dL (< 70 หรือ < 55 ถ้ามี ASCVD)',
      fpg: 'ลดลง ≥ 50% จาก Baseline',
      ppg: 'คัดกรองสมาชิกในครอบครัวด้วย',
      note: 'มักต้องใช้ High-intensity statin + Ezetimibe',
      highYield: false
    }
  ],

  flowchart: {
    subtitle: 'แนวทางการจัดการภาวะไขมันผิดปกติตาม RCPT 2567 — คลิกแต่ละโหนดเพื่อดูรายละเอียด',
    nodes: [
      {
        id: 'dlp-1',
        step: 'Step 1',
        title: 'ตรวจ Lipid Profile & Rule out Secondary Causes',
        subtitle: 'เช็ก DM, Hypothyroidism, Nephrotic, Liver, Alcohol + เช็ก TG ≥ 500?',
        type: 'start',
        details: {
          summary: 'ประเมินผลไขมันทั้ง 4 ตัว พร้อมหาสาเหตุทุติยภูมิและคัดกรองความเสี่ยงตับอ่อนอักเสบ',
          bullets: [
            'หาก TG ≥ 500 mg/dL → รีบจัดการ TG ก่อนด้วยงดแอลกอฮอล์ คุมแป้ง/น้ำตาล/ไขมัน และให้ Fenofibrate',
            'ส่ง Baseline ALT ก่อนเริ่มยา Statin ทุกราย',
            'เน้น Lifestyle modification ทุกราย: ลดไขมันอิ่มตัว/ไขมันทรานส์ ลดน้ำตาลและคาร์โบไฮเดรตขัดสี ออกกำลังกาย 150 นาที/สัปดาห์'
          ],
          thaiNote: 'ในไทยพบภาวะ Hypothyroidism และ Uncontrolled DM เป็นสาเหตุของ LDL/TG สูงบ่อยมาก — อย่าลืมเช็กก่อนเพิ่มยา!'
        }
      },
      {
        id: 'dlp-2',
        step: 'Step 2',
        title: 'จัดกลุ่มความเสี่ยง ASCVD (Risk Stratification)',
        subtitle: 'แยก Secondary Prevention vs Primary Prevention (DM/CKD/FH/Thai CV Risk)',
        type: 'decision',
        branches: [
          { label: 'Very High / High Risk (ASCVD, FH, DM เสี่ยงสูง)', targetId: 'dlp-3a', variant: 'danger' },
          { label: 'Moderate–High Risk (DM, CKD, Thai CV ≥ 10%)', targetId: 'dlp-3b', variant: 'primary' }
        ],
        details: {
          summary: 'จัดกลุ่มเพื่อกำหนดความแรงของ Statin และเป้าหมาย LDL-C',
          bullets: [
            'กลุ่ม High-Intensity Statin (ลด LDL ≥ 50%): Atorvastatin 40–80 mg, Rosuvastatin 20–40 mg',
            'กลุ่ม Moderate-Intensity Statin (ลด LDL 30–49%): Atorvastatin 10–20 mg, Rosuvastatin 5–10 mg, Simvastatin 20–40 mg, Pitavastatin 2–4 mg',
            'ใช้ Thai CV Risk Calculator สำหรับผู้ที่ไม่มี ASCVD, DM, CKD, และ LDL < 190'
          ],
          thaiNote: 'Atorvastatin และ Simvastatin อยู่ในบัญชียาหลักฯ (ก) — ระวัง Drug interaction ของ Simvastatin กับ Amlodipine (ห้าม Simva > 20 mg เมื่อกินคู่ Amlodipine!)'
        }
      },
      {
        id: 'dlp-3a',
        step: 'High-Intensity Track',
        title: 'เริ่ม High-Intensity Statin ทันที',
        subtitle: 'Atorvastatin 40–80 mg หรือ Rosuvastatin 20–40 mg OD',
        type: 'danger',
        details: {
          summary: 'สำหรับผู้ป่วย Clinical ASCVD, LDL ≥ 190 (FH), หรือ DM ที่มีความเสี่ยงสูงมาก',
          bullets: [
            'เป้าหมาย: LDL-C < 55 mg/dL (Very High Risk) หรือ < 70 mg/dL (High Risk) และลดลง ≥ 50%',
            'Atorvastatin ไม่ต้องปรับขนาดตามไต (Renal-safe) และกินเวลาไหนก็ได้ของวัน',
            'หากผู้ป่วยอายุ > 75 ปี หรือเสี่ยง Myopathy สูง อาจเริ่ม Moderate-intensity แล้วค่อยปรับขึ้นตามความทนยา'
          ],
          thaiNote: 'ในคนเอเชีย/คนไทย Rosuvastatin 20 mg ให้ระดับยาในเลือดสูงกว่าคนตะวันตก จึงมักใช้ max 20 mg ก่อนพิจารณา 40 mg'
        }
      },
      {
        id: 'dlp-3b',
        step: 'Moderate-Intensity Track',
        title: 'เริ่ม Moderate-Intensity Statin',
        subtitle: 'Atorvastatin 10–20 mg | Simvastatin 20–40 mg | Rosuvastatin 5–10 mg',
        type: 'primary',
        details: {
          summary: 'สำหรับผู้ป่วย DM ทั่วไป, CKD 3a–5ND, หรือ Thai CV Risk ≥ 10%',
          bullets: [
            'เป้าหมาย: DM < 70 mg/dL | CKD หรือ Thai CV Risk ≥ 10% < 100 mg/dL',
            'Simvastatin ต้องกินก่อนนอน (hs) และระวัง CYP3A4 inhibitors (ห้ามเกิน 20 mg ถ้าร่วมกับ Amlodipine)',
            'หาก Thai CV Risk < 10% และ LDL < 160 → เน้น Lifestyle modification และตรวจซ้ำใน 6–12 เดือน'
          ],
          thaiNote: 'หากผู้ป่วยกิน Amlodipine อยู่ด้วย แนะนำเลือก Atorvastatin แทน Simvastatin เพื่อความปลอดภัยและกินพร้อมยาความดันตอนเช้าได้'
        }
      },
      {
        id: 'dlp-4',
        step: 'Step 3 (4–6 สัปดาห์)',
        title: 'ติดตาม Lipid Profile ที่ 4–6 สัปดาห์',
        subtitle: 'เช็ก Adherence, อาการปวดกล้ามเนื้อ (SAMS), และเป้าหมาย LDL-C',
        type: 'teal',
        details: {
          summary: 'ประเมินการตอบสนองต่อยาและปรับเพิ่มขนาดหากยังไม่ถึงเป้าหมาย',
          bullets: [
            'หากยังไม่ได้ Max tolerated statin → ปรับเพิ่มขนาด Statin ก่อน',
            'หากได้ Max tolerated statin แล้วยังไม่ถึงเป้า → เพิ่ม Ezetimibe 10 mg OD (ช่วยลด LDL เพิ่มอีก ~18–25%)',
            'หากเกิด Statin-associated muscle symptoms (SAMS): หยุดยาชั่วคราว 2–4 สัปดาห์ ตรวจ CK หากหายแล้วให้ Rechallenge ด้วย Statin ตัวอื่น (เช่น Pitavastatin, Rosuvastatin low dose หรือวันเว้นวัน)'
          ],
          thaiNote: 'ไม่จำเป็นต้องเจาะ ALT/CK ซ้ำทุกครั้งในผู้ที่ไม่มีอาการ เจาะเฉพาะเมื่อมีอาการปวดกล้ามเนื้อ อ่อนเพลีย หรือตัวเหลืองตาเหลือง'
        }
      },
      {
        id: 'dlp-5',
        step: 'Step 4 (Advanced)',
        title: 'ยังไม่ถึงเป้าใน Very High Risk → พิจารณา PCSK9i / Bempedoic Acid',
        subtitle: 'Evolocumab / Alirocumab / Inclisiran (ฉีดใต้ผิวหนัง)',
        type: 'success',
        details: {
          summary: 'ยาลดไขมันขั้นสูงสำหรับผู้ป่วยความเสี่ยงสูงมากหรือ Statin intolerance',
          bullets: [
            'PCSK9 inhibitors (Evolocumab, Alirocumab ฉีดทุก 2–4 สัปดาห์; Inclisiran ฉีดทุก 6 เดือน): ลด LDL เพิ่มได้อีก ~50–60%',
            'Bempedoic acid: ทางเลือกชนิดกินสำหรับผู้ที่ทน Statin ไม่ได้ (ระวัง Gout/Hyperuricemia)',
            'เมื่อคุมได้ตามเป้าหมายคงที่ → ติดตาม Lipid profile ทุก 6–12 เดือน'
          ],
          thaiNote: 'ยากลุ่ม PCSK9i อยู่นอกบัญชียาหลักฯ และราคาสูง มักพิจารณาโดยอายุรแพทย์โรคหัวใจ/ต่อมไร้ท่อในผู้ป่วย Very High Risk หรือ FH'
        }
      }
    ]
  }
};
