window.AMBOSS = window.AMBOSS || {};

window.AMBOSS.OPD = {
  diseases: {
    dm: {
      label: 'DM (เบาหวาน)',
      firstDx: {
        hx: [
          'อาการน้ำตาลสูง: ปัสสาวะบ่อย (Polyuria), หิวน้ำบ่อย (Polydipsia), น้ำหนักลดผิดปกติ, ตาพร่ามัว, แผลหายช้า, ชาปลายมือปลายเท้า',
          'อาการฉุกเฉิน (Rule out DKA/HHS): คลื่นไส้อาเจียน ปวดท้อง หอบลึก ซึม',
          'ประวัติครอบครัวโรคเบาหวาน โรคหัวใจและหลอดเลือด และประวัติเบาหวานขณะตั้งครรภ์ (GDM)',
          'พฤติกรรมสุขภาพ: การกินแป้ง/น้ำหวาน/ผลไม้หวาน, การออกกำลังกาย, สูบบุหรี่, ดื่มแอลกอฮอล์',
          'ยาที่ใช้อยู่ปัจจุบัน: โดยเฉพาะ Steroids, ยาชุด/ยาหม้อ, ยาจิตเวช (Atypical antipsychotics), Thiazide'
        ],
        pe: [
          'Vital signs: BP (วัดทั้งสองแขน/ท่ายืนถ้าสงสัย Autonomic neuropathy), HR, BW, Height, BMI (Asian cutoff ≥ 23 Overweight, ≥ 25 Obese), รอบเอว (ชาย < 90, หญิง < 80 ซม.)',
          'Skin: Acanthosis nigricans (คอ/รักแร้ — บ่งชี้ Insulin resistance), Skin tags, การติดเชื้อราผิวหนัง',
          'Eye exam: ส่งตรวจจอประสาทตา (Dilated fundoscopy / Fundus camera) ทันทีเมื่อวินิจฉัย T2DM',
          'Foot exam: ตรวจผิวหนัง แผล เท้าผิดรูป ชีพจรหลังเท้า (DP/PT pulse) และ 10-g Monofilament test',
          'CV & General: ฟังเสียงหัวใจ/ปอด, เช็กขาบวม, ตรวจต่อมไทรอยด์, ตรวจฟัน/เหงือก'
        ],
        labs: [
          'ยืนยันและประเมินระดับน้ำตาล: FPG + HbA1c (หากมี Thalassemia/Anemia ดู CBC ร่วมด้วย)',
          'การทำงานของไต: Serum Creatinine + eGFR, Urine Albumin-to-Creatinine Ratio (UACR) และ UA (ดู Ketone/Protein/Infection)',
          'ไขมันและตับ: Fasting Lipid Profile (TC, TG, HDL, LDL), LFT (ALT/AST — คัดกรอง MASLD และก่อนเริ่ม Statin)',
          'หัวใจ: 12-lead ECG (โดยเฉพาะถ้ามี HTN, อายุมาก, หรือมีอาการเหนื่อย/เจ็บหน้าอก)',
          'อื่น ๆ ตามข้อบ่งชี้: Electrolytes (ถ้าจะเริ่ม ACEi/ARB/SGLT2i), TSH (ถ้าสงสัยไทรอยด์)'
        ]
      },
      followUp: {
        hx: [
          'ประเมิน Adherence: กิน/ฉีดยาสม่ำเสมอไหม? เวลาฉีดยา/เก็บอินซูลินถูกต้องหรือไม่? ลืมยาบ่อยไหม?',
          'คัดกรอง Hypoglycemia: ใจสั่น เหงื่อแตก หวิว มือสั่น หน้ามืด (โดยเฉพาะช่วงกลางดึกหรือก่อนอาหาร — ถามทุกนัดในคนได้ SU/Insulin!)',
          'อาการข้างเคียงของยา: ท้องเสีย/แน่นท้อง (Metformin), คัน/ตกขาว (SGLT2i), ขาบวม (Pioglitazone)',
          'อาการภาวะแทรกซ้อน: ตาพร่า, ชาปลายเท้า, เจ็บหน้าอก, เหนื่อยง่ายนอนราบไม่ได้, ปัสสาวะเป็นฟอง',
          'ทบทวนสมุดจดน้ำตาลปลายนิ้ว (SMBG) และพฤติกรรมอาหาร/ออกกำลังกาย'
        ],
        pe: [
          'BP, HR, น้ำหนักตัว (เปรียบเทียบกับนัดก่อน — ลดหรือขึ้น?), BMI',
          'ตรวจบริเวณฉีดอินซูลิน (ดู Lipohypertrophy / ก้อนไตใต้ผิวหนัง)',
          'ตรวจเท้า (Foot inspection) ทุกนัด และตรวจ Monofilament + ชีพจรเท้าอย่างน้อยปีละ 1 ครั้ง',
          'ตรวจจอประสาทตา (Fundus exam) อย่างน้อยปีละ 1 ครั้ง (หรือทุก 1–2 ปีหากปกติ)'
        ],
        labs: [
          'FPG: ทุกนัด หรือทุก 3 เดือน (SMBG ตามความเหมาะสม)',
          'HbA1c: ทุก 3 เดือน (หากยังคุมไม่ถึงเป้าหรือเพิ่งปรับยา) | ทุก 6 เดือน (หากคุมได้คงที่ตามเป้า)',
          'ประจำปี (Annual screening): Cr/eGFR, UACR, Lipid profile, LFT, (และ Vitamin B12 หากกิน Metformin นาน > 4 ปี)'
        ]
      }
    },
    htn: {
      label: 'HTN (ความดันโลหิตสูง)',
      firstDx: {
        hx: [
          'ยืนยันประวัติความดันสูง: วัดที่ไหน ค่าเท่าไร มีเครื่องวัดที่บ้าน (HBPM) หรือไม่',
          'คัดกรองอาการ HMOD / ฉุกเฉิน: เจ็บแน่นหน้าอก เหนื่อยหอบนอนราบไม่ได้ ปวดศีรษะรุนแรง ตาพร่า แขนขาอ่อนแรง พูดไม่ชัด ปัสสาวะเป็นฟอง',
          'คัดกรอง Secondary HTN: นอนกรน/ง่วงกลางวัน (OSA), เหงื่อแตกใจสั่นปวดหัวเป็นพัก ๆ (Pheo), กล้ามเนื้ออ่อนแรงจาก K+ ต่ำ (Primary aldosteronism), ประวัติโรคไต',
          'ซักยาและสารที่ทำให้ความดันขึ้น: NSAIDs, Steroids, ยาลดคัดจมูก, ยาคุมกำเนิด, สมุนไพร/ยาชุด, แอลกอฮอล์, อาหารเค็ม/ผงชูรส',
          'ประเมินปัจจัยเสี่ยง CV: สูบบุหรี่, DM, DLP, ประวัติครอบครัวเป็น CAD/Stroke ก่อนวัยอันควร'
        ],
        pe: [
          'วัด Office BP อย่างถูกวิธี (นั่งพัก 5 นาที วัด 2 ครั้งห่าง 1 นาที) ครั้งแรกวัดแขนทั้ง 2 ข้าง และวัดท่ายืนในผู้สูงอายุ/DM',
          'BMI, รอบเอว, HR (คลำชีพจรดู Regular/Irregular คัดกรอง AF)',
          'CV exam: ฟังเสียงหัวใจ (S4, Murmur), คลำ PMI (ดู LVH), ฟัง Renal artery bruit บริเวณหน้าท้อง, คลำ Femoral/Pedal pulse (ดู Radio-femoral delay / PAD)',
          'Eye & General: Fundoscopy (Hypertensive retinopathy), ฟังปอด (Crackles), เช็กขาบวม, ตรวจต่อมไทรอยด์ และ Cushingoid features'
        ],
        labs: [
          'พื้นฐานทุกราย (Basic workup): Serum Creatinine + eGFR, Electrolytes (Na+, K+ — คัดกรอง HypoK จาก Hyperaldosteronism!), FPG (หรือ HbA1c), Fasting Lipid Profile',
          'ปัสสาวะ: Urinalysis (ดู Proteinuria, Hematuria) ± UACR (ตรวจความเสียหายไตระยะต้น)',
          'หัวใจ: 12-lead ECG ทุกราย (คัดกรอง LVH, AF, Old MI)',
          'อื่น ๆ ตามข้อบ่งชี้: Uric acid (ก่อนเริ่ม Thiazide), TSH, CXR / Echocardiogram (ถ้าสงสัย HF/LVH)'
        ]
      },
      followUp: {
        hx: [
          'ขอดูสมุดจดความดันที่บ้าน (HBPM) ทุกครั้ง — เทียบกับ Office BP เพื่อคัดกรอง White-coat / Masked effect',
          'ประเมิน Adherence และผลข้างเคียงยา: ไอแห้ง (ACEi), ขาบวม (Amlodipine), หน้ามืดเวลาลุกยืน (Orthostatic hypotension), อ่อนเพลีย/ชีพจรช้า (Beta-blocker)',
          'ซักการใช้ยาแก้ปวด NSAIDs, สมุนไพร, อาหารรสเค็ม หากความดันยังคุมไม่ได้',
          'อาการเตือน HMOD: เจ็บหน้าอก, เหนื่อย, ตาพร่า, แขนขาอ่อนแรงชั่วคราว (TIA)'
        ],
        pe: [
          'วัด Office BP (อย่างถูกวิธี) + HR (เช็ก Bradycardia หากได้ Beta-blocker)',
          'วัด BP ท่ายืน (Orthostatic BP) ในผู้สูงอายุหรือผู้มีอาการหน้ามืด',
          'น้ำหนักตัว, เช็กขาบวม (โดยเฉพาะผู้ที่ได้ CCB หรือสงสัย HF), ฟังเสียงหัวใจ/ปอดตามอาการ'
        ],
        labs: [
          'หลังเริ่มหรือปรับขนาด ACEi / ARB / Diuretic / Spironolactone: นัดเจาะ Cr + Electrolytes (Na+, K+) ใน 2–4 สัปดาห์!',
          'ประจำปี (Annual): Cr/eGFR, Electrolytes, FPG, Lipid profile, UA/UACR และ ECG (ทุก 1–2 ปีหรือเมื่อมีอาการ)'
        ]
      }
    },
    dlp: {
      label: 'DLP (ไขมันในเลือดผิดปกติ)',
      firstDx: {
        hx: [
          'ประวัติ Clinical ASCVD: เคยเป็นโรคหัวใจขาดเลือด (MI/PCI/CABG), อัมพฤกษ์/อัมพาต (Ischemic stroke/TIA), เส้นเลือดขาตีบ (PAD)',
          'ประวัติครอบครัว: พ่อแม่พี่น้องเป็นโรคหัวใจก่อนวัยอันควร (ชาย < 55 ปี, หญิง < 65 ปี) หรือมีไขมันสูงมาก (สงสัย Familial Hypercholesterolemia)',
          'คัดกรอง Secondary causes: อาการ Hypothyroidism (ขี้หนาว อ้วน ผิวแห้ง ท้องผูก), โรคไต/บวม (Nephrotic), โรคตับ, เบาหวาน, ดื่มแอลกอฮอล์หนัก',
          'ประวัติยาที่กระทบไขมัน: Steroids, Thiazide, Beta-blocker, Retinoids, HIV protease inhibitors',
          'พฤติกรรมการกิน: อาหารทอด กะทิ ไขมันทรานส์ เครื่องใน น้ำหวาน แป้งขัดสี และการออกกำลังกาย'
        ],
        pe: [
          'Vital signs: BP, HR, BW, Height, BMI, รอบเอว',
          'Lipid stigmata (คัดกรอง FH / Severe hyperTG): Xanthelasma (ปื้นเหลืองเปลือกตา), Corneal arcus (ในคนอายุ < 45 ปี), Tendon xanthoma (เอ็นร้อยหวาย/หลังมือ), Eruptive xanthoma (ถ้า TG สูงมาก)',
          'CV & Vascular exam: ฟัง Carotid bruit, คลำ Peripheral pulses (DP/PT), ฟังเสียงหัวใจ',
          'Abdomen & Thyroid: ตรวจตับ (Hepatomegaly / ไขมันพอกตับ), ตรวจต่อมไทรอยด์'
        ],
        labs: [
          'Fasting Lipid Profile (งดอาหาร 9–12 ชม.): TC, TG, HDL-C, LDL-C (และคำนวณ Non-HDL-C)',
          'คัดกรอง Secondary causes & Baseline safety: FPG/HbA1c, Cr/eGFR, UA (ดู Proteinuria), LFT (Baseline ALT ก่อนเริ่ม Statin ทุกราย!), TSH (หาก LDL สูงมากหรือสงสัย Hypothyroid)',
          'Baseline CK: ไม่ต้องเจาะทุกราย เจาะเฉพาะผู้ที่มีประวัติปวดกล้ามเนื้อเดิม โรคกล้ามเนื้อ หรือความเสี่ยงสูง'
        ]
      },
      followUp: {
        hx: [
          'ประเมิน Adherence: กินยาสม่ำเสมอไหม? (Simvastatin กินก่อนนอนหรือไม่?)',
          'คัดกรอง Statin-Associated Muscle Symptoms (SAMS): ปวดเมื่อย ตึง อ่อนแรงกล้ามเนื้อต้นแขน/ต้นขาแบบสมมาตรทั้ง 2 ข้าง, ปัสสาวะสีโค้ก',
          'อาการตับผิดปกติ: คลื่นไส้ อ่อนเพลียมาก ตัวเหลืองตาเหลือง',
          'ทบทวนการคุมอาหาร ลดแอลกอฮอล์ และการออกกำลังกาย'
        ],
        pe: [
          'BP, น้ำหนักตัว, BMI, รอบเอว',
          'ตรวจกำลังกล้ามเนื้อ/กดเจ็บกล้ามเนื้อ (เฉพาะหากผู้ป่วยบ่นปวดเมื่อยกล้ามเนื้อ)',
          'ประเมินอาการโรคหัวใจ/หลอดเลือดใหม่ ๆ'
        ],
        labs: [
          'หลังเริ่มยาหรือปรับขนาดยา: นัดตรวจ Lipid Profile ซ้ำที่ 4–6 สัปดาห์ (ดูว่า LDL ลดถึงเป้าหมายหรือไม่)',
          'เมื่อคุมไขมันถึงเป้าคงที่แล้ว: ตรวจ Lipid Profile ทุก 6–12 เดือน',
          'ALT และ CK: ไม่จำเป็นต้องเจาะซ้ำเป็นประจำหากไม่มีอาการ! เจาะเฉพาะเมื่อมีอาการปวดกล้ามเนื้อหรือสงสัยตับอักเสบ'
        ]
      }
    }
  },

  followUpIntervals: [
    {
      interval: '1 – 2 สัปดาห์',
      badge: 'urgent',
      profiles: [
        'HTN Grade 3 (≥ 180/110) ที่ไม่มีอาการฉุกเฉิน และเพิ่งเริ่ม/ปรับยา',
        'DM ที่เพิ่งเริ่มฉีด Insulin หรือมีประวัติ Hypoglycemia บ่อย / น้ำตาลสูงมาก (FPG > 250–300)',
        'หลังเริ่ม/ปรับยาที่มีความเสี่ยง Electrolyte/Renal: ACEi, ARB, Diuretic, Spironolactone (นัดเจาะ Cr + K+ ใน 2–4 สัปดาห์)'
      ]
    },
    {
      interval: '4 – 6 สัปดาห์ (1 เดือน)',
      badge: 'short',
      profiles: [
        'HTN ที่เพิ่งเริ่มยาใหม่ หรือเพิ่งปรับเพิ่มขนาดยา (ประเมิน BP response + HBPM)',
        'DLP ที่เพิ่งเริ่ม Statin / ปรับขนาด Statin / เพิ่ม Ezetimibe หรือ Fenofibrate (เจาะ Lipid profile ซ้ำที่ 4–6 สัปดาห์)',
        'DM ที่เพิ่งเริ่มยากินใหม่และต้องติดตามอาการข้างเคียง (เช่น GI upset จาก Metformin, ซักอาการ Hypo จาก SU)'
      ]
    },
    {
      interval: '2 – 3 เดือน',
      badge: 'medium',
      profiles: [
        'DM ที่ยังคุมน้ำตาลไม่ถึงเป้าหมาย หรือเพิ่งปรับสูตรยา (นัดตรวจ HbA1c ที่ 3 เดือน)',
        'HTN / DLP ที่เพิ่งคุมได้ตามเป้าในช่วงแรก เพื่อยืนยันความคงที่และ Adherence',
        'ผู้ป่วยที่มีหลายโรคร่วม (DM + HTN + DLP + CKD) ที่ยังต้องปรับยาต่อเนื่อง'
      ]
    },
    {
      interval: '3 – 6 เดือน',
      badge: 'stable',
      profiles: [
        'ผู้ป่วยที่คุม DM (A1C ถึงเป้า), HTN (BP/HBPM ถึงเป้า), และ DLP (LDL ถึงเป้า) ได้คงที่อย่างน้อย 2 นัดติดต่อกัน',
        'Adherence ดี มีเครื่องวัดความดัน/น้ำตาลที่บ้าน และไม่มีภาวะแทรกซ้อนรุนแรง (นัดรับยาต่อเนื่องได้ 3–6 เดือน พร้อมตรวจ Annual labs ปีละครั้ง)'
      ]
    }
  ],

  redFlags: [
    'BP ≥ 180/120 mmHg ร่วมกับอาการ Acute HMOD (เจ็บหน้าอก เหนื่อย หอบ อ่อนแรงครึ่งซีก ตาพร่า ซึม) → Hypertensive Emergency ส่ง ER ทันที',
    'น้ำตาล > 250–300 mg/dL ร่วมกับคลื่นไส้อาเจียน ปวดท้อง หอบลึก ซึม หรือ Urine ketone บวก → สงสัย DKA / HHS ส่ง ER ทันที',
    'Severe Hypoglycemia (น้ำตาล < 54 mg/dL หรือซึม/หมดสติ/ชัก) → แก้ไขฉุกเฉินและประเมินสาเหตุ (เช่น SU ในผู้สูงอายุ/CKD)',
    'ปวดกล้ามเนื้อรุนแรง อ่อนแรง ปัสสาวะสีเข้ม (โค้ก) ขณะกิน Statin/Fibrate → หยุดยาทันทีและส่ง CK + Cr (Rule out Rhabdomyolysis)',
    'หน้าบวม ปากบวม ลิ้นบวม หายใจลำบากหลังกิน ACEi → Angioedema ส่ง ER และลงประวัติแพ้ยาห้ามใช้ ACEi ตลอดชีวิต'
  ]
};
