// data.js - Vocabulary Database for Word Game
const vocabDatabase = [
  // SET 1: กลุ่มที่ 1-20
  {
    thai: "กลุ่มละทิ้ง / สละ",
    answers: ["abandon", "abdicate", "desert", "forsake", "surrender", "give up"],
    details: {
      "abandon": "ละทิ้ง (ทั่วไป, สิ่งของ, สถานที่)",
      "abdicate": "สละ (ราชสมบัติ, ตำแหน่ง)",
      "desert": "ละทิ้ง (หน้าที่, ความรับผิดชอบ, คน)",
      "forsake": "สละทิ้ง (สิ่งที่ผูกพัน, ความเชื่อ)",
      "surrender": "ยอมแพ้, สละ (สิทธิ์)",
      "give up": "เลิก, ยอมแพ้ (หยุดพยายาม)"
    }
  },
  {
    thai: "กลุ่มย่อ / ทำให้สั้น",
    answers: ["abbreviate", "abridge", "compress", "condense", "digest", "shorten"],
    details: {
      "abbreviate": "ย่อ (คำ, ชื่อ, ข้อความ)",
      "abridge": "ย่อ (เรื่องราว, หนังสือ)",
      "compress": "บีบอัด (ลดขนาดไฟล์)",
      "condense": "ย่อ, ควบแน่น (ทำให้เข้มข้น)",
      "digest": "ย่อย, สรุปใจความสำคัญ",
      "shorten": "ทำให้สั้นลง (ทั่วไป)"
    }
  },
  {
    thai: "กลุ่มขโมย / ลักพาตัว",
    answers: ["abduct", "steal", "kidnap"],
    details: {
      "abduct": "ลักพาตัว (คน, เพื่อประสงค์ร้าย)",
      "steal": "ขโมย (สิ่งของทั่วไป)",
      "kidnap": "ลักพาตัว (คน, โดยเฉพาะเด็ก, เรียกค่าไถ่)"
    }
  },
  {
    thai: "กลุ่มความสามารถ",
    answers: ["ability", "capacity", "capability", "qualification", "efficiency"],
    details: {
      "ability": "ความสามารถ (ทั่วไป)",
      "capacity": "ความจุ, ศักยภาพ (ที่จะเรียนรู้)",
      "capability": "ความสามารถ (ที่มีอยู่พร้อมใช้)",
      "qualification": "คุณสมบัติ (ที่จำเป็นสำหรับงาน)",
      "efficiency": "ประสิทธิภาพ"
    }
  },
  {
    thai: "กลุ่มกำจัด / ล้มล้าง",
    answers: ["abolish", "eradicate", "eliminate", "get rid of", "dispose of"],
    details: {
      "abolish": "ล้มล้าง (กฎหมาย, ระบบ)",
      "eradicate": "กำจัดจนสิ้นซาก",
      "eliminate": "กำจัด, ขจัด",
      "get rid of": "กำจัด (สิ่งที่ไม่ต้องการ)",
      "dispose of": "กำจัด (ทิ้ง), จัดการ"
    }
  },
  {
    thai: "กลุ่มการแท้ง",
    answers: ["abortion", "miscarriage"],
    details: {
      "abortion": "การทำแท้ง (โดยเจตนา)",
      "miscarriage": "การแท้งลูก (เกิดขึ้นเอง)"
    }
  },
  {
    thai: "กลุ่มอย่างแน่นอน / ทั้งหมด",
    answers: ["absolutely", "completely", "entirely", "totally", "wholly"],
    details: {
      "absolutely": "อย่างแน่นอน (โดยสิ้นเชิง)",
      "completely": "อย่างสมบูรณ์",
      "entirely": "อย่างสิ้นเชิง",
      "totally": "ทั้งหมด (ภาษาพูด)",
      "wholly": "ทั้งปวง (ภาษาเขียน)"
    }
  },
  {
    thai: "กลุ่มมากมาย",
    answers: ["abundant", "ample", "plentiful"],
    details: {
      "abundant": "มากมาย, สมบูรณ์ (เกินพอ)",
      "ample": "กว้างขวาง, เพียงพอ (มากเกินพอ)",
      "plentiful": "มากมาย, อุดมสมบูรณ์"
    }
  },
  {
    thai: "กลุ่มใช้ในทางที่ผิด",
    answers: ["abuse", "misuse"],
    details: {
      "abuse": "ใช้ในทางที่ผิด, ทารุณ",
      "misuse": "ใช้อย่างผิดๆ (ผิดวัตถุประสงค์)"
    }
  },
  {
    thai: "กลุ่มเร่งความเร็ว",
    answers: ["accelerate", "expedite", "hasten", "speed up"],
    details: {
      "accelerate": "เร่งความเร็ว (ยานพาหนะ, กระบวนการ)",
      "expedite": "เร่งรัด (กระบวนการให้เสร็จเร็วขึ้น)",
      "hasten": "เร่ง, รีบ",
      "speed up": "เร่งความเร็ว (ทั่วไป)"
    }
  },
  {
    thai: "กลุ่มเข้าถึงได้ / พร้อมใช้",
    answers: ["accessible", "approachable", "attainable", "available", "reachable", "at hand"],
    details: {
      "accessible": "เข้าถึงได้ง่าย",
      "approachable": "เข้าถึงง่าย (คน), ไปมาสะดวก (สถานที่)",
      "attainable": "บรรลุได้, เอื้อมถึง",
      "available": "มีอยู่, ว่าง",
      "reachable": "เอื้อมถึง, ติดต่อได้",
      "at hand": "อยู่ใกล้มือ, พร้อมใช้"
    }
  },
  {
    thai: "กลุ่มอุปกรณ์ / เครื่องมือ",
    answers: ["accessory", "equipment", "appliance", "device", "instrument", "gadget", "utensil", "apparatus"],
    details: {
      "accessory": "อุปกรณ์เสริม, ผู้สนับสนุน (การกระทำผิด)",
      "equipment": "อุปกรณ์ (ชุดเครื่องมือสำหรับงาน)",
      "appliance": "เครื่องใช้ (ในบ้าน, ไฟฟ้า)",
      "device": "อุปกรณ์, เครื่องประดิษฐ์ (เล็กๆ, อิเล็กทรอนิกส์)",
      "instrument": "เครื่องมือ (วัด, ผ่าตัด, ดนตรี)",
      "gadget": "อุปกรณ์ (ไฮเทค, ทันสมัย)",
      "utensil": "เครื่องใช้ (ในครัว)",
      "apparatus": "อุปกรณ์ (ในแล็บ, ซับซ้อน)"
    }
  },
  {
    thai: "กลุ่มโดยบังเอิญ",
    answers: ["accidentally", "by accident", "by chance", "unexpectedly", "unintentionally"],
    details: {
      "accidentally": "โดยบังเอิญ",
      "by accident": "โดยบังเอิญ",
      "by chance": "โดยบังเอิญ, โชคช่วย",
      "unexpectedly": "อย่างไม่คาดคิด",
      "unintentionally": "โดยไม่ได้ตั้งใจ"
    }
  },
  {
    thai: "กลุ่มที่พักอาศัย",
    answers: ["accommodation", "housing", "lodging", "shelter"],
    details: {
      "accommodation": "ที่พักอาศัย (ชั่วคราว), การปรับให้เข้ากัน",
      "housing": "ที่อยู่อาศัย (ทั่วไป)",
      "lodging": "ที่พัก (ชั่วคราว, ที่พักแรม)",
      "shelter": "ที่หลบภัย, ที่พักพิง"
    }
  },
  {
    thai: "กลุ่มไปเป็นเพื่อน / ไปด้วยกัน",
    answers: ["accompany", "companion", "escort", "go along with"],
    details: {
      "accompany": "ไปเป็นเพื่อน, เกิดขึ้นพร้อมกัน",
      "companion": "เพื่อนร่วมทาง",
      "escort": "คุ้มกัน, ไปเป็นเพื่อน (เป็นทางการ)",
      "go along with": "ไปด้วยกัน, เห็นด้วยกับ"
    }
  },
  {
    thai: "กลุ่มผู้สมรู้ร่วมคิด",
    answers: ["accomplice", "helper", "accessory", "collaborator"],
    details: {
      "accomplice": "ผู้สมรู้ร่วมคิด (ในการกระทำผิด)",
      "helper": "ผู้ช่วยเหลือ (ทั่วไป)",
      "accessory": "ผู้สนับสนุน (การกระทำผิด)",
      "collaborator": "ผู้ร่วมงาน, ผู้สมรู้ร่วมคิด"
    }
  },
  {
    thai: "กลุ่มทำสำเร็จ",
    answers: ["accomplish", "achieve", "attain", "complete", "fulfill", "carry out"],
    details: {
      "accomplish": "ทำสำเร็จ (งาน, เป้าหมาย)",
      "achieve": "บรรลุผลสำเร็จ (เป้าหมายที่ตั้งไว้)",
      "attain": "บรรลุถึง (สิ่งที่ยาก, สูงส่ง)",
      "complete": "ทำให้เสร็จสมบูรณ์",
      "fulfill": "ทำให้สมหวัง, บรรลุ (หน้าที่, คำสัญญา)",
      "carry out": "ดำเนินการให้เสร็จ (ตามแผน)"
    }
  },
  {
    thai: "กลุ่มสะสม / รวบรวม",
    answers: ["accumulate", "aggregate", "amass", "collect", "gather"],
    details: {
      "accumulate": "สะสม, เพิ่มพูน",
      "aggregate": "รวบรวม, รวมกัน (เป็นผลรวม)",
      "amass": "สะสม (ให้ได้มากๆ, ทรัพย์สิน)",
      "collect": "สะสม, รวบรวม (ของประเภทเดียวกัน)",
      "gather": "รวบรวม, ชุมนุม"
    }
  },
  {
    thai: "กลุ่มถูกต้อง / แม่นยำ",
    answers: ["accurate", "certain", "correct", "exact", "precise"],
    details: {
      "accurate": "ถูกต้อง, แม่นยำ",
      "certain": "แน่นอน, มั่นใจ",
      "correct": "ถูกต้อง (ตามกฎ, ความจริง)",
      "exact": "เป๊ะ, ตรงเผง",
      "precise": "แม่นยำ, เที่ยงตรง (รายละเอียดเล็กน้อย)"
    }
  },
  {
    thai: "กลุ่มกล่าวหา / ตำหนิ",
    answers: ["accuse", "blame", "charge", "denounce"],
    details: {
      "accuse": "กล่าวหา (ว่าทำผิดกฎหมาย)",
      "blame": "ตำหนิ, โทษ",
      "charge": "ตั้งข้อหา (ทางกฎหมาย)",
      "denounce": "ประณาม (ในที่สาธารณะ)"
    }
  },

  // SET 2: กลุ่มที่ 21-40
  {
    thai: "กลุ่มคนรู้จัก / ความรู้",
    answers: ["acquaintance", "colleague", "fellowship", "familiarity", "knowledge"],
    details: {
      "acquaintance": "คนรู้จัก, ความรู้ (เบื้องต้น)",
      "colleague": "เพื่อนร่วมงาน",
      "fellowship": "มิตรภาพ, ความเป็นเพื่อน",
      "familiarity": "ความคุ้นเคย, ความสนิทสนม",
      "knowledge": "ความรู้"
    }
  },
  {
    thai: "กลุ่มได้รับ",
    answers: ["acquire", "get", "gain", "earn", "obtain", "receive"],
    details: {
      "acquire": "ได้รับมา, ได้เรียนรู้ (ใช้ความพยายาม)",
      "get": "ได้รับ, เอามา (ทั่วไป)",
      "gain": "ได้รับ (จากความพยายาม, สิ่งที่เป็นประโยชน์)",
      "earn": "ได้รับ (จากการทำงาน, เงิน)",
      "obtain": "ได้รับ (อย่างเป็นทางการ)",
      "receive": "ได้รับ (เน้นการเป็นผู้รับ)"
    }
  },
  {
    thai: "กลุ่มกระตุ้น / ก่อให้เกิด",
    answers: ["activate", "arouse", "stimulate", "drive", "energize", "trigger"],
    details: {
      "activate": "กระตุ้น, ก่อให้เกิด (ให้เริ่มทำงาน)",
      "arouse": "ปลุกเร้า (อารมณ์, ความสนใจ)",
      "stimulate": "กระตุ้น (เศรษฐกิจ, การเติบโต)",
      "drive": "ขับเคลื่อน, ผลักดัน",
      "energize": "กระตุ้นให้กระฉับกระเฉง",
      "trigger": "กระตุ้น, จุดชนวน"
    }
  },
  {
    thai: "กลุ่มปรับตัว / ทำให้คุ้นเคย",
    answers: ["adapt", "adjust", "conform", "accommodate", "accustom"],
    details: {
      "adapt": "ปรับตัว, ปรับให้เหมาะ",
      "adjust": "ปรับ (เล็กน้อยให้เข้าที่)",
      "conform": "ปรับตาม (กฎ, สังคม)",
      "accommodate": "ปรับให้เข้ากัน, อำนวยความสะดวก",
      "accustom": "ทำให้คุ้นเคย"
    }
  },
  {
    thai: "กลุ่มเสพติด / พึ่งพา",
    answers: ["addicted", "dependent", "hooked"],
    details: {
      "addicted": "เสพติด, ติดนิสัย",
      "dependent": "ขึ้นอยู่กับ, พึ่งพา",
      "hooked": "ติดงอมแงม (ภาษาพูด)"
    }
  },
  {
    thai: "กลุ่มเพิ่มเติม",
    answers: ["additional", "added", "extra", "further", "supplementary"],
    details: {
      "additional": "เพิ่มเติมเข้ามา",
      "added": "ที่ถูกเพิ่มเข้ามา",
      "extra": "พิเศษ, เพิ่มเติม",
      "further": "เพิ่มเติม, ไกลออกไป",
      "supplementary": "เสริม (ให้สมบูรณ์)"
    }
  },
  {
    thai: "กลุ่มเพียงพอ",
    answers: ["adequate", "enough", "sufficient", "satisfactory"],
    details: {
      "adequate": "เพียงพอ (ตามมาตรฐาน)",
      "enough": "เพียงพอ (ทั่วไป)",
      "sufficient": "เพียงพอ (เป็นทางการ)",
      "satisfactory": "น่าพอใจ"
    }
  },
  {
    thai: "กลุ่มการบริหาร / จัดการ",
    answers: ["administration", "management", "execution", "supervision"],
    details: {
      "administration": "การบริหาร (องค์กร, รัฐบาล)",
      "management": "การจัดการ",
      "execution": "การดำเนินการ (ตามแผน)",
      "supervision": "การควบคุมดูแล"
    }
  },
  {
    thai: "กลุ่มวัยรุ่น / เยาวชน",
    answers: ["adolescent", "teenage", "youthful", "immature", "juvenile"],
    details: {
      "adolescent": "วัยรุ่น",
      "teenage": "ช่วงวัยรุ่น",
      "youthful": "ที่ดูอ่อนเยาว์",
      "immature": "ยังไม่โต, ไร้วุฒิภาวะ",
      "juvenile": "เยาวชน, แบบเด็กๆ"
    }
  },
  {
    thai: "กลุ่มยอมรับ / นำมาใช้",
    answers: ["adopt", "accept", "approve", "embrace", "endorse"],
    details: {
      "adopt": "นำมาใช้ (แนวคิด), รับบุตรบุญธรรม",
      "accept": "ยอมรับ",
      "approve": "เห็นชอบ, อนุมัติ",
      "embrace": "โอบรับ, ยอมรับ (อย่างเต็มใจ)",
      "endorse": "รับรอง, สนับสนุน"
    }
  },
  {
    thai: "กลุ่มผลประโยชน์ / ข้อดี",
    answers: ["advantage", "benefit", "gain", "profit", "usefulness"],
    details: {
      "advantage": "ผลประโยชน์, ข้อดี",
      "benefit": "ผลประโยชน์",
      "gain": "ผลกำไร, สิ่งที่ได้มา",
      "profit": "กำไร (ทางการเงิน)",
      "usefulness": "ประโยชน์ใช้สอย"
    }
  },
  {
    thai: "กลุ่มสนับสนุน / เสนอ",
    answers: ["advocate", "supporter", "propose", "recommend"],
    details: {
      "advocate": "ผู้สนับสนุน; (v) สนับสนุน",
      "supporter": "ผู้สนับสนุน",
      "propose": "เสนอ",
      "recommend": "แนะนำ"
    }
  },
  {
    thai: "กลุ่มราคาไม่แพง / สมเหตุสมผล",
    answers: ["affordable", "inexpensive", "reasonable", "moderate", "modest"],
    details: {
      "affordable": "ซื้อหามาได้ (ราคาไม่แพง)",
      "inexpensive": "ไม่แพง",
      "reasonable": "(ราคา) สมเหตุสมผล",
      "moderate": "ปานกลาง (ราคา, ระดับ)",
      "modest": "(ราคา) ไม่สูง"
    }
  },
  {
    thai: "กลุ่มทำให้แย่ลง / รำคาญ",
    answers: ["aggravate", "worsen", "intensify", "exacerbate", "irritate", "annoy"],
    details: {
      "aggravate": "ทำให้แย่ลง, ทำให้โกรธ",
      "worsen": "ทำให้แย่ลง",
      "intensify": "ทำให้เข้มข้นขึ้น, รุนแรงขึ้น",
      "exacerbate": "ทำให้แย่ลง (อย่างรุนแรง)",
      "irritate": "ทำให้รำคาญ, ระคายเคือง",
      "annoy": "ทำให้รำคาญ, หงุดหงิด"
    }
  },
  {
    thai: "กลุ่มก้าวร้าว",
    answers: ["aggressive", "assertive", "hostile", "offensive", "attacking"],
    details: {
      "aggressive": "ก้าวร้าว, กล้าแสดงออก",
      "assertive": "กล้าแสดงออก (เชิงบวก)",
      "hostile": "เป็นปรปักษ์",
      "offensive": "ก้าวร้าว, น่ารังเกียจ",
      "attacking": "ซึ่งโจมตี"
    }
  },
  {
    thai: "กลุ่มความเจ็บป่วย",
    answers: ["ailment", "affliction", "disease", "infirmity", "malady", "sickness"],
    details: {
      "ailment": "ความเจ็บป่วย (เล็กน้อย, เรื้อรัง)",
      "affliction": "ความทุกข์ทรมาน (จากโรค)",
      "disease": "โรค",
      "infirmity": "ความอ่อนแอ, ความเจ็บป่วย (จากความชรา)",
      "malady": "โรคภัยไข้เจ็บ",
      "sickness": "ความเจ็บป่วย, อาการป่วย (ทั่วไป)"
    }
  },
  {
    thai: "กลุ่มอาการแพ้ / อ่อนแอต่อ",
    answers: ["allergic", "hypersensitive", "susceptible"],
    details: {
      "allergic": "มีอาการแพ้",
      "hypersensitive": "ไวต่อสิ่งกระตุ้นมากผิดปกติ",
      "susceptible": "อ่อนแอต่อ, ติด (โรค) ง่าย"
    }
  },
  {
    thai: "กลุ่มบรรเทา / ทำให้ดีขึ้น",
    answers: ["alleviate", "abate", "ameliorate", "relieve", "lessen", "soothe"],
    details: {
      "alleviate": "บรรเทา, เยียวยา (ความเจ็บปวด, ปัญหา)",
      "abate": "ลดน้อยลง, บรรเทาลง",
      "ameliorate": "ทำให้ดีขึ้น, ปรับปรุง (สถานการณ์)",
      "relieve": "บรรเทา (ความเจ็บปวด, กังวล)",
      "lessen": "ทำให้น้อยลง",
      "soothe": "ปลอบประโลม, บรรเทา"
    }
  },
  {
    thai: "กลุ่มทางเลือก",
    answers: ["alternative", "choice", "option", "selection"],
    details: {
      "alternative": "ทางเลือก, ตัวเลือกอื่น",
      "choice": "ตัวเลือก, การเลือก",
      "option": "ทางเลือก (ที่มีให้)",
      "selection": "การคัดเลือก, สิ่งที่ถูกเลือก"
    }
  },
  {
    thai: "กลุ่มกำกวม / ไม่ชัดเจน",
    answers: ["ambiguous", "ambivalent", "enigmatic", "obscure", "unclear", "vague"],
    details: {
      "ambiguous": "กำกวม, คลุมเครือ",
      "ambivalent": "สองจิตสองใจ",
      "enigmatic": "เป็นปริศนา",
      "obscure": "คลุมเครือ, ไม่ชัดเจน",
      "unclear": "ไม่ชัดเจน",
      "vague": "เลือนราง, ไม่ชัดเจน"
    }
  },

  // SET 3: กลุ่มที่ 41-60
  {
    thai: "กลุ่มความทะเยอทะยาน / ปรารถนา",
    answers: ["ambition", "aspiration", "drive", "enthusiasm", "desire"],
    details: {
      "ambition": "ความทะเยอทะยาน",
      "aspiration": "ความปรารถนา (ที่สูงส่ง)",
      "drive": "แรงผลักดัน",
      "enthusiasm": "ความกระตือรือร้น",
      "desire": "ความปรารถนา, ความต้องการ"
    }
  },
  {
    thai: "กลุ่มทำให้ดีขึ้น / ปรับปรุง",
    answers: ["ameliorate", "improve", "develop", "better"],
    details: {
      "ameliorate": "ทำให้ดีขึ้น, ปรับปรุง (สถานการณ์ที่แย่, คำทางการ)",
      "improve": "ปรับปรุง (ทำให้ดีขึ้นกว่าเดิม, ทั่วไป)",
      "develop": "พัฒนา (ทำให้เติบโต, ก้าวหน้าขึ้น)",
      "better": "ทำให้ดีขึ้น (ทั่วไป)"
    }
  },
  {
    thai: "กลุ่มการวิเคราะห์ / ตรวจสอบ",
    answers: ["analysis", "breakdown", "examination", "investigation", "scrutiny"],
    details: {
      "analysis": "การวิเคราะห์ (แยกส่วนประกอบ)",
      "breakdown": "การแบ่งย่อย",
      "examination": "การตรวจสอบ (อย่างละเอียด)",
      "investigation": "การสืบสวนสอบสวน",
      "scrutiny": "การพินิจพิเคราะห์ (เข้มงวด)"
    }
  },
  {
    thai: "กลุ่มประจำปี",
    answers: ["annual", "yearly"],
    details: {
      "annual": "ประจำปี",
      "yearly": "ประจำปี"
    }
  },
  {
    thai: "กลุ่มคาดการณ์ / ทำนาย",
    answers: ["anticipate", "expect", "predict", "forecast", "foresee", "foretell"],
    details: {
      "anticipate": "คาดการณ์ (เตรียมรับ)",
      "expect": "คาดหวัง",
      "predict": "ทำนาย, พยากรณ์ (ใช้ข้อมูล)",
      "forecast": "พยากรณ์ (อากาศ, เศรษฐกิจ)",
      "foresee": "มองเห็นล่วงหน้า (ใช้สัญชาตญาณ)",
      "foretell": "ทำนาย (โชคชะตา)"
    }
  },
  {
    thai: "กลุ่มโบราณ / ล้าสมัย",
    answers: ["antique", "ancient", "archaic", "obsolete", "outdated", "out-of-date"],
    details: {
      "antique": "โบราณวัตถุ, เก่าแก่ (มีค่า)",
      "ancient": "โบราณ, เก่าแก่มาก (ยุคประวัติศาสตร์)",
      "archaic": "โบราณ (พ้นสมัย, เลิกใช้แล้ว)",
      "obsolete": "ล้าสมัย (ถูกของใหม่แทนที่)",
      "outdated": "ล้าสมัย (เชย)",
      "out-of-date": "ล้าสมัย, หมดสมัย"
    }
  },
  {
    thai: "กลุ่มความวิตกกังวล",
    answers: ["anxiety", "worry", "concern", "stress", "strain", "angst"],
    details: {
      "anxiety": "ความวิตกกังวล (เกี่ยวกับอนาคต)",
      "worry": "ความกังวล (จากความห่วงใย)",
      "concern": "ความห่วงใย, ความกังวล",
      "stress": "ความเครียด (แรงกดดัน)",
      "strain": "ความตึงเครียด (จากการใช้แรงมากไป)",
      "angst": "ความกังวล (ลึกๆ เกี่ยวกับชีวิต)"
    }
  },
  {
    thai: "กลุ่มคำขอโทษ / คำแก้ตัว",
    answers: ["apology", "excuse", "acknowledgement", "confession"],
    details: {
      "apology": "คำขอโทษ",
      "excuse": "ข้อแก้ตัว, แก้ตัว",
      "acknowledgement": "การยอมรับ (ความผิด, ความจริง)",
      "confession": "การสารภาพ (ยอมรับผิดเรื่องใหญ่)"
    }
  },
  {
    thai: "กลุ่มเห็นได้ชัด",
    answers: ["apparent", "conspicuous", "evident", "noticeable", "obvious"],
    details: {
      "apparent": "เห็นได้ชัด (จากที่ปรากฏ)",
      "conspicuous": "เห็นได้ชัด, โดดเด่น",
      "evident": "ชัดแจ้ง, ประจักษ์ (มีหลักฐาน)",
      "noticeable": "สังเกตเห็นได้ชัด (ทั่วไป)",
      "obvious": "ชัดเจน (จนไม่ต้องพิสูจน์)"
    }
  },
  {
    thai: "กลุ่มประยุกต์ใช้ / ใช้ประโยชน์",
    answers: ["apply", "utilize", "employ", "implement", "exploit"],
    details: {
      "apply": "ประยุกต์ใช้, สมัคร",
      "utilize": "ใช้ประโยชน์ (ให้คุ้มค่า)",
      "employ": "ใช้ (ทักษะ), จ้างงาน",
      "implement": "นำไปปฏิบัติ (แผน, นโยบาย)",
      "exploit": "แสวงหาผลประโยชน์ (มักเชิงลบ)"
    }
  },
  {
    thai: "กลุ่มซาบซึ้ง / เห็นคุณค่า",
    answers: ["appreciate", "admire", "acknowledge", "comprehend", "be grateful for"],
    details: {
      "appreciate": "ซาบซึ้ง, เห็นคุณค่า",
      "admire": "ชื่นชม",
      "acknowledge": "ยอมรับ (คุณค่า, ความจริง)",
      "comprehend": "เข้าใจ (อย่างถ่องแท้)",
      "be grateful for": "รู้สึกขอบคุณสำหรับ"
    }
  },
  {
    thai: "กลุ่มเหมาะสม",
    answers: ["appropriate", "proper", "suitable", "well-suited", "fitting"],
    details: {
      "appropriate": "เหมาะสม (กาลเทศะ)",
      "proper": "เหมาะสม, ถูกต้อง (ตามกฎระเบียบ)",
      "suitable": "เหมาะสม (เข้ากันได้ดี)",
      "well-suited": "เหมาะสมอย่างยิ่ง",
      "fitting": "เหมาะสม (พอเหมาะกับโอกาส)"
    }
  },
  {
    thai: "กลุ่มอนุมัติ / ยินยอม",
    answers: ["approve", "accept", "consent", "endorse", "authorize"],
    details: {
      "approve": "เห็นชอบ, อนุมัติ (เป็นทางการ)",
      "accept": "ยอมรับ",
      "consent": "ยินยอม, อนุญาต",
      "endorse": "รับรอง, สนับสนุน",
      "authorize": "ให้อำนาจ, อนุมัติ"
    }
  },
  {
    thai: "กลุ่มความถนัด / พรสวรรค์",
    answers: ["aptitude", "ability", "capability", "competence", "talent"],
    details: {
      "aptitude": "ความถนัด (ตามธรรมชาติ)",
      "ability": "ความสามารถ (ทั่วไป)",
      "capability": "ความสามารถ, ศักยภาพ",
      "competence": "ความสามารถ (มีทักษะเพียงพอ)",
      "talent": "พรสวรรค์"
    }
  },
  {
    thai: "กลุ่มกระตุ้น / ปลุกเร้า",
    answers: ["arouse", "encourage", "provoke", "stimulate", "urge"],
    details: {
      "arouse": "กระตุ้น, ปลุกเร้า (อารมณ์, ความสงสัย)",
      "encourage": "ส่งเสริม, ให้กำลังใจ",
      "provoke": "ยั่วยุ (มักเชิงลบ)",
      "stimulate": "กระตุ้น (ให้เคลื่อนไหว, พัฒนา)",
      "urge": "กระตุ้น, เรียกร้อง (ผลักดันอย่างแรง)"
    }
  },
  {
    thai: "กลุ่มปลอม / เทียม / สังเคราะห์",
    answers: ["artificial", "made-up", "man-made", "synthetic", "false", "fake"],
    details: {
      "artificial": "ปลอม, เทียม (เลียนแบบธรรมชาติ)",
      "made-up": "ที่แต่งขึ้น (เรื่องไม่จริง)",
      "man-made": "ที่มนุษย์สร้างขึ้น",
      "synthetic": "สังเคราะห์ (เคมี)",
      "false": "เท็จ, ปลอม (ไม่จริง)",
      "fake": "ปลอม, เลียนแบบ"
    }
  },
  {
    thai: "กลุ่มความปรารถนา / ทะเยอทะยาน",
    answers: ["aspiration", "aim", "ambition", "craving", "desire"],
    details: {
      "aspiration": "ความปรารถนา, ความทะเยอทะยาน (เป้าหมายสูงส่ง)",
      "aim": "จุดมุ่งหมาย, ตั้งใจ",
      "ambition": "ความทะเยอทะยาน (ความอยากสำเร็จ)",
      "craving": "ความอยาก (รุนแรง)",
      "desire": "ความปรารถนา, ต้องการ"
    }
  },
  {
    thai: "กลุ่มช่วยเหลือ / สนับสนุน",
    answers: ["assist", "aid", "contribute", "facilitate", "support", "sustain"],
    details: {
      "assist": "ช่วยเหลือ (สนับสนุนการทำงาน)",
      "aid": "ช่วยเหลือ (เป็นทางการ, ผู้ประสบภัย)",
      "contribute": "สนับสนุน, บริจาค, มีส่วนร่วม",
      "facilitate": "อำนวยความสะดวก (ทำให้ง่ายขึ้น)",
      "support": "สนับสนุน (ให้กำลังใจ, ค้ำจุน)",
      "sustain": "ประคองไว้, รักษาไว้"
    }
  },
  {
    thai: "กลุ่มคบค้า / เข้าสังคม",
    answers: ["associate", "make friends", "keep company", "join up", "socialize"],
    details: {
      "associate": "คบค้า, เชื่อมโยง; (n) เพื่อนร่วมงาน",
      "make friends": "ผูกมิตร",
      "keep company": "คบค้าสมาคม, อยู่เป็นเพื่อน",
      "join up": "เข้าร่วม (กลุ่ม)",
      "socialize": "เข้าสังคม, สังสรรค์"
    }
  },
  {
    thai: "กลุ่มสันนิษฐาน / ทึกทัก",
    answers: ["assume", "presume", "guess", "suppose", "take for granted"],
    details: {
      "assume": "สันนิษฐาน, ทึกทัก (ไม่มีหลักฐาน)",
      "presume": "สันนิษฐาน (มีเหตุผลบ้าง)",
      "guess": "เดา (ไม่มีข้อมูล)",
      "suppose": "สมมติว่า, คาดว่า",
      "take for granted": "ทึกทักเอาเอง, ไม่เห็นคุณค่า"
    }
  },

  // SET 4: กลุ่มที่ 61-80
  {
    thai: "กลุ่มรับรอง / ทำให้มั่นใจ",
    answers: ["assure", "affirm", "guarantee", "promise", "make sure"],
    details: {
      "assure": "รับรอง, ทำให้มั่นใจ",
      "affirm": "ยืนยัน (หนักแน่น)",
      "guarantee": "รับประกัน",
      "promise": "สัญญา",
      "make sure": "ทำให้แน่ใจ (ตรวจสอบ)"
    }
  },
  {
    thai: "กลุ่มทำให้ประหลาดใจ",
    answers: ["astonish", "amaze", "astound", "bewilder", "surprise", "shock"],
    details: {
      "astonish": "ทำให้ประหลาดใจ (อย่างมาก)",
      "amaze": "ทำให้ทึ่ง",
      "astound": "ทำให้ตกตะลึง (จนอึ้ง)",
      "bewilder": "ทำให้สับสนงุนงง",
      "surprise": "ทำให้ประหลาดใจ (ทั่วไป)",
      "shock": "ทำให้ตกใจ (เชิงลบ)"
    }
  },
  {
    thai: "กลุ่มบรรลุ / ทำสำเร็จ",
    answers: ["attain", "accomplish", "achieve", "acquire", "fulfill"],
    details: {
      "attain": "บรรลุ, ทำสำเร็จ (สิ่งที่ยาก, สูงส่ง)",
      "accomplish": "ทำสำเร็จ (งาน, แผนการ)",
      "achieve": "บรรลุผลสำเร็จ (เป้าหมาย)",
      "acquire": "ได้รับมา (ทักษะ, ความรู้)",
      "fulfill": "บรรลุ, ทำให้สมหวัง (หน้าที่, ความฝัน)"
    }
  },
  {
    thai: "กลุ่มเข้าร่วม / ปรากฏตัว",
    answers: ["attend", "appear", "join", "visit", "participate", "be present"],
    details: {
      "attend": "เข้าร่วม (ประชุม, เรียน), ดูแล",
      "appear": "ปรากฏตัว, ดูเหมือนว่า",
      "join": "เข้าร่วม (เป็นสมาชิก)",
      "visit": "เยี่ยมเยียน",
      "participate": "มีส่วนร่วม (ทำกิจกรรม)",
      "be present": "อยู่ในที่นั้น, เข้าร่วม"
    }
  },
  {
    thai: "กลุ่มดึงดูดใจ / ยั่วยวน",
    answers: ["attract", "allure", "appeal to", "captivate", "fascinate", "tempt", "seduce"],
    details: {
      "attract": "ดึงดูดใจ",
      "allure": "ยั่วยวน, ดึงดูด (ด้วยเสน่ห์)",
      "appeal to": "ดึงดูดความสนใจ, ร้องขอ",
      "captivate": "ทำให้หลงใหล, จับใจ",
      "fascinate": "ทำให้หลงใหล (จนอยากรู้)",
      "tempt": "ล่อใจ (ให้อยากทำสิ่งที่ไม่ควร)",
      "seduce": "ยั่วยวน (เชิงเพศ, ให้ทำผิด)"
    }
  },
  {
    thai: "กลุ่มอำนาจ / การอนุญาต",
    answers: ["authority", "approval", "consent", "license", "permission", "influence"],
    details: {
      "authority": "อำนาจหน้าที่, ผู้มีอำนาจ",
      "approval": "การอนุมัติ",
      "consent": "การยินยอม",
      "license": "ใบอนุญาต",
      "permission": "การอนุญาต",
      "influence": "อิทธิพล"
    }
  },
  {
    thai: "กลุ่มรับรู้ / ตระหนัก / ใส่ใจ",
    answers: ["aware", "conscious", "acquainted", "appreciative", "attentive"],
    details: {
      "aware": "ตระหนัก, รับรู้, รู้ตัว",
      "conscious": "มีสติ, รับรู้ (โดยประสาทสัมผัส)",
      "acquainted": "คุ้นเคย (รู้จัก)",
      "appreciative": "เห็นคุณค่า, ซาบซึ้ง",
      "attentive": "เอาใจใส่ (จดจ่อ)"
    }
  },
  {
    thai: "กลุ่มงุ่มง่าม / ไม่ชำนาญ",
    answers: ["awkward", "clumsy", "inept", "inexpert", "maladroit", "unskillful"],
    details: {
      "awkward": "งุ่มง่าม, เคอะเขิน, อึดอัดใจ",
      "clumsy": "ซุ่มซ่าม (เคลื่อนไหวไม่คล่อง)",
      "inept": "ไม่ชำนาญ, ขาดทักษะ",
      "inexpert": "ไม่เชี่ยวชาญ",
      "maladroit": "งุ่มง่าม (คำทางการ)",
      "unskillful": "ไร้ทักษะ"
    }
  },
  {
    thai: "กลุ่มเนรเทศ / ขับไล่",
    answers: ["banish", "excommunicate", "exile", "expel"],
    details: {
      "banish": "เนรเทศ, ขจัดออกไป",
      "excommunicate": "ขับออกจากศาสนา",
      "exile": "เนรเทศ (ทางการเมือง)",
      "expel": "ขับไล่ (ออกจากกลุ่ม, โรงเรียน)"
    }
  },
  {
    thai: "กลุ่มพฤติกรรม / มารยาท",
    answers: ["behavior", "comportment", "conduct", "courtesy", "manners", "performance"],
    details: {
      "behavior": "ความประพฤติ, พฤติกรรม",
      "comportment": "การวางตัว (คำทางการ)",
      "conduct": "ความประพฤติ (เชิงศีลธรรม)",
      "courtesy": "มารยาท, ความสุภาพ",
      "manners": "มารยาท (การเข้าสังคม)",
      "performance": "การกระทำ, ผลการปฏิบัติงาน"
    }
  },
  {
    thai: "กลุ่มเป็นประโยชน์",
    answers: ["beneficial", "advantageous", "constructive", "fruitful", "helpful", "productive"],
    details: {
      "beneficial": "เป็นประโยชน์ (ส่งผลดี)",
      "advantageous": "เป็นประโยชน์ (ให้ข้อได้เปรียบ)",
      "constructive": "สร้างสรรค์ (ช่วยให้พัฒนา)",
      "fruitful": "เกิดผลดี, มีประโยชน์",
      "helpful": "เป็นประโยชน์, ช่วยเหลือ (ทั่วไป)",
      "productive": "มีประสิทธิผล (สร้างผลลัพธ์ได้มาก)"
    }
  },
  {
    thai: "กลุ่มทรยศ / หลอกลวง",
    answers: ["betray", "cheat", "deceive", "be dishonest to"],
    details: {
      "betray": "ทรยศ, หักหลัง, เผย (ความลับ)",
      "cheat": "โกง, นอกใจ",
      "deceive": "หลอกลวง (ทำให้เข้าใจผิด)",
      "be dishonest to": "ไม่ซื่อสัตย์ต่อ"
    }
  },
  {
    thai: "กลุ่มทำให้สับสน / งุนงง",
    answers: ["bewilder", "confuse", "perplex", "puzzle", "baffle"],
    details: {
      "bewilder": "ทำให้สับสนงุนงง (จนทำอะไรไม่ถูก)",
      "confuse": "ทำให้สับสน (ทั่วไป)",
      "perplex": "ทำให้งุนงง (เพราะซับซ้อน)",
      "puzzle": "ทำให้งง (เหมือนเจอปริศนา)",
      "baffle": "ทำให้งุนงง (จนไม่เข้าใจเลย)"
    }
  },
  {
    thai: "กลุ่มชีวประวัติ / เรื่องราวชีวิต",
    answers: ["biography", "life-story", "memoirs", "recollections"],
    details: {
      "biography": "ชีวประวัติ (คนอื่นเขียน)",
      "life-story": "เรื่องราวชีวิต",
      "memoirs": "บันทึกความทรงจำ (เล่าเอง)",
      "recollections": "ความทรงจำ"
    }
  },
  {
    thai: "กลุ่มแปลก / พิสดาร",
    answers: ["bizarre", "strange", "odd", "weird", "queer", "eccentric", "peculiar"],
    details: {
      "bizarre": "แปลก, พิสดาร",
      "strange": "แปลก (ไม่คุ้นเคย)",
      "odd": "แปลก (พิลึก), เลขคี่",
      "weird": "แปลกประหลาด (น่าขนลุก)",
      "queer": "แปลก, พิลึก (คำเก่า)",
      "eccentric": "แปลก (คนนิสัยไม่เหมือนใคร)",
      "peculiar": "แปลก (เฉพาะตัว), ประหลาด"
    }
  },
  {
    thai: "กลุ่มคุยโต / อวดดี",
    answers: ["boastful", "conceited", "big-headed", "bragging"],
    details: {
      "boastful": "คุยโตโอ้อวด",
      "conceited": "ทะนงตัว (หลงตัวเอง)",
      "big-headed": "หัวสูง, อวดดี (ภาษาพูด)",
      "bragging": "ที่โอ้อวด, โอ้อวด"
    }
  },
  {
    thai: "กลุ่มสินบน / จูงใจ",
    answers: ["bribe", "backhander", "enticement", "inducement", "corrupt"],
    details: {
      "bribe": "สินบน, ติดสินบน",
      "backhander": "สินบน (เงินใต้โต๊ะ)",
      "enticement": "สิ่งล่อใจ",
      "inducement": "สิ่งจูงใจ (เป็นทางการ)",
      "corrupt": "ทำให้ทุจริต, ทุจริต"
    }
  },
  {
    thai: "กลุ่มแพร่ภาพ / ประกาศ",
    answers: ["broadcast", "advertise", "make public", "be on air"],
    details: {
      "broadcast": "กระจายเสียง, แพร่ภาพ, ประกาศ",
      "advertise": "โฆษณา",
      "make public": "ทำให้เป็นสาธารณะ",
      "be on air": "ออกอากาศ"
    }
  },
  {
    thai: "กลุ่มโหดร้าย / ทารุณ",
    answers: ["brutal", "atrocious", "ferocious", "barbaric", "beastly", "blood-thirsty"],
    details: {
      "brutal": "โหดร้ายทารุณ",
      "atrocious": "โหดร้ายอย่างชั่วช้า",
      "ferocious": "ดุร้าย (เหมือนสัตว์ป่า)",
      "barbaric": "ป่าเถื่อน",
      "beastly": "โหดร้าย, แย่มาก",
      "blood-thirsty": "กระหายเลือด"
    }
  },
  {
    thai: "กลุ่มโจร / ผู้บุกรุก",
    answers: ["burglar", "robber", "intruder", "house-breaker"],
    details: {
      "burglar": "คนขโมย, นักย่องเบา (งัดแงะ)",
      "robber": "โจร (ปล้นซึ่งหน้า)",
      "intruder": "ผู้บุกรุก",
      "house-breaker": "นักย่องเบา"
    }
  },

  // SET 5: กลุ่มที่ 81-100
  {
    thai: "กลุ่มภัยพิบัติ / หายนะ",
    answers: ["calamity", "catastrophe", "disaster", "misfortune", "tragedy"],
    details: {
      "calamity": "ภัยพิบัติ, หายนะ",
      "catastrophe": "หายนะ (ครั้งใหญ่, กะทันหัน)",
      "disaster": "ภัยพิบัติ (ทั่วไป)",
      "misfortune": "โชคร้าย (ส่วนบุคคล)",
      "tragedy": "โศกนาฏกรรม"
    }
  },
  {
    thai: "กลุ่มสัตว์กินเนื้อ/พืช",
    answers: ["carnivore", "herbivore", "omnivore"],
    details: {
      "carnivore": "สัตว์กินเนื้อ",
      "herbivore": "สัตว์กินพืช",
      "omnivore": "สัตว์กินพืชและเนื้อ"
    }
  },
  {
    thai: "กลุ่มประเภท / ชนิด",
    answers: ["category", "class", "classification", "division", "kind", "sort", "type"],
    details: {
      "category": "ชนิด, ประเภท (กลุ่มที่มีลักษณะร่วมกัน)",
      "class": "ชนชั้น, ประเภท (การแบ่งกลุ่มตามระดับ, คุณสมบัติ)",
      "classification": "การจำแนกประเภท (การจัดหมวดหมู่)",
      "division": "การแบ่ง, แผนก (ส่วนที่แบ่งออกมา)",
      "kind": "ชนิด (ทั่วไป)",
      "sort": "ชนิด (ทั่วไป)",
      "type": "ประเภท (ทั่วไป)"
    }
  },
  {
    thai: "กลุ่มแน่นอน / มั่นใจ",
    answers: ["certain", "assured", "confident", "positive", "sure"],
    details: {
      "certain": "แน่นอน (มั่นใจ, ไม่สงสัย)",
      "assured": "มั่นใจ (ในตัวเอง, ผลลัพธ์)",
      "confident": "มั่นใจ (รู้สึกมั่นใจ)",
      "positive": "มั่นใจ (คิดในแง่บวก), บวก",
      "sure": "แน่ใจ (ทั่วไป)"
    }
  },
  {
    thai: "กลุ่มเรื้อรัง / ต่อเนื่อง",
    answers: ["chronic", "ceaseless", "constant", "continuing", "incessant", "lasting", "persistent"],
    details: {
      "chronic": "เรื้อรัง (เป็นนาน, รักษาไม่หายขาด)",
      "ceaseless": "ไม่หยุดหย่อน (ไม่หยุดเลย)",
      "constant": "คงที่, ต่อเนื่อง (เกิดขึ้นตลอดเวลา)",
      "continuing": "ที่ดำเนินต่อไป",
      "incessant": "ไม่หยุดหย่อน (ต่อเนื่องจนน่ารำคาญ)",
      "lasting": "คงทน, ยาวนาน",
      "persistent": "ที่คงอยู่นาน, ดื้อ (ยังคงอยู่แม้พยายามกำจัด)"
    }
  },
  {
    thai: "กลุ่มหมุนเวียน / เผยแพร่",
    answers: ["circulate", "disseminate", "publicize", "spread", "make known"],
    details: {
      "circulate": "หมุนเวียน, แพร่กระจาย (ข่าว, เลือด, อากาศ)",
      "disseminate": "เผยแพร่ (ข้อมูล, ความรู้ให้กว้างขวาง)",
      "publicize": "ประชาสัมพันธ์ (ทำให้เป็นที่รู้จักต่อสาธารณะ)",
      "spread": "แพร่กระจาย (ทั่วไป เช่น ข่าวลือ, โรค, ทาเนย)",
      "make known": "ทำให้เป็นที่รู้จัก (แจ้งให้ทราบ)"
    }
  },
  {
    thai: "กลุ่มรอบคอบ / ระมัดระวัง",
    answers: ["circumspect", "cautious", "prudent", "attentive", "mindful", "vigilant"],
    details: {
      "circumspect": "รอบคอบ, ระวัง (คิดหน้าคิดหลังก่อนทำ/พูด)",
      "cautious": "ระมัดระวัง (ระวังอันตราย, ความผิดพลาด)",
      "prudent": "รอบคอบ (คิดถึงผลในอนาคต, สุขุม)",
      "attentive": "เอาใจใส่ (ใส่ใจรายละเอียด, ตั้งใจฟัง)",
      "mindful": "ตระหนัก, ใส่ใจ (รู้ตัวว่าทำอะไร, คำนึงถึง)",
      "vigilant": "ระแวดระวัง (เฝ้าระวังอันตรายไม่ลดละ)"
    }
  },
  {
    thai: "กลุ่มสถานการณ์ / เหตุการณ์",
    answers: ["circumstance", "event", "happening", "incident", "situation", "case"],
    details: {
      "circumstance": "สถานการณ์, เหตุการณ์แวดล้อม, กรณี",
      "event": "เหตุการณ์ (สำคัญ, ที่วางแผนไว้)",
      "happening": "เหตุการณ์ (ที่เกิดขึ้น, ทั่วไป)",
      "incident": "เหตุการณ์ (มักไม่คาดคิด, อุบัติเหตุ, เรื่องไม่ดี)",
      "situation": "สถานการณ์ (สภาพแวดล้อม, เหตุการณ์ขณะนั้น)",
      "case": "กรณี (สถานการณ์เฉพาะ, ตัวอย่าง, คดี)"
    }
  },
  {
    thai: "กลุ่มทำให้อธิบาย / กระจ่าง",
    answers: ["clarify", "clear up", "explain", "make clear", "elucidate"],
    details: {
      "clarify": "ทำให้กระจ่าง, ชัดเจน (อธิบายให้เข้าใจง่าย)",
      "clear up": "ทำให้ชัดเจน (อธิบายสิ่งที่สับสน), (อากาศ)แจ่มใส",
      "explain": "อธิบาย (ทำให้เข้าใจ, ทั่วไป)",
      "make clear": "ทำให้ชัดเจน",
      "elucidate": "อธิบายให้ชัดเจน (สิ่งที่ซับซ้อน, คำทางการ)"
    }
  },
  {
    thai: "กลุ่มทำงานร่วมกัน",
    answers: ["collaborate", "cooperate", "team up", "work together"],
    details: {
      "collaborate": "ทำงานร่วมมือกัน (อย่างใกล้ชิด, แบ่งปันความคิด)",
      "cooperate": "ร่วมมือ (ทำงานร่วมกันเพื่อเป้าหมาย, ทั่วไป)",
      "team up": "จับทีม (รวมกลุ่มกัน, ภาษาพูด)",
      "work together": "ทำงานด้วยกัน"
    }
  },
  {
    thai: "กลุ่มกระทำ / ปฏิบัติ / ผูกมัด",
    answers: ["commit", "carry out", "execute", "perform", "be guilty of"],
    details: {
      "commit": "กระทำผิด (อาชญากรรม), ผูกมัด, ให้คำมั่น, อุทิศตัว",
      "carry out": "ดำเนินการ (ตามแผน, คำสั่ง)",
      "execute": "ดำเนินการ (ตามแผนทางการ), ประหารชีวิต",
      "perform": "ปฏิบัติ (หน้าที่, งาน), แสดง (ละคร, ดนตรี)",
      "be guilty of": "มีความผิดฐาน... (ได้กระทำผิดสิ่งนั้น)"
    }
  },
  {
    thai: "กลุ่มการชดเชย / คืนเงิน",
    answers: ["compensation", "refund", "reimbursement", "repayment"],
    details: {
      "compensation": "การชดเชย (ค่าเสียหาย, สิ่งทดแทน)",
      "refund": "การคืนเงิน, คืนเงิน (ค่าสินค้า/บริการที่ไม่พอใจ)",
      "reimbursement": "การเบิกเงินคืน (ค่าใช้จ่ายที่สำรองจ่ายไป)",
      "repayment": "การชำระหนี้คืน"
    }
  },
  {
    thai: "กลุ่มซับซ้อน",
    answers: ["complicated", "complex", "perplexing", "sophisticated", "tricky"],
    details: {
      "complicated": "ซับซ้อน (เข้าใจยาก, มีหลายส่วน)",
      "complex": "ซับซ้อน (มีหลายส่วนประกอบที่เชื่อมโยงกัน)",
      "perplexing": "น่างุนงง (ซับซ้อนจนทำให้สับสน)",
      "sophisticated": "ซับซ้อน (เทคโนโลยี), ช่ำชอง, มีรสนิยมสูง (คน)",
      "tricky": "ยุ่งยาก, เจ้าเล่ห์ (ต้องใช้ทักษะ, มีความซับซ้อนแอบแฝง)"
    }
  },
  {
    thai: "กลุ่มคำชมเชย",
    answers: ["compliment", "admiration", "praise", "appreciation", "approval", "commendation"],
    details: {
      "compliment": "คำชม, ชมเชย",
      "admiration": "ความชื่นชม (ความรู้สึกนับถือ)",
      "praise": "การสรรเสริญ, ชมเชย (ยกย่องอย่างชัดเจน)",
      "appreciation": "ความซาบซึ้ง, การเห็นคุณค่า",
      "approval": "ความเห็นชอบ, การอนุมัติ",
      "commendation": "การยกย่อง (ชมเชยอย่างเป็นทางการ)"
    }
  },
  {
    thai: "กลุ่มเข้าใจ (อย่างลึกซึ้ง)",
    answers: ["comprehend", "appreciate", "apprehend", "conceive", "perceive", "understand"],
    details: {
      "comprehend": "เข้าใจ (อย่างถ่องแท้, ครอบคลุม)",
      "appreciate": "เข้าใจ (คุณค่า, ความสำคัญ), ซาบซึ้ง",
      "apprehend": "เข้าใจ (แนวคิด, คำทางการ), จับกุม",
      "conceive": "เข้าใจ (แนวคิด), คิดขึ้นมา, ตั้งครรภ์",
      "perceive": "รับรู้, เข้าใจ (ผ่านการมองเห็น, การตีความ)",
      "understand": "เข้าใจ (ทั่วไป)"
    }
  },
  {
    thai: "กลุ่มเป็นการบังคับ",
    answers: ["compulsory", "obligatory", "mandatory", "imperative", "unavoidable"],
    details: {
      "compulsory": "เป็นการบังคับ (ต้องทำตามกฎ/คำสั่ง)",
      "obligatory": "เป็นการบังคับ (โดยกฎ, ข้อผูกมัด)",
      "mandatory": "เป็นการบังคับ (ตามคำสั่ง, กฎหมาย)",
      "imperative": "จำเป็นอย่างยิ่ง, เป็นการบังคับ (ต้องทำเร่งด่วน)",
      "unavoidable": "หลีกเลี่ยงไม่ได้"
    }
  },
  {
    thai: "กลุ่มจดจ่อ / รวมศูนย์",
    answers: ["concentrate", "focus", "centralize", "pay attention to"],
    details: {
      "concentrate": "จดจ่อ, ทำสมาธิ, รวมศูนย์",
      "focus": "จดจ่อ (เพ่งความสนใจไปที่สิ่งเดียว)",
      "centralize": "รวมศูนย์กลาง (อำนาจ, การควบคุม)",
      "pay attention to": "ใส่ใจกับ..."
    }
  },
  {
    thai: "กลุ่มกระชับ / รัดกุม",
    answers: ["concise", "brief", "compact", "concentrated", "succinct", "short"],
    details: {
      "concise": "กระชับ, รัดกุม (สั้นแต่ได้ใจความ)",
      "brief": "สั้น, กระชับ (ใช้เวลาน้อย, ยาวน้อย)",
      "compact": "อัดแน่น (ใช้พื้นที่น้อย), ตลับแป้ง",
      "concentrated": "เข้มข้น (มีความเข้มข้นสูง), ที่จดจ่อ",
      "succinct": "กระชับ, รัดกุม (สั้นแต่สื่อความหมายชัดเจน)",
      "short": "สั้น"
    }
  },
  {
    thai: "กลุ่มสภาพ / เงื่อนไข / ข้อจำกัด",
    answers: ["condition", "situation", "circumstance", "limitation", "restriction"],
    details: {
      "condition": "สภาพ (สิ่งของ, ร่างกาย), เงื่อนไข, ข้อจำกัด",
      "situation": "สถานการณ์ (สภาพแวดล้อมขณะนั้น)",
      "circumstance": "สถานการณ์แวดล้อม, เหตุการณ์, กรณี",
      "limitation": "ข้อจำกัด (ขอบเขต, สิ่งที่จำกัด)",
      "restriction": "ข้อจำกัด, ข้อห้าม (สิ่งที่ควบคุมหรือห้าม)"
    }
  },
  {
    thai: "กลุ่มสารภาพ / ยอมรับ",
    answers: ["confess", "admit", "acknowledge", "concede", "disclose", "divulge"],
    details: {
      "confess": "สารภาพ (ยอมรับผิด, โดยเฉพาะเรื่องใหญ่)",
      "admit": "ยอมรับ (ความจริง, ความผิด)",
      "acknowledge": "ยอมรับ (ความจริง, อย่างเป็นทางการ)",
      "concede": "ยอมรับ (ว่าแพ้หรือผิด, อย่างไม่เต็มใจ)",
      "disclose": "เปิดเผย (ข้อมูลที่เป็นความลับ)",
      "divulge": "เปิดเผย (ความลับ, มักเป็นเรื่องส่วนตัว)"
    }
  },

  // SET 6: กลุ่มที่ 101-120
  {
    thai: "กลุ่มเป็นความลับ",
    answers: ["confidential", "secret", "personal", "private", "concealed", "hidden"],
    details: {
      "confidential": "เป็นความลับ (ต้องเก็บเป็นความลับ)",
      "secret": "ความลับ, ที่เป็นความลับ (ที่ปกปิด)",
      "personal": "ส่วนตัว (เฉพาะบุคคล)",
      "private": "ส่วนตัว (ไม่ต้องการให้คนอื่นยุ่ง)",
      "concealed": "ที่ถูกซ่อนไว้ (ถูกปิดบัง)",
      "hidden": "ที่ถูกซ่อนไว้ (หาไม่เจอ)"
    }
  },
  {
    thai: "กลุ่มมีสติ / รับรู้ / เจตนา",
    answers: ["conscious", "alert", "awake", "aware", "knowing", "sensible"],
    details: {
      "conscious": "มีสติ, รับรู้ (รู้ตัวว่าเกิดอะไรขึ้น), โดยเจตนา",
      "alert": "ตื่นตัว, ระแวดระวัง, เตือนภัย",
      "awake": "ตื่น (ไม่หลับ)",
      "aware": "ตระหนัก, รับรู้ (ถึงสถานการณ์, ข้อมูล)",
      "knowing": "ที่รู้ (ว่ากำลังทำอะไร, รู้ความจริง)",
      "sensible": "มีเหตุผล (ทางปฏิบัติ), (ในที่นี้) รับรู้ได้"
    }
  },
  {
    thai: "กลุ่มการอนุญาต / ยินยอม",
    answers: ["consent", "agreement", "approval", "permission", "accede", "concede"],
    details: {
      "consent": "การอนุญาต, ยินยอม (อนุญาตให้ทำ)",
      "agreement": "ข้อตกลง, ความเห็นด้วย (การเห็นพ้องกัน)",
      "approval": "การอนุมัติ, ความเห็นชอบ (จากผู้มีอำนาจ)",
      "permission": "การอนุญาต (ให้ทำ, ทั่วไป)",
      "accede": "ยินยอม (ต่อข้อเรียกร้อง, คำขอ)",
      "concede": "ยอมรับ (ว่าแพ้, ว่าเป็นจริง), ยินยอม (อย่างไม่เต็มใจ)"
    }
  },
  {
    thai: "กลุ่มผลที่ตามมา / ผลลัพธ์",
    answers: ["consequence", "result", "effect", "outcome", "upshot"],
    details: {
      "consequence": "ผลที่ตามมา (ผลจากการกระทำ, มักไม่ดี)",
      "result": "ผลลัพธ์ (สิ่งที่เกิดขึ้นจากการกระทำ, ทั่วไป)",
      "effect": "ผลกระทบ (ผลจากการเปลี่ยนแปลง)",
      "outcome": "ผลลัพธ์ (สุดท้ายของกระบวนการ, เหตุการณ์)",
      "upshot": "ผลลัพธ์สุดท้าย, ข้อสรุป (ภาษาไม่ทางการ)"
    }
  },
  {
    thai: "กลุ่มอนุรักษ์ / รักษาไว้",
    answers: ["conserve", "maintain", "protect", "save", "store up"],
    details: {
      "conserve": "สงวน, อนุรักษ์ (ใช้ทรัพยากรอย่างระวัง, รักษาธรรมชาติ)",
      "maintain": "บำรุงรักษา (รักษาสภาพเดิม), รักษาไว้, ยืนกราน",
      "protect": "ปกป้อง (จากอันตราย)",
      "save": "รักษา, ประหยัด, ช่วยชีวิต, บันทึก (ข้อมูล)",
      "store up": "เก็บสะสมไว้ (ใช้ในอนาคต)"
    }
  },
  {
    thai: "กลุ่มมากมาย / สำคัญ",
    answers: ["considerable", "important", "noticeable", "significant", "substantial"],
    details: {
      "considerable": "มากมาย, สำคัญ (ในระดับที่สังเกตได้)",
      "important": "สำคัญ",
      "noticeable": "สังเกตเห็นได้ชัด (เห็นได้ง่าย)",
      "significant": "สำคัญ, มีนัยสำคัญ (ส่งผลกระทบ, มีจำนวนมาก)",
      "substantial": "มากมาย, แข็งแรง (มีปริมาณมาก, พอสมควร)"
    }
  },
  {
    thai: "กลุ่มนึกถึงผู้อื่น / เห็นอกเห็นใจ",
    answers: ["considerate", "attentive", "caring", "sensitive", "sympathetic", "thoughtful"],
    details: {
      "considerate": "นึกถึงผู้อื่น, เห็นอกเห็นใจ (คิดถึงความรู้สึกคนอื่น)",
      "attentive": "เอาใจใส่ (ใส่ใจรายละเอียด, ความต้องการผู้อื่น)",
      "caring": "ห่วงใย, เอื้ออาทร",
      "sensitive": "อ่อนไหว, เข้าอกเข้าใจ (รับรู้อารมณ์ง่าย), ละเอียดอ่อน (ประเด็น)",
      "sympathetic": "เห็นอกเห็นใจ (เข้าใจและสงสารในความทุกข์)",
      "thoughtful": "นึกถึงผู้อื่น, รอบคอบ (คิดถึงความรู้สึกคนอื่น)"
    }
  },
  {
    thai: "กลุ่มอย่างต่อเนื่อง / มั่นคง",
    answers: ["constantly", "consistently", "firmly", "stably", "steadily"],
    details: {
      "constantly": "อย่างคงที่, ตลอดเวลา (เกิดขึ้นซ้ำๆ ไม่หยุด)",
      "consistently": "อย่างสม่ำเสมอ (ทำเหมือนเดิมทุกครั้ง)",
      "firmly": "อย่างมั่นคง (หนักแน่น, ไม่เปลี่ยนแปลง)",
      "stably": "อย่างมั่นคง (ไม่ผันผวน, คงที่)",
      "steadily": "อย่างต่อเนื่อง, อย่างมั่นคง (ไม่หยุด, ค่อยเป็นค่อยไป)"
    }
  },
  {
    thai: "กลุ่มทำให้ปนเปื้อน / เน่าเสีย",
    answers: ["contaminate", "adulterate", "infect", "pollute", "spoil", "stain"],
    details: {
      "contaminate": "ทำให้ปนเปื้อน (ทำให้สกปรก, ไม่บริสุทธิ์)",
      "adulterate": "ปลอมปน (อาหาร, ลดคุณภาพ)",
      "infect": "ทำให้ติดเชื้อ, แพร่เชื้อ",
      "pollute": "ทำให้เป็นมลพิษ (สิ่งแวดล้อม)",
      "spoil": "ทำให้เน่าเสีย (อาหาร), ทำให้เสีย, ตามใจ (เด็ก)",
      "stain": "ทำให้เปื้อน, รอยเปื้อน"
    }
  },
  {
    thai: "กลุ่มซึ่งขัดแย้งกัน",
    answers: ["contradictory", "different", "contrary", "conflicting", "discrepant", "incompatible"],
    details: {
      "contradictory": "ซึ่งขัดแย้งกัน (ข้อมูล, คำพูดขัดกันเอง)",
      "different": "แตกต่าง",
      "contrary": "ตรงกันข้าม (อย่างสิ้นเชิง)",
      "conflicting": "ที่ขัดแย้งกัน (ข้อมูล, ผลประโยชน์)",
      "discrepant": "ที่ขัดแย้งกัน (ข้อมูล, ตัวเลขไม่ตรงกัน)",
      "incompatible": "ที่เข้ากันไม่ได้ (นิสัย, ซอฟต์แวร์)"
    }
  },
  {
    thai: "กลุ่มบริจาค / มีส่วนร่วม",
    answers: ["contribute", "donate", "provide", "supply", "bestow"],
    details: {
      "contribute": "บริจาค, สนับสนุน, มีส่วนร่วม (ให้เงิน, ความคิด, เขียนบทความ)",
      "donate": "บริจาค (เงิน, สิ่งของ, เลือด เพื่อการกุศล)",
      "provide": "จัดหาให้ (สิ่งที่จำเป็น)",
      "supply": "จัดหาให้ (มักปริมาณมาก), อุปทาน",
      "bestow": "มอบให้ (รางวัล, เกียรติยศ, คำทางการ)"
    }
  },
  {
    thai: "กลุ่มร่วมมือกัน",
    answers: ["cooperate", "collaborate", "combine", "support each other", "work together"],
    details: {
      "cooperate": "ร่วมมือกัน (ทำงานร่วมกันเพื่อเป้าหมาย, ทั่วไป)",
      "collaborate": "ทำงานร่วมกัน (อย่างใกล้ชิด, แบ่งปันความคิด)",
      "combine": "รวมกัน",
      "support each other": "สนับสนุนซึ่งกันและกัน",
      "work together": "ทำงานด้วยกัน"
    }
  },
  {
    thai: "กลุ่มสุภาพ / มีมารยาท",
    answers: ["courteous", "polite", "respectful", "considerate", "well-mannered"],
    details: {
      "courteous": "สุภาพ, มีมารยาท (นอบน้อม, ให้เกียรติ)",
      "polite": "สุภาพ (ตามมาตรฐานสังคม, ทั่วไป)",
      "respectful": "ให้เกียรติ, เคารพ (แสดงความเคารพ)",
      "considerate": "นึกถึงผู้อื่น (คิดถึงความรู้สึกคนอื่น)",
      "well-mannered": "มีมารยาทดี (ได้รับการอบรมมาดี)"
    }
  },
  {
    thai: "กลุ่มวิจารณ์ / ประเมิน",
    answers: ["criticize", "evaluate", "judge", "appraise", "fault", "blame"],
    details: {
      "criticize": "วิจารณ์ (ติชม, ชี้ข้อบกพร่อง)",
      "evaluate": "ประเมินผล (ประเมินค่า, อาจดีหรือร้าย)",
      "judge": "ตัดสิน (ลงความเห็น, มักเชิงลบ), ผู้พิพากษา",
      "appraise": "ประเมินค่า, ตีราคา (มูลค่า, ประสิทธิภาพ)",
      "fault": "หาข้อผิดพลาด, ข้อบกพร่อง",
      "blame": "ตำหนิ, โษ (ว่าเป็นต้นเหตุเรื่องไม่ดี)"
    }
  },
  {
    thai: "กลุ่มสำคัญอย่างยิ่ง / จำเป็น",
    answers: ["crucial", "central", "critical", "essential", "important", "major", "serious"],
    details: {
      "crucial": "สำคัญมาก, จำเป็นอย่างยิ่ง (ชี้ขาด, ถ้าพลาดจะล้มเหลว)",
      "central": "เป็นศูนย์กลาง (เป็นหัวใจสำคัญ, แกนหลัก)",
      "critical": "สำคัญอย่างยิ่ง, วิกฤต, ชี้ขาด",
      "essential": "จำเป็นอย่างยิ่ง (ขาดไม่ได้), ปัจจัยพื้นฐาน",
      "important": "สำคัญ (ทั่วไป)",
      "major": "หลัก, ส่วนใหญ่, วิชาเอก",
      "serious": "จริงจัง, ร้ายแรง (ต้องเอาใจใส่, ไม่ใช่เรื่องเล่น)"
    }
  },
  {
    thai: "กลุ่มความอยากรู้อยากเห็น",
    answers: ["curiosity", "interest", "inquisitiveness", "nosiness", "interference"],
    details: {
      "curiosity": "ความอยากรู้อยากเห็น",
      "interest": "ความสนใจ, ดอกเบี้ย; (v) ทำให้สนใจ",
      "inquisitiveness": "ความช่างซักช่างถาม (ชอบตั้งคำถาม, อยากรู้รายละเอียด)",
      "nosiness": "การสอดรู้สอดเห็น (อยากรู้เรื่องส่วนตัวคนอื่น, เชิงลบ)",
      "interference": "การแทรกแซง, การก้าวก่าย (เชิงลบ)"
    }
  },
  {
    thai: "กลุ่มหลอกลวง",
    answers: ["deceive", "fool", "mislead", "beguile", "cheat", "trick"],
    details: {
      "deceive": "หลอกลวง (ทำให้เข้าใจผิด)",
      "fool": "หลอก (ให้โง่, ภาษาพูด), คนโง่",
      "mislead": "ทำให้เข้าใจผิด (ให้ข้อมูลที่ไขว้เขว)",
      "beguile": "ล่อลวง (ด้วยเสน่ห์, เล่ห์เหลี่ยม)",
      "cheat": "โกง (ข้อสอบ, แข่งขัน), นอกใจ",
      "trick": "หลอก (ด้วยกลอุบาย), กลอุบาย"
    }
  },
  {
    thai: "กลุ่มการขาดแคลน / บกพร่อง",
    answers: ["deficiency", "lack", "absence", "scarcity", "shortage"],
    details: {
      "deficiency": "ความบกพร่อง, การขาดแคลน (สารอาหาร, คุณสมบัติ)",
      "lack": "การขาดแคลน, ขาด (มีไม่พอ, ทั่วไป)",
      "absence": "การขาด, การไม่อยู่ (ไม่มีเลย)",
      "scarcity": "ความขาดแคลน (หาได้ยาก, มีน้อยมาก)",
      "shortage": "การขาดแคลน (มีไม่พอต่อความต้องการ)"
    }
  },
  {
    thai: "กลุ่มโดยเจตนา / ตั้งใจ",
    answers: ["deliberate", "arranged", "intentional", "conscious", "calculated"],
    details: {
      "deliberate": "เจตนา, ตั้งใจ; (v) ใคร่ครวญ",
      "arranged": "ที่ถูกจัดเตรียมไว้, ที่จัดการไว้",
      "intentional": "โดยเจตนา, ตั้งใจ (ทั่วไป)",
      "conscious": "โดยรู้ตัว (รู้ว่ากำลังทำ), มีสติ",
      "calculated": "ที่วางแผนไว้, ที่ไตร่ตรองไว้ (มักเกี่ยวกับความเสี่ยง, ผล)"
    }
  },
  {
    thai: "กลุ่มละเอียดอ่อน / เปราะบาง",
    answers: ["delicate", "fragile", "frail", "intricate", "sensitive"],
    details: {
      "delicate": "ประณีต, ละเอียดอ่อน (บอบบาง, ต้องการความระมัดระวัง)",
      "fragile": "เปราะบาง (แตกหักง่าย)",
      "frail": "อ่อนแอ, บอบบาง (มักใช้กับคน, สุขภาพ)",
      "intricate": "ซับซ้อน, ประณีต (มีรายละเอียดซับซ้อน เช่น ลวดลาย)",
      "sensitive": "อ่อนไหว (รับรู้ง่าย), ละเอียดอ่อน (ประเด็นที่ต้องระวัง)"
    }
  },

  // SET 7: กลุ่มที่ 121-140
  {
    thai: "กลุ่มทำลาย / รื้อถอน",
    answers: ["demolish", "destroy", "devastate", "ruin", "wreck", "annihilate"],
    details: {
      "demolish": "ทำลาย, รื้อถอน (อาคาร, สิ่งก่อสร้าง)",
      "destroy": "ทำลาย (ทำให้เสียหายจนใช้ไม่ได้, ทั่วไป)",
      "devastate": "ทำลายล้าง (อย่างรุนแรง, เป็นวงกว้าง), ทำลาย (จิตใจ)",
      "ruin": "ทำลาย (จนสิ้นซาก, ไม่เหลือคุณค่า), ซากปรักหักพัง",
      "wreck": "ทำลาย (เรือ, รถ), ทำให้พัง, ซาก (เรือ, รถ)",
      "annihilate": "ทำลายล้างจนหมดสิ้น (ไม่เหลือซาก)"
    }
  },
  {
    thai: "กลุ่มสาธิต / แสดง / ประท้วง",
    answers: ["demonstrate", "describe", "display", "exhibit", "march", "protest"],
    details: {
      "demonstrate": "สาธิต (แสดงวิธีทำ), แสดงให้เห็น, ประท้วง",
      "describe": "บรรยาย, อธิบายลักษณะ",
      "display": "จัดแสดง, แสดงให้เห็น (โชว์ให้เห็น)",
      "exhibit": "จัดแสดง (นิทรรศการ, งานศิลปะ), แสดง (อาการ)",
      "march": "เดินขบวน (ประท้วง, สวนสนาม)",
      "protest": "ประท้วง, คัดค้าน"
    }
  },
  {
    thai: "กลุ่มเศร้าหมอง / หดหู่",
    answers: ["depressed", "unhappy", "dispirited", "gloomy", "miserable"],
    details: {
      "depressed": "รู้สึกเศร้าหมอง (หดหู่, สิ้นหวังทางอารมณ์)",
      "unhappy": "ไม่มีความสุข (ทั่วไป)",
      "dispirited": "หดหู่, หมดกำลังใจ (ขาดความกระตือรือร้น)",
      "gloomy": "เศร้า, มืดครึม (อารมณ์หม่นหมอง, บรรยากาศมืดมัว)",
      "miserable": "ทุกข์ยาก, เศร้ามาก (ทุกข์ทรมานอย่างมาก)"
    }
  },
  {
    thai: "กลุ่มสมควรได้รับ / คู่ควร",
    answers: ["deserve", "merit", "earn", "be good enough for", "be worthy of"],
    details: {
      "deserve": "สมควรได้รับ (รางวัล, การลงโทษ, ตามการกระทำ)",
      "merit": "สมควรได้รับ (คำทางการ, เพราะการกระทำ)",
      "earn": "ได้รับ (จากการทำงาน, ความพยายาม)",
      "be good enough for": "ดีพอสำหรับ (คุ้มค่ากับ)",
      "be worthy of": "คู่ควรกับ (มีคุณค่าคู่ควร, มักใช้กับสิ่งดีๆ)"
    }
  },
  {
    thai: "กลุ่มหมดหวัง / สิ้นคิด / ร้ายแรง",
    answers: ["desperate", "hopeless", "serious", "critical", "bleak"],
    details: {
      "desperate": "หมดหวัง, สิ้นคิด (เข้าตาจน, ต้องการอย่างมาก), ร้ายแรง (สถานการณ์)",
      "hopeless": "หมดหวัง (ไม่มีหวังเหลืออยู่)",
      "serious": "ร้ายแรง (สถานการณ์รุนแรง), จริงจัง",
      "critical": "วิกฤต, ชี้ขาด (อยู่ในจุดอันตราย, สำคัญมาก)",
      "bleak": "สิ้นหวัง, เยือกเย็น (สถานการณ์มืดมน, ไม่มีอนาคต)"
    }
  },
  {
    thai: "กลุ่มแย่ลง / เสื่อมลง",
    answers: ["deteriorate", "worsen", "weaken", "decay", "degenerate"],
    details: {
      "deteriorate": "ทำให้แย่หรือเสื่อมลง (คุณภาพ, สุขภาพ, สถานการณ์)",
      "worsen": "แย่ลง (ทั่วไป)",
      "weaken": "ทำให้อ่อนแอลง",
      "decay": "ผุพัง, เน่าเปื่อย (เสื่อมสลายตามธรรมชาติ)",
      "degenerate": "เสื่อมลง (คุณภาพ, ศีลธรรม, ต่ำกว่าเดิม)"
    }
  },
  {
    thai: "กลุ่มตัดสินใจแน่วแน่ / กำหนด",
    answers: ["determine", "decide", "resolve", "establish"],
    details: {
      "determine": "ตั้งใจแน่วแน่, ตัดสินใจ, กำหนด, ระบุ (ค้นหาความจริง)",
      "decide": "ตัดสินใจ (ทั่วไป)",
      "resolve": "ตัดสินใจแน่วแน่ (เด็ดเดี่ยว, ตั้งปณิธาน), แก้ปัญหา",
      "establish": "ก่อตั้ง, สร้าง, แสดงให้เห็น, ระบุ (ข้อเท็จจริงให้แน่ชัด)"
    }
  },
  {
    thai: "กลุ่มอุทิศ / ทุ่มเท",
    answers: ["devote", "dedicate", "commit", "donate", "attempt", "endeavor"],
    details: {
      "devote": "อุทิศ, ทุ่มเท (เวลา, ความพยายามให้กับสิ่งใดสิ่งหนึ่ง)",
      "dedicate": "อุทิศ (เวลา, ชีวิต ให้กับเป้าหมาย/บุคคลเฉพาะเจาะจง)",
      "commit": "อุทิศตัว, ผูกมัด (ให้คำมั่นสัญญาต่องาน, อุดมการณ์), กระทำผิด",
      "donate": "บริจาค (เพื่อการกุศล)",
      "attempt": "พยายาม (ลองทำ)",
      "endeavor": "พยายาม (อย่างมาก, คำทางการ)"
    }
  },
  {
    thai: "กลุ่มวินิจฉัย / ตรวจพบ",
    answers: ["diagnose", "detect", "identify", "pinpoint"],
    details: {
      "diagnose": "ตรวจโรค, วินิจฉัย (หาสาเหตุของโรค/ปัญหา)",
      "detect": "ตรวจจับ, ตรวจพบ (สิ่งที่ซ่อนอยู่)",
      "identify": "ระบุ (ชี้ชัดว่าเป็นอะไร, ใคร)",
      "pinpoint": "ชี้ชัด (ตำแหน่ง, สาเหตุได้อย่างแม่นยำ)"
    }
  },
  {
    thai: "กลุ่มภัยพิบัติ / หายนะ",
    answers: ["disaster", "catastrophe", "calamity", "tragedy", "fiasco"],
    details: {
      "disaster": "ความหายนะ, ภัยพิบัติ (เหตุการณ์สร้างความเสียหายมาก)",
      "catastrophe": "หายนะ (ครั้งใหญ่, รุนแรง, กะทันหัน)",
      "calamity": "ภัยพิบัติ, หายนะ (เหตุการณ์ร้ายแรงนำความทุกข์มาให้)",
      "tragedy": "โศกนาฏกรรม (เหตุการณ์น่าเศร้าสลด, มักมีการเสียชีวิต)",
      "fiasco": "ความล้มเหลวอย่างสิ้นเชิง (น่าอับอาย, ใช้กับแผนงาน/การแสดง)"
    }
  },
  {
    thai: "กลุ่มแยกแยะ / แบ่งแยก",
    answers: ["discriminate", "differentiate", "distinguish", "separate", "be biased", "be prejudiced"],
    details: {
      "discriminate": "แยกแยะ (เห็นความแตกต่าง), แบ่งแยก (ปฏิบัติไม่เท่าเทียม)",
      "differentiate": "แยกแยะความแตกต่าง (ชี้ให้เห็นข้อแตกต่าง)",
      "distinguish": "แยกแยะ (รับรู้ถึงความแตกต่าง), ทำให้เด่น",
      "separate": "แยกออกจากกัน",
      "be biased": "มีอคติ, ลำเอียง (ไม่ยุติธรรม)",
      "be prejudiced": "มีอคติ (ตัดสินล่วงหน้าโดยไม่มีเหตุผล)"
    }
  },
  {
    thai: "กลุ่มแยกแยะ / ทำให้เด่น",
    answers: ["distinguish", "differentiate", "discriminate", "make a distinction", "judge"],
    details: {
      "distinguish": "จำแนก, ทำให้เด่น (รับรู้ความต่าง, ทำให้โดดเด่น)",
      "differentiate": "แยกแยะความแตกต่าง (ชี้ให้เห็นข้อแตกต่าง)",
      "discriminate": "แยกแยะ, แบ่งแยก (เห็นความต่าง, ปฏิบัติไม่เท่าเทียม)",
      "make a distinction": "สร้างความแตกต่าง, ชี้ให้เห็นความแตกต่าง",
      "judge": "ตัดสิน (ประเมินค่า, ลงความเห็น), ผู้พิพากษา"
    }
  },
  {
    thai: "กลุ่มทำให้ไขว้เขว / รบกวน",
    answers: ["distract", "bother", "interrupt", "complicate"],
    details: {
      "distract": "ดึงความสนใจ, ทำให้ไขว้เขว, รบกวนสมาธิ",
      "bother": "รบกวน (ทำให้รำคาญ, ยุ่งยากใจ)",
      "interrupt": "ขัดจังหวะ (พูดแทรก, ทำให้หยุดกลางคัน)",
      "complicate": "ทำให้ซับซ้อน, ยุ่งยากขึ้น"
    }
  },
  {
    thai: "กลุ่มแจกจ่าย / กระจาย",
    answers: ["distribute", "allocate", "circulate", "give out", "hand out", "share out"],
    details: {
      "distribute": "แจกจ่าย, กระจาย (แบ่งปันให้ทั่วถึง)",
      "allocate": "จัดสรร, ปันส่วน (แบ่งส่วนที่มีอยู่เพื่อจุดประสงค์เฉพาะ)",
      "circulate": "หมุนเวียน, แพร่กระจาย (ส่งต่อกันไป)",
      "give out": "แจกจ่าย (สำนวน, เช่น แจกใบปลิว)",
      "hand out": "แจกจ่าย (ด้วยมือ, สำนวน)",
      "share out": "แบ่งปัน (ให้ทุกคนได้ส่วนแบ่ง)"
    }
  },
  {
    thai: "กลุ่มหลากหลาย",
    answers: ["diverse", "different", "dissimilar", "distinct", "varied", "various"],
    details: {
      "diverse": "แตกต่าง, หลากหลาย (มีหลายแบบหลายชนิด)",
      "different": "แตกต่าง (ทั่วไป)",
      "dissimilar": "ไม่เหมือนกัน (คำทางการ)",
      "distinct": "แตกต่างชัดเจน (แยกกันเด็ดขาด)",
      "varied": "หลากหลาย (มีหลายแบบ)",
      "various": "หลากหลาย (มีหลายอย่าง)"
    }
  },
  {
    thai: "กลุ่มครอบงำ / มีอำนาจเหนือ",
    answers: ["dominate", "control", "direct", "govern", "influence"],
    details: {
      "dominate": "ครอบงำ, มีอำนาจเหนือ, เห็นเด่นชัด",
      "control": "ควบคุม (มีอำนาจสั่งการ)",
      "direct": "สั่งการ, ชี้นำ; (adj) โดยตรง",
      "govern": "ปกครอง (บริหารจัดการประเทศ, องค์กร)",
      "influence": "มีอิทธิพล (ชักจูง, โน้มน้าว)"
    }
  },
  {
    thai: "กลุ่มบริจาค / มอบให้",
    answers: ["donate", "contribute", "grant", "supply", "hand over"],
    details: {
      "donate": "บริจาค (เงิน, สิ่งของ, เลือด เพื่อการกุศล)",
      "contribute": "บริจาค, สนับสนุน, มีส่วนร่วม (ให้เงิน, ความคิด)",
      "grant": "มอบให้, ให้ทุน; (n) เงินช่วยเหลือ",
      "supply": "จัดหาให้ (มักปริมาณมาก), อุปทาน",
      "hand over": "ส่งมอบ (อำนาจ, ความรับผิดชอบ)"
    }
  },
  {
    thai: "กลุ่มอย่างมาก / อย่างรวดเร็ว",
    answers: ["dramatically", "greatly", "suddenly", "extremely", "considerably", "impressively"],
    details: {
      "dramatically": "อย่างมาก, อย่างรวดเร็ว, น่าทึ่ง (เปลี่ยนแปลงชัดเจน)",
      "greatly": "อย่างมาก",
      "suddenly": "อย่างกะทันหัน",
      "extremely": "อย่างสุดขีด, อย่างมาก",
      "considerably": "อย่างมาก, พอสมควร",
      "impressively": "อย่างน่าประทับใจ"
    }
  },
  {
    thai: "กลุ่มลดน้อยลง",
    answers: ["dwindle", "decrease", "diminish", "reduce", "lessen", "shorten"],
    details: {
      "dwindle": "ค่อยๆ ลดน้อยลง (จนเหลือน้อย)",
      "decrease": "ลดลง",
      "diminish": "ลดลง (ขนาด, ความสำคัญ, คุณค่า)",
      "reduce": "ลดลง (ปริมาณ, ขนาด, ราคา)",
      "lessen": "ทำให้น้อยลง, บรรเทา (ความรุนแรง, ปริมาณ)",
      "shorten": "ทำให้สั้นลง"
    }
  },
  {
    thai: "กลุ่มประหยัด / มัธยัสถ์",
    answers: ["economical", "saving", "sparing", "frugal", "thrifty", "provident"],
    details: {
      "economical": "ประหยัด, มัธยัสถ์ (คุ้มค่า, ไม่สิ้นเปลือง)",
      "saving": "ประหยัด, การประหยัด",
      "sparing": "ประหยัด, มัธยัสถ์ (ใช้น้อย, ระมัดระวัง)",
      "frugal": "ประหยัด, มัธยัสถ์ (ไม่ฟุ่มเฟือย, ใช้เท่าที่จำเป็น)",
      "thrifty": "ประหยัด (ใช้เงินอย่างฉลาด, ระมัดระวัง)",
      "provident": "รอบคอบ (มองการณ์ไกล, ประหยัดเพื่ออนาคต)"
    }
  },

  // SET 8: กลุ่มที่ 141-160
  {
    thai: "กลุ่มได้ผล / มีประสิทธิผล",
    answers: ["effective", "capable", "competent", "efficacious", "powerful"],
    details: {
      "effective": "ได้ผล, มีประสิทธิผล (ทำให้เกิดผลตามที่ต้องการ), มีผลบังคับใช้",
      "capable": "สามารถ (มีความสามารถที่จะทำ)",
      "competent": "มีความสามารถ (มีทักษะ, ความรู้เพียงพอ)",
      "efficacious": "ได้ผล (ตามที่ตั้งใจ, คำทางการ, มักใช้กับยา)",
      "powerful": "ทรงพลัง, มีอิทธิพลมาก"
    }
  },
  {
    thai: "กลุ่มมีประสิทธิภาพ",
    answers: ["efficient", "well-organized", "businesslike", "productive", "economic"],
    details: {
      "efficient": "มีประสิทธิภาพ (ทำงานได้ดีโดยไม่เสียเวลา/ทรัพยากร)",
      "well-organized": "ที่มีการจัดการดี, เป็นระเบียบ",
      "businesslike": "ที่ดูเป็นงานเป็นการ (มีความเป็นมืออาชีพ)",
      "productive": "มีประสิทธิผล (สร้างผลงาน/ผลผลิตได้มาก)",
      "economic": "เกี่ยวกับเศรษฐกิจ, คุ้มค่า, ประหยัด (ไม่สิ้นเปลือง)"
    }
  },
  {
    thai: "กลุ่มบรรยายละเอียด / ประณีต",
    answers: ["elaborate", "expand", "give more details", "detailed", "thorough"],
    details: {
      "elaborate": "บรรยายละเอียด, อธิบายเพิ่ม; (adj) ละเอียด, ประณีต, ซับซ้อน",
      "expand": "ขยายความ, ขยายขนาด",
      "give more details": "ให้รายละเอียดเพิ่ม",
      "detailed": "ละเอียด (มีรายละเอียดมาก)",
      "thorough": "ถี่ถ้วน, รอบคอบ (ทำอย่างละเอียดทุกแง่มุม)"
    }
  },
  {
    thai: "กลุ่มการเลือกตั้ง",
    answers: ["election", "voting", "ballot", "poll", "selection", "referendum"],
    details: {
      "election": "การเลือกตั้ง (การลงคะแนนเลือกคน)",
      "voting": "การลงคะแนน (การกระทำ)",
      "ballot": "การลงคะแนน (ลับ), บัตรเลือกตั้ง",
      "poll": "การสำรวจความคิดเห็น, การเลือกตั้ง, สถานที่เลือกตั้ง",
      "selection": "การคัดเลือก, สิ่งที่ถูกเลือก",
      "referendum": "การลงประชามติ (เลือกตัดสินใจนโยบาย/กฎหมาย)"
    }
  },
  {
    thai: "กลุ่มกำจัด",
    answers: ["eliminate", "abolish", "annihilate", "eradicate", "exterminate", "get rid of"],
    details: {
      "eliminate": "กำจัด, ขจัด (เอาออกไปให้หมด)",
      "abolish": "ล้มล้าง (กฎหมาย, ระบบ)",
      "annihilate": "ทำลายล้างจนหมดสิ้น (ไม่เหลือซาก)",
      "eradicate": "ถอนรากถอนโคน (กำจัดให้หมดสิ้น)",
      "exterminate": "กำจัด (สัตว์, แมลง, ฆ่าล้างเผ่าพันธุ์)",
      "get rid of": "กำจัด (เอาสิ่งที่ไม่ต้องการออกไป)"
    }
  },
  {
    thai: "กลุ่มทำให้อับอาย / เขิน",
    answers: ["embarrass", "abash", "disgrace", "humiliate", "mortify", "shame", "upset"],
    details: {
      "embarrass": "ทำให้อึดอัดใจ, ทำให้เขินอาย, ทำให้ขายหน้า",
      "abash": "ทำให้อับอาย, ทำให้ประหม่า (เสียความมั่นใจ)",
      "disgrace": "ทำให้เสื่อมเสีย, ความอับอายขายหน้า",
      "humiliate": "ทำให้อับอาย, หยาม (ดูถูกศักดิ์ศรีต่อหน้าผู้อื่น)",
      "mortify": "ทำให้อับอายอย่างมาก (เหมือนอยากแทรกแผ่นดินหนี)",
      "shame": "ทำให้ละอาย, ความละอายใจ (ต่อสิ่งที่ทำผิด)",
      "upset": "ทำให้ไม่สบายใจ, โกรธ, เศร้า; (adj) ไม่สบายใจ"
    }
  },
  {
    thai: "กลุ่มปรากฏ / เกิดขึ้น",
    answers: ["emerge", "appear", "arise", "come out", "come to notice", "emanate"],
    details: {
      "emerge": "ปรากฏ, โผล่ออกมา (จากที่ซ่อน, ของเหลว), เกิดขึ้นใหม่",
      "appear": "ปรากฏ, ดูเหมือนว่า",
      "arise": "เกิดขึ้น (ปัญหา, โอกาส)",
      "come out": "โผล่ออกมา, ออกมา, เปิดเผย",
      "come to notice": "เป็นที่สังเกต, เริ่มเป็นที่รู้จัก",
      "emanate": "ปรากฏออกมาจาก, แผ่ออกมา (กลิ่น, แสง, ความร้อน)"
    }
  },
  {
    thai: "กลุ่มอพยพออก",
    answers: ["emigrate", "depart", "relocate", "resettle"],
    details: {
      "emigrate": "อพยพออก (จากประเทศตนเองไปอยู่ที่อื่นถาวร)",
      "depart": "ออกจาก, ออกเดินทาง",
      "relocate": "ย้ายถิ่นฐาน, ย้ายที่ตั้ง (ที่อยู่, สำนักงาน)",
      "resettle": "ตั้งถิ่นฐานใหม่ (ไปเริ่มชีวิตใหม่ที่อื่น)"
    }
  },
  {
    thai: "กลุ่มเน้นย้ำ",
    answers: ["emphasize", "highlight", "accentuate", "stress", "focus on", "insist on"],
    details: {
      "emphasize": "เน้นย้ำ (ให้ความสำคัญเป็นพิเศษ)",
      "highlight": "เน้นให้เด่น, จุดสำคัญ",
      "accentuate": "เน้น, ทำให้เด่น (ทำให้ส่วนใดส่วนหนึ่งชัดขึ้น)",
      "stress": "เน้น, ความเครียด",
      "focus on": "จดจ่อกับ, เน้นไปที่",
      "insist on": "ยืนกราน, ยืนยันหนักแน่น"
    }
  },
  {
    thai: "กลุ่มใกล้สูญพันธุ์ / ถูกคุกคาม",
    answers: ["endangered", "extinct", "jeopardized", "threatened"],
    details: {
      "endangered": "ถูกคุกคาม, ใกล้สูญพันธุ์",
      "extinct": "สูญพันธุ์ (หมดไปแล้ว)",
      "jeopardized": "ตกอยู่ในอันตราย, เสี่ยง",
      "threatened": "ถูกคุกคาม"
    }
  },
  {
    thai: "กลุ่มอดทน / ทนทาน",
    answers: ["endure", "tolerate", "undergo", "can stand", "go through", "put up with"],
    details: {
      "endure": "ทนทาน, อดทน (ต่อความเจ็บปวด, ความยากลำบากนานๆ)",
      "tolerate": "อดทน (ต่อสิ่งที่ไม่ชอบโดยไม่ต่อต้าน), ยอมรับ (ความแตกต่าง)",
      "undergo": "ประสบกับ (สิ่งที่ยากลำบาก, การเปลี่ยนแปลง, การผ่าตัด)",
      "can stand": "ทนได้ (ภาษาพูด)",
      "go through": "ผ่านพ้น (ประสบการณ์ยากลำบาก), ตรวจสอบละเอียด",
      "put up with": "อดทนกับ (สิ่งที่น่ารำคาญโดยไม่บ่น, สำนวน)"
    }
  },
  {
    thai: "กลุ่มใหญ่โต / มหึมา",
    answers: ["enormous", "huge", "massive", "gigantic", "colossal", "immense", "tremendous"],
    details: {
      "enormous": "มหึมา, มากมาย (ใหญ่โตหรือปริมาณมาก)",
      "huge": "ใหญ่โต (ทั่วไป)",
      "massive": "ใหญ่และหนัก, มหึมา",
      "gigantic": "ใหญ่โตมโหฬาร (เหมือนยักษ์)",
      "colossal": "ใหญ่โตมโหฬาร, มหึมา",
      "immense": "กว้างใหญ่, มหาศาล (วัดได้ยาก, ไร้ขอบเขต)",
      "tremendous": "มหาศาล (ใหญ่มาก, ยอดเยี่ยมมาก)"
    }
  },
  {
    thai: "กลุ่มกระตือรือร้น",
    answers: ["enthusiastic", "active", "eager", "energetic", "keen", "lively", "zealous"],
    details: {
      "enthusiastic": "กระตือรือร้น (มีความสนใจและพลังงาน)",
      "active": "กระตือรือร้น, กระฉับกระเฉง (เคลื่อนไหว, ไม่หยุดนิ่ง)",
      "eager": "กระตือรือร้น (อยากทำสิ่งนั้นมากๆ)",
      "energetic": "มีพลัง (มีพลังงานสูง)",
      "keen": "สนใจ, กระตือรือร้น (สนใจอย่างแรงกล้า), คม",
      "lively": "ร่าเริง, มีชีวิตชีวา",
      "zealous": "กระตือรือร้น (อย่างแรงกล้า, มักเกี่ยวกับอุดมการณ์)"
    }
  },
  {
    thai: "กลุ่มอิจฉา / หึงหวง",
    answers: ["envy", "jealousy", "resentment", "greed", "crave"],
    details: {
      "envy": "ความอิจฉา, อิจฉา (อยากได้สิ่งที่คนอื่นมี)",
      "jealousy": "ความอิจฉา, ความหึงหวง (กลัวเสียคนรักไป)",
      "resentment": "ความไม่พอใจ, ขุ่นเคือง (ที่ถูกปฏิบัติไม่ยุติธรรม)",
      "greed": "ความโลภ (อยากได้อยากมีเกินควร)",
      "crave": "ปรารถนาอย่างแรงกล้า (ความต้องการทางกาย/ใจรุนแรง)"
    }
  },
  {
    thai: "กลุ่มเท่ากัน / เทียบเท่า",
    answers: ["equivalent", "alike", "equal", "comparable", "corresponding", "parallel"],
    details: {
      "equivalent": "เท่ากัน, สิ่งที่เทียบเท่า (มีค่า/ความหมายเหมือนกัน)",
      "alike": "เหมือนกัน (คล้ายคลึงกัน)",
      "equal": "เท่ากัน (ปริมาณ, คุณค่า, สิทธิ์)",
      "comparable": "เทียบเคียงได้ (คล้ายกันจนเปรียบเทียบได้)",
      "corresponding": "ที่สอดคล้องกัน (ตำแหน่ง/หน้าที่เหมือนกันในคนละชุด)",
      "parallel": "ที่ขนานกัน, ที่คล้ายกัน"
    }
  },
  {
    thai: "กลุ่มจำเป็นอย่างยิ่ง / สำคัญ",
    answers: ["essential", "important", "necessary", "crucial", "vital", "significant", "indispensable"],
    details: {
      "essential": "จำเป็นอย่างยิ่ง (ขาดไม่ได้), ปัจจัยพื้นฐาน",
      "important": "สำคัญ (ทั่วไป)",
      "necessary": "จำเป็น (ต้องมี, ต้องทำ)",
      "crucial": "สำคัญมาก (ชี้ขาด)",
      "vital": "สำคัญอย่างยิ่ง (ต่อชีวิต, ความสำเร็จ)",
      "significant": "สำคัญ, มีนัยสำคัญ (ส่งผลกระทบ, มีจำนวนมาก)",
      "indispensable": "ขาดไม่ได้ (จำเป็นอย่างที่สุด)"
    }
  },
  {
    thai: "กลุ่มก่อตั้ง / สร้าง / ระบุ",
    answers: ["establish", "found", "organize", "initiate", "construct", "constitute"],
    details: {
      "establish": "ก่อตั้ง (บริษัท, องค์กร), สร้าง (ความสัมพันธ์), แสดงให้เห็น, ระบุ (ข้อเท็จจริง)",
      "found": "ก่อตั้ง (บริษัท, องค์กร)",
      "organize": "จัดตั้ง, จัดการให้เป็นระบบ",
      "initiate": "ริเริ่ม (เป็นผู้เริ่มต้น)",
      "construct": "ก่อสร้าง (อาคาร, สิ่งปลูกสร้าง)",
      "constitute": "ประกอบขึ้นเป็น (หลายส่วนรวมเป็นหนึ่ง), ก่อตั้ง"
    }
  },
  {
    thai: "กลุ่มประมาณการ / ประเมินค่า",
    answers: ["estimate", "approximation", "assessment", "appraise", "calculate", "evaluate"],
    details: {
      "estimate": "ค่าประเมิน, ประมาณการ, คาดคะเน (ค่า, จำนวนโดยประมาณ)",
      "approximation": "ค่าประมาณ (ค่าใกล้เคียง)",
      "assessment": "การประเมิน (สถานการณ์, คุณค่า, ความเสียหาย)",
      "appraise": "ประเมินค่า, ตีราคา (มูลค่า)",
      "calculate": "คำนวณ (ใช้ตัวเลขหาคำตอบ)",
      "evaluate": "ประเมินผล, หาค่า (ตัดสินคุณค่า, ประสิทธิภาพ)"
    }
  },
  {
    thai: "กลุ่มประเมิน / ตัดสิน",
    answers: ["assess", "critique", "estimate", "judge", "value"],
    details: {
      "assess": "ประเมิน (สถานการณ์, คุณค่า, ความเสียหาย เพื่อตัดสินใจ)",
      "critique": "วิจารณ์ (วิเคราะห์และประเมินงานศิลปะ, วรรณกรรม)",
      "estimate": "คาดคะเน, ประมาณการ (ค่า, จำนวนโดยประมาณ)",
      "judge": "ตัดสิน (ลงความเห็น), ผู้พิพากษา",
      "value": "ประเมินค่า, ให้ค่า; (n) มูลค่า, คุณค่า"
    }
  },
  {
    thai: "กลุ่มในท้ายที่สุด",
    answers: ["eventually", "finally", "ultimately", "conclusively", "in the end", "at last"],
    details: {
      "eventually": "ในท้ายที่สุด (หลังจากเวลาผ่านไป, ผลสุดท้าย)",
      "finally": "ในที่สุด (หลังรอคอยนาน, ลำดับสุดท้าย)",
      "ultimately": "ในที่สุด, ท้ายที่สุด (ผลลัพธ์สุดท้าย, ประเด็นสำคัญสุด)",
      "conclusively": "โดยสรุป, อย่างเด็ดขาด (เป็นการสิ้นสุด, ไม่มีข้อโต้แย้ง)",
      "in the end": "ในตอนท้าย, สุดท้ายแล้ว",
      "at last": "ในที่สุด (หลังรอคอย)"
    }
  },

  // SET 9: กลุ่มที่ 161-180
  {
    thai: "กลุ่มวิวัฒนาการ / พัฒนา",
    answers: ["evolve", "develop", "improve", "ameliorate", "progress", "mature"],
    details: {
      "evolve": "พัฒนา, วิวัฒนาการ (เปลี่ยนแปลงอย่างช้าๆ สู่รูปแบบที่ดีขึ้น/ซับซ้อนขึ้น)",
      "develop": "พัฒนา (เติบโต, ทำให้ก้าวหน้า, สร้างขึ้น)",
      "improve": "ปรับปรุง (ทำให้ดีขึ้นกว่าเดิม)",
      "ameliorate": "ทำให้ดีขึ้น (ปรับปรุงสถานการณ์ที่แย่, คำทางการ)",
      "progress": "ก้าวหน้า, ความก้าวหน้า (เคลื่อนไปข้างหน้า, มีพัฒนาการ)",
      "mature": "เติบโตเต็มที่, มีวุฒิภาวะ; (adj) ที่โตเต็มที่, สุก"
    }
  },
  {
    thai: "กลุ่มพูดเกินจริง / โอ้โลม",
    answers: ["exaggerate", "overstate", "amplify", "embroider", "overemphasize"],
    details: {
      "exaggerate": "พูดหรือทำเกินจริง, โอ้โลม",
      "overstate": "กล่าวเกินจริง (พูดให้ดูสำคัญ/ใหญ่โตเกินจริง)",
      "amplify": "ขยาย (เสียง), ขยายความ (เรื่องราวให้มากขึ้น)",
      "embroider": "ตกแต่ง (เรื่องราว, เติมรายละเอียดที่ไม่จริง), ปักผ้า",
      "overemphasize": "เน้นย้ำมากเกินไป (ให้ความสำคัญเกินจำเป็น)"
    }
  },
  {
    thai: "กลุ่มมากเกินไป / ฟุ่มเฟือย",
    answers: ["excessive", "extreme", "immoderate", "wasteful", "disproportionate"],
    details: {
      "excessive": "มากเกินไป (เกินความจำเป็น, เกินพอดี)",
      "extreme": "สุดขีด (มากที่สุด, รุนแรงที่สุด)",
      "immoderate": "มากเกินพอดี (ไม่รู้จักพอ, ไม่ประมาณตน)",
      "wasteful": "ฟุ่มเฟือย, สิ้นเปลือง (ใช้ทรัพยากรทิ้งขว้าง)",
      "disproportionate": "ไม่ได้สัดส่วน (มาก/น้อยเกินไปเมื่อเทียบกับสิ่งอื่น)"
    }
  },
  {
    thai: "กลุ่มกีดกัน / ไม่รวม",
    answers: ["exclude", "ban", "banish", "blacklist", "eject", "expel"],
    details: {
      "exclude": "กีดกัน, เอาออก, ไม่รวม (ไม่ให้เข้าร่วม, ไม่นับรวม)",
      "ban": "ห้าม (อย่างเป็นทางการ)",
      "banish": "เนรเทศ, ขจัด (ไล่ให้พ้น, กำจัดความคิด)",
      "blacklist": "ขึ้นบัญชีดำ (เพื่อกีดกัน)",
      "eject": "ไล่ออก, ดีดออก (อย่างรวดเร็ว, มักใช้กำลัง)",
      "expel": "ขับไล่ (ออกจากกลุ่ม, องค์กร, โรงเรียน)"
    }
  },
  {
    thai: "กลุ่มนิทรรศการ / การแสดง",
    answers: ["exhibition", "demonstration", "display", "exposition", "presentation"],
    details: {
      "exhibition": "นิทรรศการ, การแสดง (งานแสดงผลงาน, สินค้า)",
      "demonstration": "การสาธิต, การแสดงให้เห็น, การประท้วง",
      "display": "การจัดแสดง, แสดงให้เห็น",
      "exposition": "งานแสดง (ขนาดใหญ่ เช่น World Expo), การอธิบายรายละเอียด",
      "presentation": "การนำเสนอ (ข้อมูล, ผลงาน)"
    }
  },
  {
    thai: "กลุ่มมีอยู่จริง / ดำรงอยู่",
    answers: ["exist", "continue", "endure", "occur", "survive", "remain alive"],
    details: {
      "exist": "มีอยู่จริง, มีชีวิตอยู่, ดำรงอยู่",
      "continue": "ดำเนินต่อไป, ทำต่อไป",
      "endure": "ทนทาน, คงอยู่ (รอดผ่านความยากลำบาก)",
      "occur": "เกิดขึ้น",
      "survive": "อยู่รอด (จากอันตราย, ความยากลำบาก)",
      "remain alive": "ยังมีชีวิตอยู่"
    }
  },
  {
    thai: "กลุ่มผู้เชี่ยวชาญ",
    answers: ["expert", "professional", "specialist", "master", "veteran", "connoisseur"],
    details: {
      "expert": "ผู้เชี่ยวชาญ, ที่เชี่ยวชาญ",
      "professional": "มืออาชีพ, ที่เกี่ยวกับอาชีพ",
      "specialist": "ผู้เชี่ยวชาญ (เฉพาะทาง)",
      "master": "ปรมาจารย์, ผู้เชี่ยวชาญ; (v) เชี่ยวชาญ",
      "veteran": "ผู้มีประสบการณ์ (ผ่านงาน/สงครามมานาน)",
      "connoisseur": "ผู้เชี่ยวชาญ (ด้านการตัดสินคุณภาพ เช่น ศิลปะ, ไวน์)"
    }
  },
  {
    thai: "กลุ่มแสวงหาผลประโยชน์ / ใช้ประโยชน์",
    answers: ["exploit", "utilize", "employ", "manipulate", "capitalize on", "take advantage of"],
    details: {
      "exploit": "แสวงหาผลประโยชน์ (ใช้ประโยชน์จากทรัพยากร/คน, มักเชิงลบ/เอาเปรียบ), ใช้ประโยชน์ (ทรัพยากรธรรมชาติ)",
      "utilize": "ใช้ประโยชน์ (จากสิ่งที่มีให้คุ้มค่า)",
      "employ": "ใช้ (ทักษะ, วิธีการ), จ้างงาน",
      "manipulate": "ควบคุม, บงการ (ชักจูงเพื่อผลประโยชน์ตัวเอง, เชิงลบ)",
      "capitalize on": "ใช้ประโยชน์ (จากสถานการณ์/โอกาสเพื่อสร้างกำไร)",
      "take advantage of": "เอาเปรียบ, ใช้ประโยชน์ (ได้ทั้งดีและร้าย)"
    }
  },
  {
    thai: "กลุ่มฟุ่มเฟือย / สุรุ่ยสุร่าย",
    answers: ["extravagant", "excessive", "lavish", "prodigal", "wasteful"],
    details: {
      "extravagant": "ฟุ่มเฟือย, สุรุ่ยสุร่าย (ใช้จ่ายเกินความจำเป็น)",
      "excessive": "มากเกินไป",
      "lavish": "ฟุ่มเฟือย (หรูหรา, อลังการ), สุรุ่ยสุร่าย",
      "prodigal": "ฟุ่มเฟือย (สุรุ่ยสุร่าย, ใช้เงินทิ้งขว้าง)",
      "wasteful": "สิ้นเปลือง (ใช้ทรัพยากรทิ้งขว้าง)"
    }
  },
  {
    thai: "กลุ่มอำนวยความสะดวก / ส่งเสริม",
    answers: ["facilitate", "ease", "foster", "promote", "support", "spoon-feed"],
    details: {
      "facilitate": "สนับสนุน, ช่วยเหลือ, อำนวยความสะดวก (ทำให้ง่ายขึ้น)",
      "ease": "ทำให้ง่ายขึ้น, บรรเทา; (n) ความสะดวกสบาย",
      "foster": "ส่งเสริม, อุปถัมภ์ (เลี้ยงดู, ส่งเสริมให้เติบโต)",
      "promote": "ส่งเสริม (ให้ดีขึ้น), เลื่อนตำแหน่ง, โฆษณา",
      "support": "สนับสนุน (ให้กำลังใจ, ค้ำจุน)",
      "spoon-feed": "ป้อน (ช่วยเหลือมากเกินไปจนไม่ต้องพยายามเอง, เชิงลบ)"
    }
  },
  {
    thai: "กลุ่มคุ้นเคย / เป็นนิสัย",
    answers: ["familiar", "accustomed", "conventional", "habitual", "common"],
    details: {
      "familiar": "คุ้นเคย, สนิทสนม (รู้จักดี)",
      "accustomed": "คุ้นชิน (เคยชินแล้ว, ผ่านการปรับตัว)",
      "conventional": "ตามธรรมเนียม, ทั่วไป (ตามแบบแผนที่ทำกันมา)",
      "habitual": "เป็นนิสัย, ตามปกติ (ทำเป็นประจำ)",
      "common": "ทั่วไป, พบเห็นได้บ่อย, สาธารณะ"
    }
  },
  {
    thai: "กลุ่มถึงตาย / ร้ายแรง",
    answers: ["fatal", "deadly", "lethal", "mortal"],
    details: {
      "fatal": "ถึงตาย, ร้ายแรงถึงชีวิต, เป็นอันตรายอย่างยิ่ง",
      "deadly": "ถึงตาย, ร้ายแรงมาก (เช่น ยาพิษ)",
      "lethal": "ถึงตาย (มีอานุภาพ/พิษร้ายแรง, คำทางการ)",
      "mortal": "ถึงตาย, ที่ต้องตาย, มนุษย์"
    }
  },
  {
    thai: "กลุ่มอุดมสมบูรณ์ / สร้างสรรค์",
    answers: ["fertile", "abundant", "fruitful", "luxuriant", "productive", "prolific"],
    details: {
      "fertile": "อุดมสมบูรณ์ (ดิน), ออกลูกได้, (ความคิด) สร้างสรรค์",
      "abundant": "มากมาย, อุดมสมบูรณ์",
      "fruitful": "เกิดผลดี, ออกผลดก (ให้ผลผลิตมาก, เกิดผล)",
      "luxuriant": "อุดมสมบูรณ์ (เขียวชอุ่ม, เจริญงอกงาม)",
      "productive": "ให้ผลผลิตมาก, มีประสิทธิผล",
      "prolific": "ออกลูกดก, สร้างผลงานมาก (ผลิตจำนวนมาก)"
    }
  },
  {
    thai: "กลุ่มยืดหยุ่น / ปรับตัวได้",
    answers: ["flexible", "adaptable", "alterable", "variable", "easygoing", "bendable"],
    details: {
      "flexible": "ยืดหยุ่น (ปรับเปลี่ยนได้, ไม่ตายตัว), งอได้",
      "adaptable": "ที่ปรับตัวได้ (เข้ากับสถานการณ์ใหม่)",
      "alterable": "ที่เปลี่ยนแปลงได้ (แก้ไขได้)",
      "variable": "ที่เปลี่ยนแปลงได้, ไม่คงที่; (n) ตัวแปร",
      "easygoing": "ง่ายๆ สบายๆ (ไม่เข้มงวด, ผ่อนปรน)",
      "bendable": "งอได้"
    }
  },
  {
    thai: "กลุ่มเปลี่ยนแปลงขึ้นๆลงๆ / ผันผวน",
    answers: ["fluctuate", "alternate", "vary", "shift", "swing"],
    details: {
      "fluctuate": "เปลี่ยนแปลงขึ้นๆลงๆ (ไม่คงที่, ผันผวน)",
      "alternate": "สลับกัน; (adj) ที่สลับกัน",
      "vary": "ผันแปร, แตกต่าง (มีความหลากหลาย, ไม่คงที่)",
      "shift": "เปลี่ยนแปลง (ตำแหน่ง, ทิศทาง), กะ (ทำงาน)",
      "swing": "แกว่ง, เหวี่ยง (ไปมาระหว่างสองขั้ว เช่น อารมณ์)"
    }
  },
  {
    thai: "กลุ่มโชคดี / เป็นมงคล",
    answers: ["fortunate", "lucky", "blessed", "auspicious", "favorable", "prosperous"],
    details: {
      "fortunate": "โชคดี (มีโชค, ได้รับสิ่งดีๆ)",
      "lucky": "โชคดี (ทั่วไป)",
      "blessed": "มีโชค (เหมือนได้รับพร), ศักดิ์สิทธิ์",
      "auspicious": "เป็นมงคล (ฤกษ์งามยามดี, สัญญาณที่ดี)",
      "favorable": "ที่เอื้ออำนวย (สถานการณ์, เงื่อนไขเอื้อให้สำเร็จ), เป็นที่ชื่นชอบ",
      "prosperous": "มั่งคั่ง, รุ่งเรือง (ประสบความสำเร็จทางการเงิน)"
    }
  },
  {
    thai: "กลุ่มทำให้หงุดหงิด / ขัดขวาง",
    answers: ["frustrate", "baffle", "discourage", "hinder", "impede", "inhibit"],
    details: {
      "frustrate": "ทำให้หงุดหงิด, ทำให้ท้อแท้ (ทำให้ผิดหวัง, ขัดขวาง)",
      "baffle": "ทำให้งุนงง (จนไม่เข้าใจเลย)",
      "discourage": "ทำให้ท้อแท้, ทำให้หมดกำลังใจ",
      "hinder": "ขัดขวาง, เป็นอุปสรรค (ทำให้ล่าช้า)",
      "impede": "กีดขวาง (ขัดขวางความก้าวหน้า, การเคลื่อนที่)",
      "inhibit": "ยับยั้ง (ขัดขวาง, หยุดยั้งความรู้สึก, การกระทำ)"
    }
  },
  {
    thai: "กลุ่มก่อให้เกิด / ผลิต",
    answers: ["generate", "cause", "create", "produce", "bring about", "give rise to"],
    details: {
      "generate": "ผลิต, ก่อให้เกิด (สร้างพลังงาน, ความคิด, รายได้)",
      "cause": "ก่อให้เกิด, สาเหตุ (ทั่วไป)",
      "create": "สร้างสรรค์ (ประดิษฐ์สิ่งใหม่)",
      "produce": "ผลิต (สินค้า, ผลลัพธ์)",
      "bring about": "นำมาซึ่ง (ก่อให้เกิดการเปลี่ยนแปลง)",
      "give rise to": "ก่อให้เกิด (สำนวนทางการ, คล้าย cause)"
    }
  },
  {
    thai: "กลุ่มแท้จริง / จริงใจ",
    answers: ["genuine", "actual", "authentic", "legitimate", "original", "candid", "frank", "sincere"],
    details: {
      "genuine": "แท้จริง (ไม่ปลอม), ซื่อสัตย์, จริงใจ (มาจากใจจริง)",
      "actual": "ที่เกิดขึ้นจริง (ไม่ใช่แค่คิด)",
      "authentic": "ของแท้ (ไม่ปลอม, เชื่อถือได้)",
      "legitimate": "ถูกต้องตามกฎหมาย, มีเหตุผลสมควร",
      "original": "ดั้งเดิม, ต้นฉบับ",
      "candid": "ตรงไปตรงมา (ซื่อสัตย์, ไม่เสแสร้งในการแสดงออก)",
      "frank": "ตรงไปตรงมา (พูดตรงๆ ไม่ปิดบัง)",
      "sincere": "จริงใจ (มาจากใจจริง, ไม่เสแสร้ง)"
    }
  },

  // SET 10: กลุ่มที่ 181-200
  {
    thai: "กลุ่มทีละเล็กละน้อย / ค่อยๆ",
    answers: ["gradually", "slowly", "regularly", "steadily", "little by little"],
    details: {
      "gradually": "ทีละเล็กละน้อย, ค่อยๆ (เปลี่ยนแปลงอย่างช้าๆ)",
      "slowly": "อย่างช้าๆ",
      "regularly": "อย่างสม่ำเสมอ (ตามกำหนดเวลา)",
      "steadily": "อย่างต่อเนื่อง, มั่นคง (ไม่หยุด, ค่อยเป็นค่อยไป)",
      "little by little": "ทีละเล็กทีละน้อย"
    }
  },
  {
    thai: "กลุ่มรู้สึกขอบคุณ / กตัญญู",
    answers: ["grateful", "thankful", "appreciative", "gratified", "indebted"],
    details: {
      "grateful": "กตัญญู, รู้สึกขอบคุณ (ซาบซึ้งในบุญคุณ)",
      "thankful": "รู้สึกขอบคุณ (ทั่วไป)",
      "appreciative": "ซาบซึ้ง, เห็นคุณค่า",
      "gratified": "พึงพอใจ, ยินดี (ปลื้มกับสิ่งที่ได้รับ)",
      "indebted": "รู้สึกเป็นหนี้บุญคุณ (ต้องตอบแทน)"
    }
  },
  {
    thai: "กลุ่มมีความผิด / น่าตำหนิ",
    answers: ["guilty", "culpable", "blamable", "liable", "responsible"],
    details: {
      "guilty": "มีความผิด (ตามกฎหมาย), รู้สึกผิด (ละอายใจ)",
      "culpable": "น่าตำหนิ, มีความผิด (สมควรถูกตำหนิว่าเป็นต้นเหตุ, คำทางการ)",
      "blamable": "น่าตำหนิ (คล้าย culpable)",
      "liable": "รับผิดชอบ (ตามกฎหมาย, ชดใช้ค่าเสียหาย), มีแนวโน้มที่จะ",
      "responsible": "รับผิดชอบ (เป็นหน้าที่, เป็นต้นเหตุ)"
    }
  },
  {
    thai: "กลุ่มเป็นนิสัย / เป็นประจำ",
    answers: ["habitual", "accustomed", "common", "conventional", "customary"],
    details: {
      "habitual": "เป็นนิสัย, โดยปกติ (ทำเป็นประจำจนติด)",
      "accustomed": "คุ้นชิน (เคยชินแล้ว)",
      "common": "ทั่วไป, ปกติ, สาธารณะ",
      "conventional": "ตามธรรมเนียม, ทั่วไป (ตามแบบแผนสังคม)",
      "customary": "เป็นธรรมเนียม, เป็นกิจวัตร (ทำกันมานาน)"
    }
  },
  {
    thai: "กลุ่มเป็นอันตราย / เสี่ยง",
    answers: ["hazardous", "dangerous", "harmful", "perilous", "risky", "tricky"],
    details: {
      "hazardous": "อันตราย (มีความเสี่ยงที่จะเกิดอันตราย)",
      "dangerous": "อันตราย (ทั่วไป)",
      "harmful": "เป็นอันตราย (ต่อสุขภาพ, ทำให้เสียหาย)",
      "perilous": "อันตราย (เสี่ยงตาย, คำทางการ)",
      "risky": "เสี่ยง (มีความเสี่ยงที่จะล้มเหลว/เกิดอันตราย)",
      "tricky": "ยุ่งยาก, (ในที่นี้) เสี่ยง (ต้องระวังสูง, อาจมีอันตรายแฝง)"
    }
  },
  {
    thai: "กลุ่มลังเล / สองจิตสองใจ",
    answers: ["hesitate", "be in two minds", "be indecisive"],
    details: {
      "hesitate": "ลังเล, รีรอ (ไม่แน่ใจว่าจะทำดีหรือไม่)",
      "be in two minds": "สองจิตสองใจ (เลือกไม่ถูกระหว่างสองทาง)",
      "be indecisive": "ตัดสินใจไม่ได้ (มีนิสัยลังเล)"
    }
  },
  {
    thai: "กลุ่มการต้อนรับ / อัธยาศัย",
    answers: ["hospitality", "accommodation", "catering", "cordiality", "courtesy"],
    details: {
      "hospitality": "อัธยาศัยไมตรี, การต้อนรับขับสู้ (ความเป็นมิตรในการต้อนรับแขก)",
      "accommodation": "ที่พัก, (ในบริบทนี้) การจัดหาที่พักและอาหาร",
      "catering": "การจัดเลี้ยง (บริการอาหารและเครื่องดื่ม)",
      "cordiality": "ความจริงใจ, ความอบอุ่น (ความเป็นมิตรในการต้อนรับ)",
      "courtesy": "มารยาท, ความสุภาพ"
    }
  },
  {
    thai: "กลุ่มเป็นศัตรู / ก้าวร้าว",
    answers: ["hostile", "adverse", "bellicose", "belligerent", "confrontational", "opposed"],
    details: {
      "hostile": "เป็นศัตรู, เกลียดชัง (แสดงท่าทีไม่เป็นมิตรอย่างชัดเจน)",
      "adverse": "ที่เป็นผลเสีย, ที่ต่อต้าน (ไม่เอื้ออำนวย)",
      "bellicose": "ก้าวร้าว, พร้อมรบ (คำทางการ)",
      "belligerent": "ก้าวร้าว, เป็นปฏิปักษ์ (ท่าทีเป็นศัตรู)",
      "confrontational": "ที่ชอบเผชิญหน้า (ชอบท้าทาย, โต้เถียง)",
      "opposed": "ที่ต่อต้าน, ที่คัดค้าน"
    }
  },
  {
    thai: "กลุ่มทำให้อับอาย / หยาม",
    answers: ["humiliate", "abash", "discredit", "disgrace", "embarrass"],
    details: {
      "humiliate": "ทำให้อับอาย, หยาม (ดูถูกศักดิ์ศรีต่อหน้าผู้อื่น)",
      "abash": "ทำให้อับอาย, ทำให้ประหม่า (เสียความมั่นใจ)",
      "discredit": "ทำให้เสียชื่อเสียง (สูญเสียความน่าเชื่อถือ)",
      "disgrace": "ทำให้เสื่อมเสีย, ความอับอายขายหน้า",
      "embarrass": "ทำให้อึดอัดใจ, ทำให้เขินอาย"
    }
  },
  {
    thai: "กลุ่มเหมือนกันทุกประการ",
    answers: ["identical", "alike", "equal", "equivalent", "indistinguishable"],
    details: {
      "identical": "เหมือนกันทุกประการ (เหมือนกันเป๊ะ)",
      "alike": "เหมือนกัน (คล้ายคลึงกัน)",
      "equal": "เท่ากัน (ปริมาณ, คุณค่า, สิทธิ์)",
      "equivalent": "เท่ากัน, เทียบเท่า (มีค่า/ความหมายเหมือนกัน)",
      "indistinguishable": "แยกไม่ออก (เหมือนกันมากจนแยกไม่ได้)"
    }
  },
  {
    thai: "กลุ่มผิดกฎหมาย",
    answers: ["illegal", "illicit", "outlawed", "unlawful", "forbidden", "prohibited"],
    details: {
      "illegal": "ผิดกฎหมาย (ขัดต่อกฎหมาย)",
      "illicit": "ผิดกฎหมาย (และผิดศีลธรรม เช่น ยาเสพติด)",
      "outlawed": "ที่ถูกกฎหมายสั่งห้าม",
      "unlawful": "ผิดกฎหมาย (คำทางการ)",
      "forbidden": "ที่ถูกห้าม (โดยกฎ, ผู้ปกครอง, ศาสนา)",
      "prohibited": "ที่ถูกห้าม (อย่างเป็นทางการ)"
    }
  },
  {
    thai: "กลุ่มแสดงให้เห็นภาพ / ยกตัวอย่าง",
    answers: ["illustrate", "demonstrate", "depict", "exemplify", "explain", "show"],
    details: {
      "illustrate": "ยกตัวอย่างประกอบ, แสดงให้เห็นภาพ (ทำให้เข้าใจชัดเจนขึ้น)",
      "demonstrate": "สาธิต, แสดงให้เห็น (เป็นตัวอย่าง, วิธีทำ)",
      "depict": "พรรณนา, วาดภาพ (บรรยายหรือวาดให้เห็นภาพ)",
      "exemplify": "ยกตัวอย่าง (เป็นตัวอย่างที่ดี)",
      "explain": "อธิบาย (ทำให้เข้าใจ)",
      "show": "แสดงให้เห็น"
    }
  },
  {
    thai: "กลุ่มบอกเป็นนัย",
    answers: ["imply", "hint", "signify", "denote"],
    details: {
      "imply": "บอกเป็นนัย, สื่อความหมายว่า (พูดอ้อมๆ ไม่ตรง)",
      "hint": "บอกใบ้ (แบบอ้อมๆ)",
      "signify": "หมายถึง, บ่งบอกถึง (มีความหมายว่า, คำทางการ)",
      "denote": "หมายถึง, แสดงถึง (ความหมายโดยตรง, คำทางการ)"
    }
  },
  {
    thai: "กลุ่มน่าประทับใจ / น่าเกรงขาม",
    answers: ["impressive", "awesome", "distinguished", "formidable", "magnificent", "splendid"],
    details: {
      "impressive": "น่าประทับใจ (ทำให้ทึ่ง, ชื่นชม)",
      "awesome": "ยอดเยี่ยม (ภาษาพูด), น่าเกรงขาม (ดั้งเดิม)",
      "distinguished": "โดดเด่น, มีชื่อเสียง (น่าเคารพนับถือ)",
      "formidable": "น่าเกรงขาม (น่ากลัว, รับมือยาก, น่าเคารพเพราะเก่ง)",
      "magnificent": "สง่างาม, ยอดเยี่ยม (ยิ่งใหญ่, สวยงาม)",
      "splendid": "ยอดเยี่ยม, วิเศษ (ดีมาก, สวยงามมาก, ค่อนข้างทางการ)"
    }
  },
  {
    thai: "กลุ่มหุนหันพลันแล่น / ใจเร็ว",
    answers: ["impulsive", "rash", "hasty", "impetuous", "intuitive", "spontaneous"],
    details: {
      "impulsive": "หุนหันพลันแล่น (ทำตามอารมณ์ชั่ววูบ ไม่คิด)",
      "rash": "หุนหันพลันแล่น (ไม่คิด) (ตัดสินใจเร็วไป ไม่คำนึงผลเสีย)",
      "hasty": "รีบร้อน (ทำเร็วไป, ลวกๆ)",
      "impetuous": "หุนหันพลันแล่น (ทำตามอารมณ์ชั่ววูบ, คำทางการ)",
      "intuitive": "โดยสัญชาตญาณ (ใช้ความรู้สึกตัดสินใจ, อาจจะดี)",
      "spontaneous": "ที่เกิดขึ้นเอง, ที่ทำตามอารมณ์ (ไม่ได้วางแผน)"
    }
  },
  {
    thai: "กลุ่มเหลือเชื่อ / เป็นไปไม่ได้",
    answers: ["incredible", "unbelievable", "impossible", "implausible", "farfetched", "unlikely"],
    details: {
      "incredible": "เหลือเชื่อ (ดีมากจนไม่น่าเชื่อ, ยากที่จะเชื่อ)",
      "unbelievable": "ไม่น่าเชื่อ (ทั่วไป)",
      "impossible": "เป็นไปไม่ได้",
      "implausible": "ไม่น่าจะเป็นไปได้, ไม่สมเหตุสมผล (ฟังดูไม่น่าเชื่อถือ)",
      "farfetched": "ห่างไกลความจริง (เรื่องราวฟังดูไม่น่าเป็นไปได้, ฝันเฟื่อง)",
      "unlikely": "ไม่น่าจะเป็นไปได้"
    }
  },
  {
    thai: "กลุ่มบ่งชี้ / แสดงให้เห็น",
    answers: ["indicate", "identify", "manifest", "notify", "reveal"],
    details: {
      "indicate": "แสดงให้เห็น, บ่งชี้ (ชี้ให้เห็น, เป็นสัญญาณ)",
      "identify": "ระบุ (ชี้ชัดว่าเป็นอะไร, ใคร)",
      "manifest": "แสดงให้เห็นชัด; (adj) ชัดแจ้ง (แสดงอารมณ์, อาการออกมา)",
      "notify": "แจ้งให้ทราบ (บอกอย่างเป็นทางการ)",
      "reveal": "เปิดเผย (สิ่งที่ถูกซ่อนไว้)"
    }
  },
  {
    thai: "กลุ่มไม่แยแส / เพิกเฉย",
    answers: ["indifferent", "apathetic", "dispassionate", "uncaring", "uninterested"],
    details: {
      "indifferent": "ไม่แยแส, เพิกเฉย (ขาดความสนใจ, ไม่ใส่ใจ)",
      "apathetic": "ไม่แยแส, เฉยชา (ขาดอารมณ์ร่วม)",
      "dispassionate": "ไร้อารมณ์, เป็นกลาง (ไม่ใช้อารมณ์ส่วนตัวตัดสิน, มักแง่ดี)",
      "uncaring": "ไม่ใส่ใจ (ขาดความเห็นอกเห็นใจ)",
      "uninterested": "ไม่สนใจ (รู้สึกเบื่อ)"
    }
  },
  {
    thai: "กลุ่มติดเชื้อ / ปนเปื้อน",
    answers: ["infect", "contaminate", "poison", "pollute", "spoil"],
    details: {
      "infect": "ติดเชื้อ, แพร่เชื้อ (ทำให้เกิดโรค)",
      "contaminate": "ทำให้ปนเปื้อน (ทำให้สกปรก, ไม่บริสุทธิ์)",
      "poison": "วางยาพิษ, ทำให้เป็นพิษ; (n) ยาพิษ",
      "pollute": "ทำให้เป็นมลพิษ (สิ่งแวดล้อม)",
      "spoil": "ทำให้เน่าเสีย (อาหาร), ทำให้เสีย, ตามใจ (เด็ก)"
    }
  },
  {
    thai: "กลุ่มมีอิทธิพล / ทรงพลัง",
    answers: ["influential", "authoritative", "dominant", "forceful", "powerful", "compelling"],
    details: {
      "influential": "มีอำนาจ, มีอิทธิพล (สามารถชักจูง, ส่งผลกระทบ)",
      "authoritative": "ที่น่าเชื่อถือ (มาจากแหล่งที่ถูกต้อง), ที่มีอำนาจสั่งการ",
      "dominant": "ที่มีอำนาจเหนือ (ควบคุม, โดดเด่นกว่า)",
      "forceful": "หนักแน่น, ทรงพลัง (คำพูด, บุคลิก)",
      "powerful": "ทรงพลัง, มีอำนาจมาก",
      "compelling": "ที่น่าสนใจ (ดึงดูดมาก), ที่ปฏิเสธไม่ได้ (เหตุผลหนักแน่น)"
    }
  },
  {
    thai: "กลุ่มแรกเริ่ม / เบื้องต้น",
    answers: ["initial", "beginning", "commencing", "introductory", "primary"],
    details: {
      "initial": "แรกเริ่ม, เบื้องต้น; (n) อักษรย่อชื่อ",
      "beginning": "เริ่มต้น",
      "commencing": "ที่เริ่มต้น (คำทางการ)",
      "introductory": "เบื้องต้น (ใช้สำหรับแนะนำ, เกริ่นนำ)",
      "primary": "อันดับแรก, หลัก (สำคัญสุด, มาก่อน)"
    }
  },
  // SET 11: กลุ่มที่ 201-220
  {
    thai: "ตีความ / แปลความ",
    answers: ["interpret", "translate", "decode", "define", "explain", "make sense of"],
    details: {
      "interpret": "แปลความหมาย, ตีความ (อธิบายความหมาย), ล่าม",
      "translate": "แปล (ภาษาหนึ่งไปอีกภาษาหนึ่ง)",
      "decode": "ถอดรหัส (ถอดความหมายสิ่งที่เข้าใจยาก)",
      "define": "นิยาม, ให้คำจำกัดความ",
      "explain": "อธิบาย (ทำให้เข้าใจ)",
      "make sense of": "ทำความเข้าใจ (พยายามเข้าใจสิ่งที่ซับซ้อน)"
    }
  },
  {
    thai: "ประชดประชัน / เสียดสี",
    answers: ["ironic", "sarcastic", "satirical", "mocking", "derisive"],
    details: {
      "ironic": "ประชดประชัน, แดกดัน (ความหมายตรงข้ามกับที่พูด), ที่เยาะหยันอย่างขบขัน",
      "sarcastic": "ประชดประชัน (เจ็บแสบ, เหน็บแนม)",
      "satirical": "เสียดสี (วิจารณ์สังคม/การเมือง โดยใช้การเสียดสี)",
      "mocking": "เยาะเย้ย (ล้อเลียนเพื่อความตลก/ดูถูก)",
      "derisive": "เยาะเย้ย (แสดงความดูถูกเหยียดหยาม)"
    }
  },
  {
    thai: "แยกตัว / แยกจากกัน",
    answers: ["isolate", "detach", "separate", "segregate", "set apart"],
    details: {
      "isolate": "แยกจากกัน, แยกตัว (ทำให้อยู่โดดเดี่ยว)",
      "detach": "ถอดออก, แยกออก (สิ่งที่ติดกัน)",
      "separate": "แยก (ทั่วไป)",
      "segregate": "แบ่งแยก (เชื้อชาติ, เพศ อย่างไม่เท่าเทียม, เชิงลบ)",
      "set apart": "แยกไว้ต่างหาก (ทำให้แตกต่าง, ไว้เฉพาะ)"
    }
  },
  {
    thai: "อิจฉา / หึงหวง",
    answers: ["jealous", "envious", "possessive", "green-eyed", "green with envy"],
    details: {
      "jealous": "อิจฉา, ริษยา, หึงหวง (กลัวเสียคนรัก/ของรัก)",
      "envious": "อิจฉา (อยากได้สิ่งที่คนอื่นมี)",
      "possessive": "เจ้ากี้เจ้าการ, หวง (แสดงความเป็นเจ้าของ)",
      "green-eyed": "อิจฉา (สำนวน)",
      "green with envy": "อิจฉาตาร้อน (สำนวน, อิจฉามาก)"
    }
  },
  {
    thai: "ตัดสิน / พิพากษา",
    answers: ["judge", "convict", "sentence", "determine", "evaluate"],
    details: {
      "judge": "ผู้พิพากษา, กรรมการ; (v) ตัดสิน, ลงความเห็น",
      "convict": "ตัดสินว่ามีความผิด; (n) นักโทษ",
      "sentence": "พิพากษา (ลงโทษ); (n) ประโยค, คำพิพากษา",
      "determine": "ตัดสิน, กำหนด, ระบุ (ค้นหาความจริง)",
      "evaluate": "ประเมินผล (ตัดสินคุณค่า)"
    }
  },
  {
    thai: "ให้เหตุผล / พิสูจน์",
    answers: ["justify", "explain", "confirm", "defend", "excuse"],
    details: {
      "justify": "ให้เหตุผล, เป็นข้ออ้าง, พิสูจน์ว่าถูกต้อง",
      "explain": "อธิบาย (ทั่วไป)",
      "confirm": "ยืนยัน (ให้แน่ใจ)",
      "defend": "ปกป้อง (เหตุผล, การกระทำว่าถูกต้อง), ป้องกัน",
      "excuse": "แก้ตัว, ข้อแก้ตัว (ให้เหตุผลเพื่อพ้นผิด)"
    }
  },
  {
    thai: "กระตือรือร้น / ทุ่มเท",
    answers: ["keen", "active", "eager", "dedicated", "devoted", "enthusiastic"],
    details: {
      "keen": "สนใจ, กระตือรือร้น (สนใจอย่างแรงกล้า), คม",
      "active": "กระฉับกระเฉง, ซึ่งทำงานอยู่",
      "eager": "กระตือรือร้น (อยากทำมากๆ)",
      "dedicated": "ทุ่มเท (อุทิศตัวเพื่องาน/เป้าหมาย)",
      "devoted": "อุทิศตน, ทุ่มเท (ให้กับบุคคล/สิ่งอันเป็นที่รัก)",
      "enthusiastic": "กระตือรือร้น (มีความสนใจและพลังงาน)"
    }
  },
  {
    thai: "รอบรู้ / มีการศึกษา",
    answers: ["knowledgeable", "educated", "erudite", "scholarly", "well-informed"],
    details: {
      "knowledgeable": "รอบรู้ (มีความรู้กว้างขวาง)",
      "educated": "มีการศึกษา",
      "erudite": "รอบรู้ (ลึกซึ้ง, จากการอ่าน/เรียนมาก, คำทางการ)",
      "scholarly": "เชิงวิชาการ, คงแก่เรียน",
      "well-informed": "รู้ข้อมูลดี (รู้ข่าวสารล่าสุด)"
    }
  },
  {
    thai: "อ่านออก / ชัดเจน",
    answers: ["legible", "clear", "readable", "decipherable", "distinct"],
    details: {
      "legible": "(ลายมือ)อ่านออก, ชัดเจน",
      "clear": "ชัดเจน, ใส",
      "readable": "อ่านออก, อ่านง่าย, น่าอ่าน",
      "decipherable": "พอถอดความได้ (พอแกะออกได้)",
      "distinct": "ชัดเจน, แตกต่างชัดเจน"
    }
  },
  {
    thai: "เวลาว่าง",
    answers: ["leisure", "recreation", "spare time", "time off"],
    details: {
      "leisure": "เวลาว่าง, เกี่ยวกับเวลาว่าง",
      "recreation": "การพักผ่อนหย่อนใจ (กิจกรรมยามว่าง)",
      "spare time": "เวลาว่าง",
      "time off": "เวลาหยุด (งาน, เรียน)"
    }
  },
  {
    thai: "น่าจะเป็นไปได้ / มีแนวโน้ม",
    answers: ["likely", "inclined", "prone", "probable", "plausible"],
    details: {
      "likely": "เป็นไปได้, น่าจะ (มีแนวโน้มสูง)",
      "inclined": "มีแนวโน้มที่จะ (ตามนิสัย, ความชอบ)",
      "prone": "มีแนวโน้มที่จะ (เกิดสิ่งไม่ดี)",
      "probable": "น่าจะเป็นไปได้ (มีความเป็นไปได้สูงกว่า possible)",
      "plausible": "เป็นไปได้, สมเหตุสมผล (ฟังดูน่าเชื่อถือ)"
    }
  },
  {
    thai: "อ่านออกเขียนได้",
    answers: ["literate", "educated", "well-read", "readable"],
    details: {
      "literate": "อ่านออกเขียนได้, ผู้รู้หนังสือ",
      "educated": "มีการศึกษา",
      "well-read": "ที่อ่านมามาก (มีความรู้จากการอ่านเยอะ)",
      "readable": "อ่านออก, อ่านง่าย, น่าอ่าน"
    }
  },
  {
    thai: "สมเหตุสมผล",
    answers: ["logical", "reasonable", "rational", "sensible", "sound"],
    details: {
      "logical": "สมเหตุสมผล (ตามหลักเหตุผล)",
      "reasonable": "สมเหตุสมผล (มีเหตุผล, ฟังขึ้น)",
      "rational": "มีเหตุผล (ไม่ใช้อารมณ์)",
      "sensible": "มีเหตุผล (ทางปฏิบัติ, ใช้ได้จริง)",
      "sound": "(เหตุผล) หนักแน่น, ดี; (n) เสียง; (v) ฟังดูเหมือน"
    }
  },
  {
    thai: "ซื่อสัตย์ / ภักดี",
    answers: ["loyal", "honest", "faithful", "reliable", "trustworthy"],
    details: {
      "loyal": "ซื่อสัตย์, ภักดี (ไม่ทรยศ, จงรักภักดี)",
      "honest": "ซื่อสัตย์ (ไม่โกหก, ไม่คดโกง)",
      "faithful": "ซื่อสัตย์ (ต่อคนรัก), ภักดี (ต่อศาสนา, อุดมการณ์)",
      "reliable": "เชื่อถือได้ (พึ่งพาได้, ไม่ทำให้ผิดหวัง)",
      "trustworthy": "น่าไว้วางใจ"
    }
  },
  {
    thai: "หรูหรา / ฟุ่มเฟือย",
    answers: ["luxurious", "extravagant", "lavish", "costly", "splendid"],
    details: {
      "luxurious": "หรูหราฟุ่มเฟือย (แพง, สะดวกสบายมาก)",
      "extravagant": "ฟุ่มเฟือย (ใช้จ่ายเกินจำเป็น)",
      "lavish": "ฟุ่มเฟือย (อลังการ, ใช้จ่ายไม่อั้น)",
      "costly": "แพง, สิ้นเปลืองมาก",
      "splendid": "ยอดเยี่ยม, วิเศษ (สวยงาม, น่าประทับใจ)"
    }
  },
  {
    thai: "บำรุงรักษา / รักษาไว้",
    answers: ["maintain", "preserve", "perpetuate", "retain", "carry on"],
    details: {
      "maintain": "บำรุงรักษา (รักษาสภาพเดิม), รักษาไว้ (ความสัมพันธ์, ระดับ), ยืนกราน",
      "preserve": "อนุรักษ์ (รักษาไว้ไม่ให้เสียหาย), ถนอม (อาหาร)",
      "perpetuate": "ทำให้คงอยู่ตลอดไป (มักใช้กับสิ่งไม่ดี, ความเชื่อ)",
      "retain": "รักษาไว้ (ไม่ให้หายไป เช่น ลูกค้า, ความชื้น), เก็บไว้",
      "carry on": "ทำต่อไป, ดำเนินต่อไป (แม้มีอุปสรรค)"
    }
  },
  {
    thai: "ผลิต / ก่อสร้าง",
    answers: ["manufacture", "construct", "fabricate", "produce", "process"],
    details: {
      "manufacture": "ผลิต (สินค้าในโรงงาน), การผลิต; (v) กุเรื่อง",
      "construct": "ก่อสร้าง (อาคาร, สิ่งปลูกสร้าง)",
      "fabricate": "ผลิต (มักใช้เครื่องจักร), กุเรื่อง (โกหก)",
      "produce": "ผลิต (ทั่วไป), สร้าง; (n) ผลผลิตเกษตร",
      "process": "แปรรูป, ดำเนินการ; (n) กระบวนการ"
    }
  },
  {
    thai: "ใหญ่โต / มหึมา / กว้างใหญ่",
    answers: ["massive", "huge", "gigantic", "enormous", "colossal", "vast", "giant"],
    details: {
      "massive": "ใหญ่โต, หนักแน่น (ใหญ่และมีมวลมาก)",
      "huge": "ใหญ่โต (ทั่วไป)",
      "gigantic": "ใหญ่โตมโหฬาร (เหมือนยักษ์)",
      "enormous": "มหึมา, มากมาย (ใหญ่หรือปริมาณมาก)",
      "colossal": "ใหญ่โตมโหฬาร, มหึมา",
      "vast": "กว้างใหญ่ไพศาล (พื้นที่, ทะเลทราย)",
      "giant": "ใหญ่(มาก); (n) ยักษ์, คน/สิ่งที่ใหญ่โต"
    }
  },
  {
    thai: "เติบโตเต็มที่ / มีวุฒิภาวะ",
    answers: ["mature", "adult", "advanced", "grown-up", "experienced", "sophisticated"],
    details: {
      "mature": "เติบโตเต็มที่, มีวุฒิภาวะ; (adj) ที่โตเต็มที่, สุก",
      "adult": "ที่เป็นผู้ใหญ่, บรรลุนิติภาวะ",
      "advanced": "ก้าวหน้า, ที่พัฒนาแล้ว, สูง (ระดับ)",
      "grown-up": "ที่โตแล้ว, ผู้ใหญ่ (ภาษาพูด)",
      "experienced": "มีประสบการณ์, ชำนาญ",
      "sophisticated": "ช่ำชอง, มีรสนิยมสูง, ซับซ้อน (เทคโนโลยี)"
    }
  },
  {
    thai: "วัด / ประเมิน",
    answers: ["measure", "assess", "estimate", "calculate", "compute", "gauge", "judge"],
    details: {
      "measure": "วัดขนาด, ตวง; (n) มาตรการ, การวัด",
      "assess": "ประเมิน (คุณค่า, สถานการณ์, ความเสียหาย)",
      "estimate": "ประมาณการ, คาดคะเน (ค่า, จำนวนโดยประมาณ)",
      "calculate": "คำนวณ (ใช้ตัวเลขหาคำตอบ)",
      "compute": "คำนวณ (มักใช้กับเครื่องจักร, ซับซ้อน)",
      "gauge": "วัด (ระดับ), ประเมิน (อารมณ์, ปฏิกิริยา)",
      "judge": "ตัดสิน, ลงความเห็น; (n) ผู้พิพากษา"
    }
  },

// SET 12: กลุ่มที่ 221-240
  {
    thai: "เกี่ยวกับจิตใจ / อารมณ์",
    answers: ["mental", "emotional", "psychological"],
    details: {
      "mental": "เกี่ยวกับจิตใจ, ทางจิต (กระบวนการคิด, สุขภาพจิต)",
      "emotional": "เกี่ยวกับอารมณ์ (ความรู้สึกรัก, โกรธ, เศร้า)",
      "psychological": "เกี่ยวกับจิตวิทยา, ทางจิตใจ (เชิงวิชาการ/การแพทย์)"
    }
  },
  {
    thai: "กล่าวถึง / อ้างถึง",
    answers: ["mention", "cite", "quote", "allude to", "refer to"],
    details: {
      "mention": "กล่าวถึง, อ้างถึง (พูดถึงสั้นๆ)",
      "cite": "อ้างอิง (แหล่งที่มา, ตัวอย่างเพื่อสนับสนุน)",
      "quote": "ยกคำพูดมา (แบบเป๊ะๆ), อ้าง",
      "allude to": "พูดเป็นนัยถึง (พูดอ้อมๆ ไม่เอ่ยตรงๆ)",
      "refer to": "อ้างถึง (พูดถึง, ชี้ไปยัง)"
    }
  },
  {
    thai: "สินค้า",
    answers: ["merchandise", "commodity", "goods", "product"],
    details: {
      "merchandise": "สินค้า (ที่ซื้อขาย), ส่งเสริมการขายสินค้า",
      "commodity": "สินค้าโภคภัณฑ์ (เกษตร, วัตถุดิบ ราคาผันผวน)",
      "goods": "สินค้า (ที่จับต้องได้, ของซื้อขาย)",
      "product": "ผลิตภัณฑ์ (ที่ผ่านการผลิต, มักมีแบรนด์)"
    }
  },
  {
    thai: "ดัดแปลง / ปรับเปลี่ยน",
    answers: ["modify", "adapt", "adjust", "alter", "amend", "remodel"],
    details: {
      "modify": "ดัดแปลง, ปรับเปลี่ยน (แก้ไขเล็กน้อยให้เหมาะสม)",
      "adapt": "ปรับให้เหมาะ (กับสถานการณ์, สภาพแวดล้อม)",
      "adjust": "ปรับ (เล็กน้อยให้เข้าที่)",
      "alter": "เปลี่ยนแปลง (ทำให้ไม่เหมือนเดิม, ทั่วไป)",
      "amend": "แก้ไข (กฎหมาย, เอกสารให้ดีขึ้น)",
      "remodel": "ปรับปรุง, เปลี่ยนโฉม (อาคาร, การตกแต่ง)"
    }
  },
  {
    thai: "กระตุ้น / จูงใจ",
    answers: ["motivate", "activate", "arouse", "encourage", "induce", "inspire", "stimulate"],
    details: {
      "motivate": "กระตุ้น, จูงใจ (สร้างแรงผลักดันให้ทำ)",
      "activate": "กระตุ้นให้ทำงาน, เปิดใช้งาน",
      "arouse": "ปลุกเร้า (อารมณ์, ความรู้สึก)",
      "encourage": "ให้กำลังใจ, ส่งเสริม",
      "induce": "ชักนำ, ชักจูง (โน้มน้าวให้ทำ, คำทางการ)",
      "inspire": "สร้างแรงบันดาลใจ (เชิงบวก, สร้างสรรค์)",
      "stimulate": "กระตุ้น (ให้เกิดการพัฒนา, ปฏิกิริยา)"
    }
  },
  {
    thai: "ลึกลับ / เป็นปริศนา",
    answers: ["mysterious", "mystifying", "obscure", "puzzling", "enigmatic"],
    details: {
      "mysterious": "ลึกลับ (ยากจะเข้าใจ, น่าสงสัย)",
      "mystifying": "น่างุนงง, ลึกลับ (ทำให้งง)",
      "obscure": "คลุมเครือ, ไม่ชัดเจน (เข้าใจยากเพราะข้อมูลน้อย)",
      "puzzling": "น่าสับสน, เป็นปริศนา (ทำให้งงเหมือนปริศนา)",
      "enigmatic": "เป็นปริศนา (ยากที่จะเข้าใจ เช่น รอยยิ้ม)"
    }
  },
  {
    thai: "คลื่นไส้ / น่ารังเกียจ",
    answers: ["nauseous", "disgusting", "sickening", "foul", "offensive"],
    details: {
      "nauseous": "คลื่นไส้ (รู้สึกอยากอาเจียน)",
      "disgusting": "น่ารังเกียจ, น่าขยะแขยง",
      "sickening": "น่าคลื่นไส้ (กลิ่น, ภาพ, พฤติกรรม)",
      "foul": "เหม็น, แย่มาก, ผิดกติกา",
      "offensive": "น่ารังเกียจ, ก้าวร้าว (ทำให้ไม่พอใจ)"
    }
  },
  {
    thai: "ละเลย / ประมาท",
    answers: ["negligent", "careless", "forgetful", "inattentive", "reckless", "thoughtless"],
    details: {
      "negligent": "ซึ่งละเลย, ไม่ใส่ใจ (ประมาทเลินเล่อในหน้าที่)",
      "careless": "ประมาท, สะเพร่า (ไม่ระวัง)",
      "forgetful": "ขี้ลืม",
      "inattentive": "ไม่ใส่ใจ (ไม่จดจ่อ, ไม่ตั้งใจฟัง)",
      "reckless": "บ้าบิ่น, ไม่ระวัง (เสี่ยงโดยไม่สนอันตราย)",
      "thoughtless": "ไม่นึกถึงผู้อื่น (ทำโดยไม่คิดถึงความรู้สึกคนอื่น)"
    }
  },
  {
    thai: "เจรจาต่อรอง / ไกล่เกลี่ย",
    answers: ["negotiate", "deal", "bargain", "mediate", "debate", "confer"],
    details: {
      "negotiate": "เจรจาต่อรอง (เพื่อให้ได้ข้อตกลง)",
      "deal": "จัดการ, ต่อรอง, ข้อตกลง, การค้า",
      "bargain": "ต่อรอง (ราคา), การต่อรอง, ของราคาถูก",
      "mediate": "ไกล่เกลี่ย (เป็นคนกลางแก้ปัญหาขัดแย้ง)",
      "debate": "โต้แย้ง, โต้วาที (ใช้เหตุผล)",
      "confer": "ปรึกษาหารือ (แลกเปลี่ยนความเห็น, คำทางการ)"
    }
  },
  {
    thai: "เป็นกลาง / ไม่ลำเอียง",
    answers: ["neutral", "fair", "impartial", "unbiased", "unprejudiced"],
    details: {
      "neutral": "เป็นกลาง (ไม่เข้าข้างฝ่ายใด), สีกลางๆ",
      "fair": "ยุติธรรม, พอใช้ได้, (อากาศ)แจ่มใส",
      "impartial": "เป็นกลาง (ไม่ลำเอียง, เช่น ผู้ตัดสิน)",
      "unbiased": "ไม่มีอคติ (ไม่มีความลำเอียงส่วนตัว)",
      "unprejudiced": "ไม่มีอคติ (ไม่ตัดสินล่วงหน้า)"
    }
  },
  {
    thai: "เสนอชื่อ / แต่งตั้ง",
    answers: ["nominate", "appoint", "designate", "elect", "propose", "recommend"],
    details: {
      "nominate": "เสนอชื่อ (เพื่อรับตำแหน่ง, รางวัล), แต่งตั้ง",
      "appoint": "แต่งตั้ง (ให้ดำรงตำแหน่งโดยผู้มีอำนาจ)",
      "designate": "แต่งตั้ง, ระบุ, กำหนด (ให้เป็น, คำทางการ)",
      "elect": "เลือกตั้ง (โดยการลงคะแนน)",
      "propose": "เสนอ (ชื่อ, แผน) ให้พิจารณา",
      "recommend": "แนะนำ (ว่าคนนี้/สิ่งนี้ดี)"
    }
  },
  {
    thai: "แจ้งให้ทราบ / ประกาศ",
    answers: ["notify", "inform", "announce", "declare"],
    details: {
      "notify": "ประกาศ, แจ้งให้ทราบ (อย่างเป็นทางการ)",
      "inform": "แจ้งให้ทราบ (บอกข้อมูล, ทั่วไป)",
      "announce": "ประกาศ (ให้สาธารณะรู้)",
      "declare": "ประกาศ (อย่างเป็นทางการ, จุดยืน)"
    }
  },
  {
    thai: "โภชนาการ / อาหาร",
    answers: ["nutrition", "food", "nourishment", "sustenance"],
    details: {
      "nutrition": "โภชนาการ (กระบวนการเกี่ยวกับอาหารและสุขภาพ)",
      "food": "อาหาร",
      "nourishment": "สารอาหาร, การบำรุง (สิ่งที่จำเป็นต่อการเติบโต)",
      "sustenance": "อาหาร (ที่ประังชีวิต, คำทางการ)"
    }
  },
  {
    thai: "อ้วนมาก / น้ำหนักเกิน",
    answers: ["obese", "overweight", "gross", "corpulent"],
    details: {
      "obese": "อ้วนมาก (เกินเกณฑ์สุขภาพอย่างมาก)",
      "overweight": "น้ำหนักเกิน (มากกว่าเกณฑ์ แต่ยังไม่ถึง obese)",
      "gross": "อ้วน, น่าขยะแขยง, ทั้งหมด; (adv) อย่างยิ่ง; (v) ทำรายได้ทั้งหมด",
      "corpulent": "อ้วนพุงพลุ้ย, ร่างท้วม (คำทางการ)"
    }
  },
  {
    thai: "พันธะ / หน้าที่ / ข้อจำกัด",
    answers: ["obligation", "commitment", "compulsion", "constraint", "liability", "requirement"],
    details: {
      "obligation": "พันธะ, ความจำเป็น, หนี้บุญคุณ, หน้าที่ (สิ่งที่ต้องทำตามกฎหมาย/ศีลธรรม)",
      "commitment": "ข้อผูกมัด, พันธะสัญญา (ที่ต้องทำ)",
      "compulsion": "การบังคับ, แรงผลักดัน (ที่ยากจะต้านทาน)",
      "constraint": "ข้อจำกัด, การบีบบังคับ (สิ่งที่จำกัดเสรีภาพ)",
      "liability": "หนี้สิน, ความรับผิดชอบ (ตามกฎหมาย)",
      "requirement": "ข้อกำหนด, สิ่งจำเป็น (สิ่งที่ต้องมี/ต้อง做)"
    }
  },
  {
    thai: "การสังเกต / การตรวจสอบ",
    answers: ["observation", "attention", "examination", "inspection", "scrutiny", "surveillance"],
    details: {
      "observation": "การสังเกต, ข้อสังเกต (สิ่งที่สังเกตเห็น/ข้อคิดเห็น)",
      "attention": "ความสนใจ, การใส่ใจ",
      "examination": "การตรวจสอบ (อย่างละเอียด), การสอบ",
      "inspection": "การตรวจตรา (อย่างเป็นทางการ, หาข้อบกพร่อง)",
      "scrutiny": "การพินิจพิเคราะห์ (ตรวจสอบเข้มงวด, จับตามอง)",
      "surveillance": "การเฝ้าระวัง (การสอดส่องดูแล)"
    }
  },
  {
    thai: "ล้าสมัย / เลิกใช้",
    answers: ["obsolete", "antique", "archaic", "old-fashioned", "outdated", "out-of-date"],
    details: {
      "obsolete": "ล้าสมัย (เลิกใช้แล้ว, มีของใหม่มาแทน)",
      "antique": "โบราณ (เก่าแก่และมีค่า)",
      "archaic": "โบราณ (พ้นสมัย, เลิกใช้แล้ว เช่น ภาษา)",
      "old-fashioned": "ล้าสมัย, หัวโบราณ (ไม่ทันสมัย)",
      "outdated": "ล้าสมัย (เชย, ไม่ทันสมัย)",
      "out-of-date": "ล้าสมัย, หมดสมัย (ไม่ใช่ของปัจจุบัน)"
    }
  },
  {
    thai: "อุปสรรค / สิ่งกีดขวาง",
    answers: ["obstacle", "blockage", "barrier", "difficulty", "hindrance", "hurdle", "obstruction"],
    details: {
      "obstacle": "อุปสรรค, สิ่งกีดขวาง (สิ่งที่ขัดขวางความสำเร็จ)",
      "blockage": "สิ่งกีดขวาง (ทางกายภาพ, สิ่งอุดตัน)",
      "barrier": "สิ่งกีดขวาง, กำแพง (สิ่งที่กั้นไว้)",
      "difficulty": "ความยากลำบาก",
      "hindrance": "อุปสรรค (สิ่งที่ทำให้ล่าช้า, ลำบากขึ้น)",
      "hurdle": "เครื่องกีดขวาง, อุปสรรค (ที่ต้องข้ามผ่าน)",
      "obstruction": "สิ่งกีดขวาง (ที่ขวางทาง, คำทางการ)"
    }
  },
  {
    thai: "ขัดขวาง / กีดกัน",
    answers: ["obstruct", "block", "halt", "hinder", "impede", "inhibit"],
    details: {
      "obstruct": "ขวางกั้น, กีดขวาง (ทำให้ผ่านไม่ได้, ทำให้ช้าลง)",
      "block": "ขวาง (ทั่วไป), ก้อน, ตึก",
      "halt": "หยุด (สั่งให้หยุด), การหยุด",
      "hinder": "ขัดขวาง (ทำให้ช้าลง)",
      "impede": "กีดขวาง (ความก้าวหน้า, การเคลื่อนที่, คำทางการ)",
      "inhibit": "ยับยั้ง (ขัดขวางความรู้สึก, การกระทำ)"
    }
  },
  {
    thai: "ได้รับ",
    answers: ["obtain", "acquire", "attain", "earn", "gain", "receive"],
    details: {
      "obtain": "ได้รับ, ได้มา (มักต้องใช้ความพยายาม, เป็นทางการ)",
      "acquire": "ได้รับมา (ทักษะ, ความรู้, ทรัพย์สิน)",
      "attain": "บรรลุ (สิ่งที่ยาก, สูงส่ง)",
      "earn": "ได้รับ (จากการทำงาน), หาเลี้ยงชีพ",
      "gain": "ได้รับ (สิ่งที่เป็นประโยชน์), เพิ่มขึ้น; (n) ผลกำไร",
      "receive": "ได้รับ (เน้นการเป็นผู้รับ)"
    }
  },

// SET 13: กลุ่มที่ 241-260
  {
    thai: "ชัดเจน / เห็นได้ชัด",
    answers: ["obvious", "apparent", "evident", "conspicuous", "noticeable"],
    details: {
      "obvious": "เห็นได้ชัด, ชัดเจน (เข้าใจง่าย, ไม่ต้องพิสูจน์)",
      "apparent": "เห็นได้ชัด (จากที่ปรากฏ), ดูเหมือนว่า",
      "evident": "ชัดแจ้ง, ประจักษ์ (ชัดเจนโดยมีหลักฐาน)",
      "conspicuous": "เห็นได้ชัด, โดดเด่น (เด่นจนสังเกตง่าย)",
      "noticeable": "สังเกตเห็นได้ชัด (สังเกตง่าย)"
    }
  },
  {
    thai: "ไม่ว่าง / ถูกจอง / ถูกยึดครอง",
    answers: ["occupied", "inhabited", "populated", "taken", "engaged"],
    details: {
      "occupied": "ถูกจอง, ถูกยึดครอง (ไม่ว่าง, มีคนใช้อยู่), ไม่ว่าง (กำลังยุ่ง)",
      "inhabited": "ที่มีคน/สัตว์อาศัยอยู่",
      "populated": "ที่มีประชากรอาศัยอยู่ (มีคนอยู่)",
      "taken": "ถูกจอง, ถูกเอาไปแล้ว (ไม่ว่าง)",
      "engaged": "ไม่ว่าง (ติดธุระ, สายไม่ว่าง), หมั้นแล้ว"
    }
  },
  {
    thai: "เกิดขึ้น",
    answers: ["occur", "happen", "arise", "take place", "turn out"],
    details: {
      "occur": "เกิดขึ้น (เหตุการณ์, ความคิดผุดขึ้น)",
      "happen": "เกิดขึ้น (ทั่วไป, โดยบังเอิญ)",
      "arise": "เกิดขึ้น (ปัญหา, โอกาส, สถานการณ์ใหม่)",
      "take place": "เกิดขึ้น (ตามแผน, งานที่จัดขึ้น)",
      "turn out": "กลายเป็นว่า, ปรากฏว่า (ผลลัพธ์สุดท้ายที่ไม่คาดคิด)"
    }
  },
  {
    thai: "ปฏิบัติงาน / ทำงาน / ควบคุม",
    answers: ["operate", "function", "perform", "run", "control", "handle", "manage"],
    details: {
      "operate": "ปฏิบัติงาน (เครื่องจักร, ธุรกิจ), ผ่าตัด",
      "function": "ทำงาน (เครื่องจักร, ระบบ, หน้าที่)",
      "perform": "ปฏิบัติ (หน้าที่, งาน), แสดง (ละคร, ดนตรี)",
      "run": "เดินเครื่อง (เครื่องจักร), บริหาร (ธุรกิจ), วิ่ง",
      "control": "ควบคุม (สั่งการ, บังคับ)",
      "handle": "จัดการ, รับมือ (ควบคุมด้วยมือ, แก้ปัญหา)",
      "manage": "จัดการ (บริหารคน, เวลา, โครงการ), ทำสำเร็จ (แม้จะยาก)"
    }
  },
  {
    thai: "ต่อต้าน / คัดค้าน",
    answers: ["oppose", "argue", "attack", "confront", "contradict", "disagree"],
    details: {
      "oppose": "ต่อต้าน, คัดค้าน (ไม่เห็นด้วย, ขัดขวาง)",
      "argue": "โต้แย้ง, ให้เหตุผล",
      "attack": "โจมตี",
      "confront": "เผชิญหน้า (เพื่อโต้แย้ง, แก้ปัญหา)",
      "contradict": "ขัดแย้ง (คำพูด, ข้อมูลขัดกันเอง), โต้แย้ง",
      "disagree": "ไม่เห็นด้วย"
    }
  },
  {
    thai: "มองโลกในแง่ดี / มีหวัง",
    answers: ["optimistic", "cheerful", "confident", "hopeful", "positive", "expectant"],
    details: {
      "optimistic": "มองโลกในแง่ดี (คาดหวังสิ่งดีๆ)",
      "cheerful": "ร่าเริง, สดใส",
      "confident": "มั่นใจ (เชื่อมั่นในตนเอง/ผลลัพธ์)",
      "hopeful": "มีความหวัง",
      "positive": "คิดบวก, แน่ใจ, ทางบวก",
      "expectant": "คาดหวัง (รอคอยสิ่งที่จะเกิดขึ้น)"
    }
  },
  {
    thai: "มีส่วนร่วม / เข้าร่วม",
    answers: ["participate", "join", "contribute", "cooperate", "engage", "take part in"],
    details: {
      "participate": "มีส่วนร่วม (เข้าร่วมและทำกิจกรรมด้วย)",
      "join": "เข้าร่วม (เป็นสมาชิก, กลุ่ม, วง)",
      "contribute": "มีส่วนร่วม (โดยการให้เงิน/ความคิด), สนับสนุน",
      "cooperate": "ร่วมมือ (ทำงานร่วมกัน)",
      "engage": "เข้าร่วม, มีส่วนร่วม (อย่างจริงจัง, ทำให้สนใจ), หมั้นหมาย",
      "take part in": "เข้าร่วม (กิจกรรม, งาน)"
    }
  },
  {
    thai: "กระตือรือร้น / มุ่งมั่น / รุนแรง",
    answers: ["passionate", "emotional", "enthusiastic", "aroused", "committed"],
    details: {
      "passionate": "โกรธหรือรักรุนแรง, ที่กระตือรือร้นอย่างแรงกล้า",
      "emotional": "เจ้าอารมณ์, ที่เกี่ยวกับอารมณ์ (แสดงความรู้สึก)",
      "enthusiastic": "กระตือรือร้น (มีความสนใจและพลังงาน)",
      "aroused": "ถูกปลุกเร้า (อารมณ์ทางเพศ, ความโกรธ)",
      "committed": "ที่มุ่งมั่น, ที่ผูกมัด (ทุ่มเทต่ออุดมการณ์, งาน)"
    }
  },
  {
    thai: "การแสดง / การปฏิบัติงาน / พฤติกรรม",
    answers: ["performance", "presentation", "accomplishment", "behavior", "conduct"],
    details: {
      "performance": "การแสดง, การกระทำ, ผลการปฏิบัติงาน",
      "presentation": "การนำเสนอ (ข้อมูล, ผลงาน)",
      "accomplishment": "ความสำเร็จ, ผลงาน (สิ่งที่ทำสำเร็จ)",
      "behavior": "ความประพฤติ, พฤติกรรม",
      "conduct": "ความประพฤติ (เชิงศีลธรรม); (v) จัดการ, นำ"
    }
  },
  {
    thai: "ถาวร / คงทน / ตลอดไป",
    answers: ["permanent", "constant", "durable", "eternal", "perpetual", "steady"],
    details: {
      "permanent": "ถาวร, คงทน (อยู่ตลอดไป)",
      "constant": "คงที่, ตลอดเวลา (เกิดขึ้นไม่หยุด)",
      "durable": "ทนทาน (ต่อการใช้งาน, อยู่ได้นาน)",
      "eternal": "ตลอดไป, ชั่วนิรันดร์ (ไม่มีที่สิ้นสุด)",
      "perpetual": "ตลอดไป, ไม่หยุดหย่อน (เกิดขึ้นต่อเนื่อง)",
      "steady": "มั่นคง, คงที่ (ไม่สั่นคลอน, สม่ำเสมอ)"
    }
  },
  {
    thai: "ทำให้สับสนงุนงง",
    answers: ["perplex", "confuse", "baffle", "bewilder", "mystify", "puzzle"],
    details: {
      "perplex": "ทำให้สับสนงุนงง (เพราะซับซ้อน, หาคำตอบไม่ได้)",
      "confuse": "ทำให้สับสน (ทำให้งง, แยกแยะไม่ออก)",
      "baffle": "ทำให้งุนงง (จนไม่เข้าใจเลย)",
      "bewilder": "ทำให้สับสนงุนงง (จนทำอะไรไม่ถูก)",
      "mystify": "ทำให้งง, ทำให้ลึกลับ (เพราะความลึกลับ)",
      "puzzle": "ทำให้งง (เหมือนปริศนา)"
    }
  },
  {
    thai: "บุคลิกภาพ / นิสัย",
    answers: ["personality", "character", "identity", "disposition", "trait"],
    details: {
      "personality": "บุคลิกลักษณะ (ลักษณะนิสัยโดยรวม)",
      "character": "ลักษณะนิสัย (อุปนิสัยภายใน เช่น ความซื่อสัตย์)",
      "identity": "อัตลักษณ์ (ตัวตน, สิ่งที่ทำให้เป็นคนนั้น)",
      "disposition": "อารมณ์, นิสัย (อารมณ์พื้นฐาน, แนวโน้ม)",
      "trait": "ลักษณะ (เฉพาะ, คุณสมบัติเด่น)"
    }
  },
  {
    thai: "ชักจูง / เกลี้ยกล่อม",
    answers: ["persuade", "convince", "induce", "urge", "entice", "tempt", "lure"],
    details: {
      "persuade": "ชักจูง, เกลี้ยกล่อม (ทำให้ยอมทำตาม)",
      "convince": "โน้มน้าว (ให้เชื่อด้วยเหตุผล)",
      "induce": "ชักนำ, ชักจูง (โน้มน้าวให้ทำ, อาจไม่ใช่เหตุผล)",
      "urge": "กระตุ้น, เรียกร้อง (ผลักดันอย่างแรง)",
      "entice": "ล่อใจ (ล่อด้วยสิ่งที่อยากได้)",
      "tempt": "ล่อใจ (ไปในทางไม่ดี, ให้อยากทำสิ่งที่ไม่ควร)",
      "lure": "ล่อลวง (มักใช้กับเหยื่อ, ทางไม่ดี)"
    }
  },
  {
    thai: "ปรากฏการณ์ / เหตุการณ์",
    answers: ["phenomenon", "circumstance", "incident", "happening", "occurrence"],
    details: {
      "phenomenon": "ปรากฏการณ์ (สิ่งที่เกิดขึ้นและสังเกตได้)",
      "circumstance": "สถานการณ์แวดล้อม, เหตุการณ์, กรณี",
      "incident": "เหตุการณ์ (ที่เกิดขึ้น, มักไม่คาดคิด/ไม่ดี)",
      "happening": "เหตุการณ์ (ที่เกิดขึ้น, ทั่วไป)",
      "occurrence": "เหตุการณ์ (ที่เกิดขึ้น, คำทางการ)"
    }
  },
  {
    thai: "ใช้ได้จริง / มีประสิทธิภาพ",
    answers: ["practical", "capable", "competent", "convenient", "efficient", "functional"],
    details: {
      "practical": "เป็นประโยชน์, ใช้ได้จริง, เกี่ยวกับการปฏิบัติ",
      "capable": "สามารถ (มีความสามารถที่จะทำ)",
      "competent": "มีความสามารถ (ทำงานได้ดี)",
      "convenient": "สะดวกสบาย",
      "efficient": "มีประสิทธิภาพ (ไม่เสียเวลา/ทรัพยากร)",
      "functional": "ใช้งานได้ (ใช้งานได้จริง, ไม่เน้นสวยงาม)"
    }
  },
  {
    thai: "อนุรักษ์ / รักษาไว้",
    answers: ["preserve", "conserve", "maintain", "perpetuate", "sustain"],
    details: {
      "preserve": "อนุรักษ์ (รักษาไว้ไม่ให้เสียหาย), ถนอมอาหาร, สงวน",
      "conserve": "สงวน, อนุรักษ์ (ใช้ทรัพยากรอย่างระวัง)",
      "maintain": "บำรุงรักษา (รักษาสภาพเดิม)",
      "perpetuate": "ทำให้คงอยู่ตลอดไป (มักใช้กับสิ่งไม่ดี)",
      "sustain": "ประคองไว้, รักษาไว้ (ให้ดำเนินต่อไปได้)"
    }
  },
  {
    thai: "หลัก / สำคัญที่สุด",
    answers: ["principal", "chief", "dominant", "fundamental", "predominant"],
    details: {
      "principal": "สำคัญที่สุด, หลัก; (n) ครูใหญ่, เงินต้น",
      "chief": "หลัก, ผู้นำ, หัวหน้า",
      "dominant": "ที่มีอำนาจเหนือ, ที่เด่นที่สุด",
      "fundamental": "พื้นฐาน, สำคัญที่สุด",
      "predominant": "ที่โดดเด่น, ที่มีอิทธิพล (มีจำนวน/อำนาจมากที่สุด)"
    }
  },
  {
    thai: "หลักการ / กฎ",
    answers: ["principle", "regulation", "discipline", "assumption", "doctrine"],
    details: {
      "principle": "หลักการ, กฎ, ทฤษฎี, ศีลธรรม",
      "regulation": "กฎระเบียบ, ข้อบังคับ",
      "discipline": "วินัย, กฎ, สาขาวิชา; (v) ลงโทษ, ฝึกฝน",
      "assumption": "ข้อสันนิษฐาน (สิ่งที่ทึกทักว่าเป็นจริง)",
      "doctrine": "หลักคำสอน, ลัทธิ (ทางศาสนา, การเมือง)"
    }
  },
  {
    thai: "กำไร / ผลประโยชน์",
    answers: ["profit", "benefit", "advantage", "interest", "revenue", "gain", "surplus"],
    details: {
      "profit": "กำไร, ได้กำไร (ผลประโยชน์ทางการเงิน)",
      "benefit": "ผลประโยชน์ (สิ่งดีๆ ที่ได้รับ)",
      "advantage": "ข้อได้เปรียบ",
      "interest": "ดอกเบี้ย, ผลประโยชน์, ความสนใจ",
      "revenue": "รายได้ (ยอดขายรวมก่อนหักค่าใช้จ่าย)",
      "gain": "ผลกำไร, สิ่งที่ได้มา; (v) ได้รับเพิ่ม",
      "surplus": "ส่วนเกิน, เงินส่วนเกิน, ที่เกินดุล"
    }
  },
  {
    thai: "ห้าม / ขัดขวาง",
    answers: ["prohibit", "forbid", "inhibit", "prevent", "restrict", "hinder", "impede"],
    details: {
      "prohibit": "ห้าม, ขัดขวาง (สั่งห้ามอย่างเป็นทางการ)",
      "forbid": "ห้าม (ทั่วไป)",
      "inhibit": "ยับยั้ง (จากภายใน, ทำให้ไม่กล้าทำ)",
      "prevent": "ป้องกัน (ไม่ให้เกิดขึ้น)",
      "restrict": "จำกัด (ขอบเขต, ปริมาณ)",
      "hinder": "ขัดขวาง (ทำให้ล่าช้า)",
      "impede": "กีดขวาง (ความก้าวหน้า, คำทางการ)"
    }
  },

// SET 14: กลุ่มที่ 261-280
  {
    thai: "โดดเด่น / มีชื่อเสียง",
    answers: ["prominent", "evident", "notable", "outstanding", "distinguished"],
    details: {
      "prominent": "โดดเด่น, มีชื่อเสียง (สังเกตง่าย, เป็นที่รู้จัก)",
      "evident": "ชัดแจ้ง (ชัดเจนโดยมีหลักฐาน)",
      "notable": "น่าสังเกต, มีชื่อเสียง (ควรค่าแก่การกล่าวถึง)",
      "outstanding": "โดดเด่น (ยอดเยี่ยมกว่าคนอื่น)",
      "distinguished": "โดดเด่น, มีชื่อเสียง (น่าเคารพนับถือ)"
    }
  },
  {
    thai: "ถูกต้อง / เหมาะสม / มีเหตุผล",
    answers: ["proper", "suitable", "appropriate", "sensible", "rational", "valid"],
    details: {
      "proper": "ถูกต้อง, เหมาะสม (ตามกฎระเบียบ, ธรรมเนียม, กาลเทศะ)",
      "suitable": "เหมาะสม (เข้ากันได้ดีกับสถานการณ์, วัตถุประสงค์)",
      "appropriate": "เหมาะสม (ทั่วไป)",
      "sensible": "มีเหตุผล (ทางปฏิบัติ, ใช้ได้จริง)",
      "rational": "มีเหตุผล (ไม่ใช้อารมณ์)",
      "valid": "(เหตุผล) สมเหตุสมผล, (ตั๋ว/เอกสาร) ยังไม่หมดอายุ, ใช้การได้"
    }
  },
  {
    thai: "เสนอ / แนะนำ",
    answers: ["propose", "offer", "recommend", "suggest", "submit", "put forward"],
    details: {
      "propose": "เสนอแนะ (แผน, ความคิด), สู่ขอ (ขอแต่งงาน)",
      "offer": "เสนอ (ให้), ข้อเสนอ",
      "recommend": "แนะนำ (สิ่งที่คิดว่าดี), เสนอชื่อ",
      "suggest": "แนะนำ, เสนอแนะ (ความคิด, แผน, ทั่วไป)",
      "submit": "เสนอ (เอกสาร), ยอม (จำนน)",
      "put forward": "เสนอ (ความคิด, ชื่อเพื่อให้พิจารณา)"
    }
  },
  {
    thai: "มั่งคั่ง / ร่ำรวย",
    answers: ["prosperous", "rich", "affluent", "wealthy", "well-to-do", "well-heeled", "well-off"],
    details: {
      "prosperous": "มั่งคั่ง, ร่ำรวย, เจริญรุ่งเรือง",
      "rich": "รวย",
      "affluent": "มั่งคั่ง (มีเงินและทรัพย์สินมาก, คำทางการ)",
      "wealthy": "ร่ำรวย (คล้าย affluent)",
      "well-to-do": "มีฐานะดี (มีเงินพอใช้สุขสบาย)",
      "well-heeled": "ร่ำรวย (ภาษาไม่ทางการ)",
      "well-off": "มีฐานะดี (คล้าย well-to-do)"
    }
  },
  {
    thai: "ตรงต่อเวลา",
    answers: ["punctual", "prompt", "on time", "on the dot"],
    details: {
      "punctual": "ตรงต่อเวลา (มา/ทำตามเวลาที่กำหนด)",
      "prompt": "ตรงเวลา, ทันที; (v) กระตุ้น",
      "on time": "ตรงเวลา",
      "on the dot": "ตรงเวลาเป๊ะ (สำนวน)"
    }
  },
  {
    thai: "คุณสมบัติ / คุณวุฒิ",
    answers: ["qualification", "ability", "capacity", "certification", "competence", "eligibility", "suitability"],
    details: {
      "qualification": "คุณวุฒิ, คุณสมบัติ (ที่จำเป็นสำหรับงาน)",
      "ability": "ความสามารถ",
      "capacity": "ศักยภาพ, ความจุ",
      "certification": "ใบรับรอง (เอกสารรับรองคุณสมบัติ)",
      "competence": "ความสามารถ (ในการทำงานได้ดี)",
      "eligibility": "การมีคุณสมบัติเหมาะสม (ตามเกณฑ์)",
      "suitability": "ความเหมาะสม (กับงาน, สถานการณ์)"
    }
  },
  {
    thai: "แนะนำ / สนับสนุน",
    answers: ["recommend", "advise", "advocate", "counsel", "suggest"],
    details: {
      "recommend": "แนะนำ, รับรอง (เสนอสิ่งที่คิดว่าดี, คนที่เหมาะสม)",
      "advise": "แนะนำ, ให้คำปรึกษา (ว่าควรทำอะไร)",
      "advocate": "สนับสนุน (แนวคิด, นโยบายอย่างแข็งขัน)",
      "counsel": "ให้คำปรึกษา (เรื่องส่วนตัว, กฎหมาย); (n) ที่ปรึกษา",
      "suggest": "แนะนำ, เสนอแนะ (ความคิด)"
    }
  },
  {
    thai: "ฟื้นตัว / ได้คืน",
    answers: ["recover", "get back", "heal", "regain", "restore", "retrieve", "recuperate"],
    details: {
      "recover": "ฟื้นไข้, ฟื้นตัว (จากป่วย, เศรษฐกิจตกต่ำ), ได้คืน",
      "get back": "ได้คืน (ของที่เสียไป)",
      "heal": "(แผล) สมาน, รักษา, เยียวยา (จิตใจ)",
      "regain": "ได้คืนมา (สิ่งที่เคยเสียไป เช่น สติ, การควบคุม)",
      "restore": "ฟื้นฟู (ให้กลับสู่สภาพเดิม), บูรณะ",
      "retrieve": "เอากลับคืนมา (ของที่หาย/ทิ้งไว้, กู้ข้อมูล)",
      "recuperate": "ฟื้นไข้, พักฟื้น (หลังป่วย/บาดเจ็บ, คำทางการ)"
    }
  },
  {
    thai: "ลดลง",
    answers: ["reduce", "decrease", "lessen", "diminish", "dwindle", "abate"],
    details: {
      "reduce": "ลดลง (ปริมาณ, ขนาด, ราคา)",
      "decrease": "ลดลง (ทั่วไป)",
      "lessen": "ทำให้น้อยลง, บรรเทา (ความรุนแรง, ปริมาณ)",
      "diminish": "ลดลง (ขนาด, ความสำคัญ, คุณค่า)",
      "dwindle": "ค่อยๆ ลดน้อยลง (จนเหลือน้อย)",
      "abate": "ลดน้อยลง, บรรเทาลง (ความรุนแรง เช่น พายุ)"
    }
  },
  {
    thai: "สะท้อน / ใคร่ครวญ",
    answers: ["reflect", "echo", "mirror", "contemplate", "ponder"],
    details: {
      "reflect": "สะท้อน (ภาพ, แสง, ความคิด), คิดตรึกตรอง",
      "echo": "สะท้อน (เสียง), กล่าวซ้ำ, เสียงสะท้อน",
      "mirror": "สะท้อน (เหมือนกระจก), เลียนแบบ; (n) กระจก",
      "contemplate": "ใคร่ครวญ (คิดพิจารณาอย่างรอบคอบ, ลึกซึ้ง)",
      "ponder": "ครุ่นคิด (คิดอย่างหนักและนาน)"
    }
  },
  {
    thai: "ปฏิรูป / แก้ไข",
    answers: ["reform", "change", "reconstruct", "rectify", "revolutionize"],
    details: {
      "reform": "การแก้ไข, ปฏิรูป (เปลี่ยนแปลงให้ดีขึ้น)",
      "change": "เปลี่ยนแปลง",
      "reconstruct": "สร้างขึ้นใหม่ (หลังจากถูกทำลาย), ประกอบใหม่",
      "rectify": "แก้ไขให้ถูกต้อง (ข้อผิดพลาด, คำทางการ)",
      "revolutionize": "ปฏิวัติ (เปลี่ยนแปลงอย่างสิ้นเชิง)"
    }
  },
  {
    thai: "เกี่ยวข้อง",
    answers: ["relevant", "applicable", "connected", "linked", "pertinent", "related"],
    details: {
      "relevant": "เกี่ยวข้อง, สัมพันธ์กัน (ตรงกับประเด็น)",
      "applicable": "ที่นำไปใช้ได้, ที่เกี่ยวข้อง (ปรับใช้ได้กับสถานการณ์นั้น)",
      "connected": "ที่เชื่อมโยงกัน",
      "linked": "ที่เชื่อมโยงกัน",
      "pertinent": "เกี่ยวข้องโดยตรง (กับประเด็นที่พูดถึง, คำทางการ)",
      "related": "ที่เกี่ยวข้อง, ที่เป็นญาติกัน"
    }
  },
  {
    thai: "ไม่เต็มใจ / ลังเล",
    answers: ["reluctant", "hesitant", "unwilling", "unenthusiastic", "loath"],
    details: {
      "reluctant": "ไม่เต็มใจ, ไม่ยินยอม, ลังเล (ไม่อยากทำ)",
      "hesitant": "ลังเล (ไม่แน่ใจ)",
      "unwilling": "ไม่เต็มใจ (ทั่วไป)",
      "unenthusiastic": "ไม่กระตือรือร้น (ขาดความสนใจ)",
      "loath": "ไม่เต็มใจ (อย่างยิ่ง, รังเกียจที่จะทำ)"
    }
  },
  {
    thai: "น่าทึ่ง / โดดเด่น",
    answers: ["remarkable", "amazing", "astonishing", "distinguished", "extraordinary", "impressive"],
    details: {
      "remarkable": "น่าทึ่ง, โดดเด่น (น่าสังเกต, ไม่ธรรมดา)",
      "amazing": "น่าทึ่ง, น่าประหลาดใจ",
      "astonishing": "น่าประหลาดใจ (อย่างมาก)",
      "distinguished": "โดดเด่น, มีชื่อเสียง (น่าเคารพนับถือ)",
      "extraordinary": "พิเศษ, ไม่ธรรมดา (เหนือกว่าปกติ)",
      "impressive": "น่าประทับใจ (ทำให้ทึ่ง, ชื่นชม)"
    }
  },
  {
    thai: "เป็นตัวแทน / แสดงถึง",
    answers: ["represent", "stand for", "symbolize", "characterize", "depict", "portray", "illustrate"],
    details: {
      "represent": "เป็นตัวแทน, แสดงถึง, หมายถึง, เป็นสัญลักษณ์ของ",
      "stand for": "เป็นตัวแทนของ, หมายถึง (อักษรย่อ, อุดมการณ์)",
      "symbolize": "เป็นสัญลักษณ์ของ",
      "characterize": "แสดงลักษณะ, เป็นลักษณะเด่นของ",
      "depict": "พรรณนา, วาดภาพ (แสดงให้เห็นภาพ)",
      "portray": "แสดงภาพ, แสดง (บทบาท)",
      "illustrate": "แสดงให้เห็นภาพประกอบ, ยกตัวอย่าง"
    }
  },
  {
    thai: "เปิดเผย",
    answers: ["reveal", "disclose", "divulge", "exhibit", "uncover", "unveil"],
    details: {
      "reveal": "เปิดเผย, แสดงให้เห็น (สิ่งที่ซ่อนไว้)",
      "disclose": "เปิดเผย (ข้อมูลที่เป็นความลับ)",
      "divulge": "เปิดเผย (ความลับ, มักเรื่องส่วนตัว)",
      "exhibit": "จัดแสดง (นิทรรศการ), แสดง (อาการ)",
      "uncover": "เปิดโปง (ค้นพบ, เปิดโปงสิ่งที่ซ่อนไว้)",
      "unveil": "เปิดผ้าคลุม, เปิดเผย (เปิดตัวครั้งแรก)"
    }
  },
  {
    thai: "น่าหัวเราะ / ไร้สาระ",
    answers: ["ridiculous", "absurd", "comical", "hilarious"],
    details: {
      "ridiculous": "น่าหัวเราะเยาะ, ไร้สาระ (เหลวไหล, ไม่สมเหตุสมผล)",
      "absurd": "ไร้สาระ, น่าขัน (ไร้เหตุผลสิ้นเชิง)",
      "comical": "ตลกขบขัน",
      "hilarious": "ตลกมาก (ฮา)"
    }
  },
  {
    thai: "สำคัญ / มีนัยสำคัญ",
    answers: ["significant", "considerable", "crucial", "essential", "important", "influential", "vital"],
    details: {
      "significant": "สำคัญ, มีนัยสำคัญ (มีความหมาย, ส่งผลกระทบ, มีจำนวนมาก)",
      "considerable": "มากมาย, สำคัญ (สังเกตเห็นได้)",
      "crucial": "สำคัญมาก (ชี้ขาด)",
      "essential": "จำเป็นอย่างยิ่ง (ขาดไม่ได้)",
      "important": "สำคัญ (ทั่วไป)",
      "influential": "มีอิทธิพล (สามารถชักจูง)",
      "vital": "สำคัญอย่างยิ่ง (ต่อชีวิต, ความสำเร็จ)"
    }
  },
  {
    thai: "ช่ำชอง / ซับซ้อน / มีรสนิยม",
    answers: ["sophisticated", "elegant", "fashionable", "refined", "stylish", "advanced", "complicated"],
    details: {
      "sophisticated": "ช่ำชอง, มีรสนิยมสูง, ซับซ้อน (เทคโนโลยี, ระบบ)",
      "elegant": "สง่างาม (เรียบหรู, มีรสนิยม)",
      "fashionable": "ทันสมัย (ตามสมัยนิยม)",
      "refined": "ประณีต, ขัดเกลา (มีมารยาทดี, มีรสนิยมสูง)",
      "stylish": "มีสไตล์ (ดูดี, มีรสนิยม)",
      "advanced": "ก้าวหน้า (พัฒนาไปไกล)",
      "complicated": "ซับซ้อน (เข้าใจยาก, มีหลายส่วน)"
    }
  },
  {
    thai: "กระตุ้น / เร้าใจ",
    answers: ["stimulate", "activate", "arouse", "inspire", "motivate", "provoke"],
    details: {
      "stimulate": "กระตุ้น, เร้าใจ (ทำให้เกิดการพัฒนา, ความสนใจ)",
      "activate": "กระตุ้นให้ทำงาน, เปิดใช้งาน",
      "arouse": "ปลุกเร้า (อารมณ์, ความรู้สึก)",
      "inspire": "สร้างแรงบันดาลใจ (เชิงบวก)",
      "motivate": "กระตุ้น, จูงใจ (สร้างแรงผลักดัน)",
      "provoke": "ยั่วยุ, กระตุ้น (ให้เกิดปฏิกริยา, มักเชิงลบ)"
    }
  },

// SET 15: กลุ่มที่ 281-297
  {
    thai: "แทนที่ / สิ่งทดแทน",
    answers: ["substitute", "replace", "take the place of"],
    details: {
      "substitute": "ตัวแทน, แทนที่, สิ่งทดแทน",
      "replace": "แทนที่ (เอาสิ่งหนึ่งมาแทนอีกสิ่งหนึ่ง)",
      "take the place of": "แทนที่ (เข้าไปแทนที่)"
    }
  },
  {
    thai: "เพียงพอ",
    answers: ["sufficient", "enough", "adequate", "satisfactory"],
    details: {
      "sufficient": "พอเพียง (เพียงพอต่อความต้องการ, คำทางการ)",
      "enough": "เพียงพอ (ทั่วไป)",
      "adequate": "เพียงพอ (ตามมาตรฐาน, ยอมรับได้)",
      "satisfactory": "น่าพอใจ (เพียงพอในระดับที่ยอมรับได้)"
    }
  },
  {
    thai: "อาการ / สัญญาณ",
    answers: ["symptom", "feature", "indication", "sign", "warning"],
    details: {
      "symptom": "อาการ (ของโรค), สัญญาณ (ของปัญหา)",
      "feature": "ลักษณะเด่น, ส่วนประกอบสำคัญ; (v) มีเป็นส่วนสำคัญ",
      "indication": "สิ่งบ่งชี้, สัญญาณ",
      "sign": "สัญญาณ, อาการ (ทางการแพทย์), เครื่องหมาย; (v) ลงชื่อ",
      "warning": "คำเตือน, สัญญาณเตือน"
    }
  },
  {
    thai: "ชั่วคราว",
    answers: ["temporary", "passing", "provisional", "brief", "impermanent", "momentary", "short-term"],
    details: {
      "temporary": "ชั่วคราว (ไม่ถาวร)",
      "passing": "ที่ผ่านไป, ชั่วครู่; (n) การผ่านไป, การเสียชีวิต",
      "provisional": "ชั่วคราว (รอการยืนยัน, ใช้ไปก่อน)",
      "brief": "สั้นๆ (ใช้เวลาน้อย)",
      "impermanent": "ไม่ถาวร",
      "momentary": "ชั่วขณะ, ชั่วครู่เดียว",
      "short-term": "ระยะสั้น"
    }
  },
  {
    thai: "แนวโน้ม",
    answers: ["tendency", "inclination", "leaning", "liability", "proneness", "trend", "disposition"],
    details: {
      "tendency": "แนวโน้ม (ความโน้มเอียงที่จะเกิด/ทำบางสิ่ง)",
      "inclination": "ความโน้มเอียง (ตามธรรมชาติ, ความชอบ)",
      "leaning": "ความโน้มเอียง (ทางความคิด, ความชอบ)",
      "liability": "แนวโน้ม (ที่จะเกิดสิ่งไม่ดี), หนี้สิน, ความรับผิดชอบ (ตามกฎหมาย)",
      "proneness": "แนวโน้ม (ที่จะเกิดสิ่งไม่ดี)",
      "trend": "แนวโน้ม, กระแส (ทิศทางการเปลี่ยนแปลง, ความนิยม)",
      "disposition": "อารมณ์, นิสัย (พื้นฐานที่ติดตัวมา)"
    }
  },
  {
    thai: "ความตึงเครียด",
    answers: ["tension", "stress", "tightness", "anxiety", "nervousness", "pressure", "unease"],
    details: {
      "tension": "ความตึงเครียด (ทางอารมณ์, กล้ามเนื้อ, สถานการณ์)",
      "stress": "ความเครียด (แรงกดดันทางจิตใจ/ร่างกาย)",
      "tightness": "ความแน่น, ความตึง (ความรู้สึกดึง, แน่น)",
      "anxiety": "ความวิตกกังวล (ความกลัวเกี่ยวกับอนาคต)",
      "nervousness": "ความประหม่า, ความกังวล (ก่อนเหตุการณ์สำคัญ)",
      "pressure": "ความกดดัน (จากภายนอก), แรงดัน",
      "unease": "ความไม่สบายใจ, ความอึดอัด"
    }
  },
  {
    thai: "ยุติ / สิ้นสุด",
    answers: ["terminate", "cease", "discontinue", "bring/come to an end"],
    details: {
      "terminate": "ยุติ, ทำให้สิ้นสุด (สัญญา, การจ้างงาน, การตั้งครรภ์)",
      "cease": "หยุด (การกระทำ, สภาพ, คำทางการ)",
      "discontinue": "หยุด (ผลิต, ให้บริการ, เลิกทำ)",
      "bring/come to an end": "ทำให้สิ้นสุดลง / สิ้นสุดลง (สำนวน)"
    }
  },
  {
    thai: "ข่มขู่ / คุกคาม",
    answers: ["threaten", "menace", "intimidate", "bully", "terrify", "terrorize", "pressurize"],
    details: {
      "threaten": "ข่มขู่, คุกคาม (ทำให้กลัวว่าจะเกิดอันตราย)",
      "menace": "คุกคาม, ภัยคุกคาม (อันตราย)",
      "intimidate": "ข่มขู่ (ให้กลัวเพื่อให้ยอมทำตาม)",
      "bully": "รังแก, อันธพาล (ใช้กำลัง/อำนาจรังแกผู้อ่อนแอ)",
      "terrify": "ทำให้กลัวมาก (หวาดกลัวอย่างรุนแรง)",
      "terrorize": "ทำให้หวาดกลัว (ด้วยความรุนแรง, เช่น ผู้ก่อการร้าย)",
      "pressurize": "กดดัน (ใช้แรงกดดันบังคับให้ทำ)"
    }
  },
  {
    thai: "อดทน",
    answers: ["tolerate", "bear", "stand", "resist", "endure", "put up with"],
    details: {
      "tolerate": "อดทน (ต่อสิ่งที่ไม่ชอบโดยไม่แสดงออก), ยอมรับ (ความแตกต่าง)",
      "bear": "ทน (ความเจ็บปวด, สถานการณ์ยากลำบาก), รับภาระ; (n) หมี",
      "stand": "ทน (ภาษาพูด), ยืน, แท่น",
      "resist": "ต้านทาน (ต่อต้าน, ไม่ยอม)",
      "endure": "ทนทาน, อดทน (ต่อความยากลำบากนานๆ)",
      "put up with": "อดทนกับ (สิ่งที่น่ารำคาญโดยไม่บ่น, สำนวน)"
    }
  },
  {
    thai: "ทรมาน / ทุกข์ทรมาน",
    answers: ["torture", "agony", "misery", "suffering", "torment"],
    details: {
      "torture": "ทรมาน (ทำให้เจ็บปวดอย่างรุนแรง)",
      "agony": "ความเจ็บปวดทรมาน (รุนแรงทั้งกาย/ใจ)",
      "misery": "ความทุกข์ยาก (ความทุกข์, ไม่มีความสุขอย่างมาก)",
      "suffering": "ความทุกข์ทรมาน (ความเจ็บปวด, ความทุกข์, ทั่วไป)",
      "torment": "ความทุกข์ทรมาน (ทางจิตใจ), การรบกวนอย่างหนัก"
    }
  },
  {
    thai: "ประเพณี / ธรรมเนียม",
    answers: ["tradition", "convention", "custom", "folklore"],
    details: {
      "tradition": "ธรรมเนียม, ประเพณี (สิ่งที่สืบทอดกันมา)",
      "convention": "ธรรมเนียมปฏิบัติ (วิธีที่คนส่วนใหญ่ยอมรับ), การประชุมใหญ่",
      "custom": "ประเพณี, กิจวัตร (สิ่งที่ทำสืบต่อกันมา/ทำเป็นประจำ), ศุลกากร",
      "folklore": "คติชาวบ้าน, ตำนานพื้นบ้าน (เรื่องเล่า, ความเชื่อ)"
    }
  },
  {
    thai: "บุกรุก / ล่วงล้ำ",
    answers: ["trespass", "invade", "intrude", "encroach"],
    details: {
      "trespass": "บุกรุก, ล่วงล้ำ (เข้าไปในที่ส่วนบุคคลโดยไม่ได้รับอนุญาต)",
      "invade": "บุกรุก (ประเทศด้วยกำลังทหาร), ล่วงล้ำ (ความเป็นส่วนตัว)",
      "intrude": "บุกรุก, สอดแทรก (เข้าไปในที่ไม่ควร, ขัดจังหวะ)",
      "encroach": "ล่วงล้ำ, เบียดเบียน (ค่อยๆ ล้ำเข้าไปในเขตแดน/สิทธิผู้อื่น)"
    }
  },
  {
    thai: "ในที่สุด / ท้ายที่สุด",
    answers: ["ultimately", "finally", "eventually", "lastly", "at last"],
    details: {
      "ultimately": "ในที่สุด, ท้ายที่สุด (ผลลัพธ์สุดท้าย, ประเด็นสำคัญสุด)",
      "finally": "ในที่สุด (หลังรอคอยนาน, ลำดับสุดท้าย)",
      "eventually": "ในท้ายที่สุด (หลังจากเวลาผ่านไประยะหนึ่ง)",
      "lastly": "สุดท้ายนี้ (ลำดับสุดท้ายในการพูด/เขียน)",
      "at last": "ในที่สุด (หลังรอคอย)"
    }
  },
  {
    thai: "ตรวจสอบ / พิสูจน์",
    answers: ["verify", "affirm", "ascertain", "authenticate", "prove", "validate"],
    details: {
      "verify": "พิสูจน์ว่าเป็นจริง, ตรวจสอบความถูกต้อง (ยืนยันความถูกต้อง)",
      "affirm": "ยืนยัน (อย่างหนักแน่น, ความจริง, คำตัดสิน)",
      "ascertain": "สืบให้แน่ใจ, ตรวจสอบให้แน่ใจ (ค้นหาจนแน่ใจ, คำทางการ)",
      "authenticate": "รับรองว่าเป็นของแท้ (พิสูจน์ว่าเป็นของจริง)",
      "prove": "พิสูจน์ (แสดงหลักฐานว่าเป็นจริง)",
      "validate": "ตรวจสอบความถูกต้อง, ทำให้มีผล (ตามเกณฑ์, ทำให้ใช้การได้)"
    }
  },
  {
    thai: "แข็งแรง / กระฉับกระเฉง",
    answers: ["vigorous", "active", "alive", "dynamic", "energetic", "lively", "strenuous"],
    details: {
      "vigorous": "กระฉับกระเฉง, แข็งแรง (เต็มไปด้วยพลังงาน)",
      "active": "กระตือรือร้น, กระฉับกระเฉง",
      "alive": "มีชีวิตชีวา, ยังมีชีวิตอยู่",
      "dynamic": "มีพลัง, คล่องแคล่ว (เต็มไปด้วยพลังงาน, ความคิดริเริ่ม)",
      "energetic": "มีพลัง (มีพลังงานสูง)",
      "lively": "ร่าเริง, มีชีวิตชีวา",
      "strenuous": "ที่ต้องใช้กำลังมาก (ออกแรงมาก)"
    }
  },
  {
    thai: "มองเห็นได้ / ชัดเจน",
    answers: ["visible", "apparent", "conspicuous", "evident", "noticeable"],
    details: {
      "visible": "มองเห็นได้ (สามารถเห็นได้ด้วยตา)",
      "apparent": "เห็นได้ชัด (จากที่ปรากฏ), ดูเหมือนว่า",
      "conspicuous": "เห็นได้ชัด, โดดเด่น (เด่นจนสังเกตง่าย)",
      "evident": "ชัดแจ้ง, ประจักษ์ (ชัดเจนโดยมีหลักฐาน)",
      "noticeable": "สังเกตเห็นได้ชัด (สังเกตง่าย)"
    }
  },
  {
    thai: "เต็มใจ / สมัครใจ",
    answers: ["willing", "eager", "enthusiastic", "agreeable", "cooperative"],
    details: {
      "willing": "เต็มใจ, สมัครใจ (พร้อมที่จะทำ)",
      "eager": "กระตือรือร้น (อยากทำมากๆ)",
      "enthusiastic": "กระตือรือร้น (มีความสนใจและพลังงาน)",
      "agreeable": "ที่เห็นด้วย, ที่น่าพอใจ, ที่ยอมทำตาม",
      "cooperative": "ที่ให้ความร่วมมือ (พร้อมทำงานร่วมกับผู้อื่น)"
    }
  }
];