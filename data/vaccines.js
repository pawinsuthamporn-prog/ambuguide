window.AMBOSS = window.AMBOSS || {};

window.AMBOSS.VACCINES = {
  guidelineRef: 'คำแนะนำการให้วัคซีนป้องกันโรคสำหรับผู้ใหญ่และผู้สูงอายุ พ.ศ. 2569 (สมาคมโรคติดเชื้อแห่งประเทศไทย · IDTHAI 2026)',
  referenceCharts: [
    {
      title: 'ตารางที่ 1: คำแนะนำการให้วัคซีนสำหรับผู้ใหญ่และผู้สูงอายุ จำแนกตามอายุ (พ.ศ. 2569)',
      caption: 'สมาคมโรคติดเชื้อแห่งประเทศไทย (IDAT / IDTHAI 2026) — สีเขียว: แนะนำทุกคนตามเกณฑ์อายุ | สีเหลือง: พิจารณาเสริม | สีม่วง: แนะนำเมื่อมีปัจจัยเสี่ยง | สีฟ้า: พิจารณาร่วมกัน (Shared decision)',
      src: 'assets/guidelines/vaccine-2026-table1.jpg'
    },
    {
      title: 'ตารางที่ 2: คำแนะนำการให้วัคซีนสำหรับผู้มีโรคประจำตัว หญิงตั้งครรภ์ บุคลากรการแพทย์ และนักเดินทาง (พ.ศ. 2569)',
      caption: 'สมาคมโรคติดเชื้อแห่งประเทศไทย (IDAT / IDTHAI 2026) — สีแดง: ข้อห้ามใช้ / ไม่แนะนำ (Contraindicated or not recommended)',
      src: 'assets/guidelines/vaccine-2026-table2.jpg'
    }
  ],

  highYieldPearls: [
    'วัคซีนพื้นฐานที่ควรเช็คในผู้ป่วย OPD ไทยแทบทุกราย: Influenza (ปีละ 1 ครั้ง), Td/Tdap (ทุก 10 ปี), และ Hepatitis B (ผู้ที่เกิดก่อน พ.ศ. 2535 หรือไม่มีภูมิ)',
    'ผู้ป่วย DM / โรคหัวใจ / โรคปอด / CKD / โรคตับเรื้อรัง: แนะนำชัดเจนให้ฉีด Influenza, Pneumococcal, Hep B, COVID-19, RSV (≥ 50 ปี), และ Dengue (TAK-003)',
    'ผู้สูงอายุ ≥ 50–75 ปี: งูสวัด Recombinant Zoster (RZV) แนะนำตั้งแต่ ≥ 50 ปี | COVID-19 ≥ 60 ปี | Pneumococcal ≥ 65 ปี | RSV ≥ 75 ปี',
    'ห้ามฉีดวัคซีนเชื้อเป็น (Live-attenuated: MMR, Varicella, Live Zoster, Dengue, Yellow Fever) ในหญิงตั้งครรภ์, ผู้ภูมิคุ้มกันบกพร่องรุนแรง, และ HIV ที่มี CD4 < 200 cells/mm³'
  ],

  schedule: [
    {
      name: 'Td / Tdap (บาดทะยัก คอตีบ ไอกรน)',
      type: 'Inactivated',
      ageRec: 'ทุกช่วงอายุ (≥ 18 ปี): กระตุ้น Td 1 เข็ม ทุก 10 ปี (ควรแทนที่ด้วย Tdap/TdaP อย่างน้อย 1 ครั้ง)',
      riskGroups: 'หญิงตั้งครรภ์: ฉีด Tdap/TdaP/aP ทุกการตั้งครรภ์ (GA 27–36 สัปดาห์) | บุคลากรการแพทย์และโรคเรื้อรังทุกกลุ่ม',
      contraindication: 'แพ้ส่วนประกอบรุนแรง / เคยเกิด Encephalopathy ภายใน 7 วันหลังได้วัคซีนไอกรน',
      badge: 'routine',
      tags: ['all', 'ncd', 'elderly', 'preg']
    },
    {
      name: 'Influenza (ไข้หวัดใหญ่)',
      type: 'Inactivated',
      ageRec: 'ทุกช่วงอายุ (≥ 18 ปี): ฉีดปีละ 1 ครั้ง (ผู้สูงอายุ ≥ 65 ปี พิจารณา High-dose หรือ Adjuvanted หากเข้าถึงได้)',
      riskGroups: 'แนะนำอย่างยิ่งใน: หญิงตั้งครรภ์, ผู้สูงอายุ, DM, โรคหัวใจ, โรคปอด, CKD, โรคตับ, HIV, ภูมิคุ้มกันบกพร่อง, บุคลากรการแพทย์',
      contraindication: 'ประวัติแพ้วัคซีนไข้หวัดใหญ่รุนแรง (Anaphylaxis)',
      badge: 'routine',
      tags: ['all', 'ncd', 'elderly', 'preg']
    },
    {
      name: 'Pneumococcal (ปอดอักเสบ: PCV15 / PCV20 / PPSV23)',
      type: 'Inactivated',
      ageRec: '≥ 65 ปี: แนะนำทุกคน (1–2 เข็มตามชนิดวัคซีน) | 50–64 ปี: พิจารณาเสริมหากไม่มีโรคประจำตัว',
      riskGroups: 'อายุ 18–64 ปี ที่มีโรคหัวใจ, DM, โรคปอด, CKD, โรคตับ, ไม่มีม้าม (Asplenia), HIV, ภูมิคุ้มกันบกพร่อง, ปลูกถ่ายอวัยวะ (1–4 เข็มตามชนิด) | หญิงตั้งครรภ์ที่มีข้อบ่งชี้: PCV20',
      contraindication: 'แพ้ส่วนประกอบรุนแรง (เช่น Diphtheria toxoid ใน PCV)',
      badge: 'routine',
      tags: ['ncd', 'elderly', 'preg']
    },
    {
      name: 'Hepatitis B (ไวรัสตับอักเสบบี)',
      type: 'Inactivated (Recombinant)',
      ageRec: 'ผู้ที่เกิดก่อน พ.ศ. 2535 หรือไม่มีหลักฐานภูมิคุ้มกัน (3 เข็ม: 0, 1, 6 เดือน)',
      riskGroups: 'แนะนำใน: DM, โรคหัวใจ/ปอด, CKD (อาจต้องใช้ขนาดสูง/4 เข็ม), โรคตับเรื้อรัง, HIV, ภูมิคุ้มกันบกพร่อง, บุคลากรการแพทย์, SOT (4 เข็ม), HSCT (3 เข็ม)',
      contraindication: 'แพ้ยีสต์หรือส่วนประกอบวัคซีนรุนแรง',
      badge: 'routine',
      tags: ['all', 'ncd']
    },
    {
      name: 'COVID-19',
      type: 'mRNA / Subunit',
      ageRec: 'แนะนำในผู้สูงอายุ ≥ 60 ปี (วัคซีนสายพันธุ์อัปเดตตามฤดูกาล)',
      riskGroups: 'บุคลากรการแพทย์, โรคหัวใจ/DM/ปอด/ไต/ตับเรื้อรัง, หญิงตั้งครรภ์, HIV (CD4 < 200 หรือ < 15%), ภูมิคุ้มกันบกพร่อง, หลังปลูกถ่ายอวัยวะ',
      contraindication: 'แพ้ส่วนประกอบวัคซีนรุนแรง (เช่น PEG/Polysorbate)',
      badge: 'risk',
      tags: ['ncd', 'elderly', 'preg']
    },
    {
      name: 'RSV (Respiratory Syncytial Virus)',
      type: 'Recombinant',
      ageRec: 'แนะนำทุกคนอายุ ≥ 75 ปี | อายุ 50–74 ปี แนะนำเมื่อมีโรคประจำตัวเสี่ยงสูง',
      riskGroups: 'อายุ ≥ 50 ปี (แนะนำ) และ 18–49 ปี (Shared decision) ในผู้มีโรคหัวใจ, DM, ปอด, CKD, ตับ, HIV, ภูมิคุ้มกันบกพร่อง | หญิงตั้งครรภ์: แนะนำชนิด Bivalent (GA 32–36 สัปดาห์)',
      contraindication: 'แพ้ส่วนประกอบวัคซีนรุนแรง',
      badge: 'elderly',
      tags: ['ncd', 'elderly', 'preg']
    },
    {
      name: 'Recombinant Zoster (RZV — งูสวัดชนิดไม่มีเชื้อเป็น)',
      type: 'Recombinant (Non-live)',
      ageRec: 'แนะนำทุกคนอายุ ≥ 50 ปี (2 เข็ม ห่าง 2–6 เดือน)',
      riskGroups: 'อายุ 18–49 ปี ที่มีภูมิคุ้มกันบกพร่อง หรือ HIV CD4 < 200 (2 เข็ม ห่าง 1–2 เดือน) | พิจารณาใน CKD',
      contraindication: 'ไม่แนะนำในหญิงตั้งครรภ์ (เลื่อนไปฉีดหลังคลอด)',
      badge: 'elderly',
      tags: ['elderly', 'ncd']
    },
    {
      name: 'Live-attenuated Zoster (งูสวัดชนิดเชื้อเป็น)',
      type: 'Live-attenuated',
      ageRec: 'พิจารณาเสริมอายุ ≥ 50 ปี (1 เข็ม กรณีไม่สามารถเข้าถึง RZV ได้)',
      riskGroups: 'ใช้เฉพาะผู้มีภูมิคุ้มกันปกติเท่านั้น',
      contraindication: 'ห้ามฉีดใน: หญิงตั้งครรภ์, ภูมิคุ้มกันบกพร่อง, หลังปลูกถ่ายอวัยวะ, HIV CD4 < 200',
      badge: 'optional',
      tags: ['elderly', 'live']
    },
    {
      name: 'HPV (Human Papillomavirus)',
      type: 'Recombinant',
      ageRec: 'แนะนำทุกคนอายุ 18–26 ปี (3 เข็ม: 0, 1–2, 6 เดือน) | อายุ ≥ 27 ปี: พิจารณาร่วมกัน (Shared decision)',
      riskGroups: 'แนะนำในผู้ติดเชื้อ HIV, ภูมิคุ้มกันบกพร่อง, หลังปลูกถ่ายอวัยวะ',
      contraindication: 'ห้ามฉีดในหญิงตั้งครรภ์ (หากตั้งครรภ์ระหว่างคอร์สให้เลื่อนเข็มที่เหลือไปหลังคลอด)',
      badge: 'routine',
      tags: ['all']
    },
    {
      name: 'MMR (หัด คางทูม หัดเยอรมัน)',
      type: 'Live-attenuated',
      ageRec: 'แนะนำทุกวัยหากไม่มีหลักฐานการฉีดหรือภูมิคุ้มกัน (1–2 เข็ม ห่างกัน ≥ 4 สัปดาห์)',
      riskGroups: 'บุคลากรการแพทย์, นักเดินทาง, โรคเรื้อรังทั่วไป, HIV ที่มี CD4 ≥ 200 และ ≥ 15%',
      contraindication: 'ห้ามฉีดใน: หญิงตั้งครรภ์ (คุมกำเนิดอย่างน้อย 1 เดือนหลังฉีด), ภูมิคุ้มกันบกพร่อง, HIV CD4 < 200',
      badge: 'routine',
      tags: ['all', 'live']
    },
    {
      name: 'Varicella (อีสุกอีใส)',
      type: 'Live-attenuated',
      ageRec: 'แนะนำในผู้ใหญ่อายุ < 50 ปี ที่ไม่เคยเป็นและไม่มีภูมิคุ้มกัน (2 เข็ม ห่าง 4–8 สัปดาห์)',
      riskGroups: 'บุคลากรการแพทย์, โรคเรื้อรังทั่วไป, HIV ที่มี CD4 ≥ 200 และ ≥ 15%',
      contraindication: 'ห้ามฉีดใน: หญิงตั้งครรภ์, ภูมิคุ้มกันบกพร่อง, HIV CD4 < 200',
      badge: 'routine',
      tags: ['all', 'live']
    },
    {
      name: 'Dengue (TAK-003 — ไข้เลือดออก)',
      type: 'Live-attenuated',
      ageRec: 'พิจารณาเสริมในผู้ใหญ่ทุกช่วงอายุ (2 เข็ม ห่างกัน 3 เดือน — ไม่ต้องตรวจเลือดก่อนฉีด)',
      riskGroups: 'แนะนำตามตารางที่ 2 (IDTHAI 2026) ในผู้มีโรคหัวใจ, DM, โรคปอด, CKD, โรคตับเรื้อรัง',
      contraindication: 'ห้ามฉีดใน: หญิงตั้งครรภ์/ให้นมบุตร, ภูมิคุ้มกันบกพร่อง, HIV CD4 < 200',
      badge: 'optional',
      tags: ['ncd', 'live']
    },
    {
      name: 'Hepatitis A (ไวรัสตับอักเสบเอ)',
      type: 'Inactivated',
      ageRec: 'แนะนำเฉพาะกลุ่มเสี่ยง (2 เข็ม ห่าง 6–12 เดือน)',
      riskGroups: 'โรคตับเรื้อรัง, นักเดินทางไปพื้นที่ระบาด, ผู้ประกอบอาหาร, MSM, ผู้ใช้ยาเสพติด',
      contraindication: 'แพ้ส่วนประกอบวัคซีนรุนแรง',
      badge: 'risk',
      tags: ['ncd']
    },
    {
      name: 'Meningococcal (ไข้กาฬหลังแอ่น)',
      type: 'Inactivated (Conjugate)',
      ageRec: 'แนะนำเฉพาะกลุ่มเสี่ยง (1–3 เข็มตามชนิดวัคซีนและปัจจัยเสี่ยง)',
      riskGroups: 'ไม่มีม้าม (Asplenia/Hyposplenia), HIV CD4 < 200, ผู้ได้รับ Complement inhibitor (เช่น Eculizumab), นักเดินทางพื้นที่ระบาด/ผู้แสวงบุญพิธีฮัจญ์',
      contraindication: 'แพ้ส่วนประกอบวัคซีนรุนแรง',
      badge: 'risk',
      tags: ['ncd']
    },
    {
      name: 'Japanese Encephalitis (JE) / Rabies / Yellow Fever',
      type: 'Risk / Traveler',
      ageRec: 'แนะนำเฉพาะผู้มีความเสี่ยงหรือนักเดินทางไปพื้นที่ระบาด',
      riskGroups: 'JE (1–3 เข็ม), Rabies Pre-exposure (2 เข็ม: วันที่ 0, 7), Yellow Fever (1 เข็ม สำหรับเดินทางแอฟริกา/อเมริกาใต้)',
      contraindication: 'JE ชนิดเชื้อเป็น และ Yellow Fever ห้ามฉีดในหญิงตั้งครรภ์, ภูมิคุ้มกันบกพร่อง, HIV CD4 < 200',
      badge: 'risk',
      tags: ['live']
    }
  ],

  opdProfiles: [
    {
      profile: 'ผู้ป่วย DM / โรคหัวใจ / โรคปอดเรื้อรัง',
      mustHave: 'Influenza (ทุกปี), Pneumococcal (PCV/PPSV), Hepatitis B, Td/Tdap (ทุก 10 ปี), COVID-19',
      consider: 'RSV (แนะนำ ≥ 50 ปี), Dengue (TAK-003), RZV งูสวัด (≥ 50 ปี)'
    },
    {
      profile: 'ผู้ป่วยโรคไตเรื้อรัง (CKD)',
      mustHave: 'Influenza (ทุกปี), Pneumococcal, Hepatitis B (ตรวจ anti-HBs ติดตาม), Td/Tdap, COVID-19',
      consider: 'RSV (≥ 50 ปี), RZV งูสวัด (พิจารณาได้แม้ < 50 ปี), Dengue (TAK-003)'
    },
    {
      profile: 'ผู้สูงอายุ ≥ 60–65 ปี (ทั่วไป)',
      mustHave: 'Influenza (ทุกปี), Pneumococcal (≥ 65 ปี), RZV งูสวัด (≥ 50 ปี), COVID-19 (≥ 60 ปี), RSV (≥ 75 ปี), Td/Tdap',
      consider: 'Hepatitis B (หากเกิดก่อน พ.ศ. 2535 และยังไม่เคยฉีด)'
    },
    {
      profile: 'หญิงตั้งครรภ์ (Pregnancy)',
      mustHave: 'Influenza (ทุกไตรมาส), Tdap/TdaP (GA 27–36 wk ทุกครรภ์), RSV Bivalent (GA 32–36 wk)',
      consider: 'COVID-19, PCV20 (เมื่อมีข้อบ่งชี้) — ห้ามฉีดวัคซีนเชื้อเป็นทุกชนิด (MMR, Varicella, Live Zoster, Dengue, HPV)!'
    },
    {
      profile: 'ภูมิคุ้มกันบกพร่อง / HIV (CD4 < 200)',
      mustHave: 'Influenza, Pneumococcal, Hepatitis B, HPV, COVID-19, RZV งูสวัด (Non-live), Meningococcal (ใน HIV CD4 < 200 / Complement inhibitor)',
      consider: 'ห้ามฉีดวัคซีนเชื้อเป็นทุกชนิด! (MMR, Varicella, Live Zoster, Dengue, Yellow Fever, Live JE)'
    }
  ]
};
