/* ==========================================================================
   4613240 Software Engineering — Bilingual (TH/EN) & Interactive Logic
   Based strictly on TQF3 (มคอ.3) Semester 1/2569, Songkhla Rajabhat University
   ========================================================================== */

const CONTENT = {
  th: {
    pageTitle: '4613240 วิศวกรรมซอฟต์แวร์ (Software Engineering) | มหาวิทยาลัยราชภัฏสงขลา',
    brandTitle: 'วิศวกรรมซอฟต์แวร์',
    navAttendance: 'เช็คชื่อเข้าเรียน',
    navDeadlines: 'กำหนดส่งงาน',
    navTutor: 'Tutor',
    navOverview: 'ภาพรวม',
    navOutcomes: 'ผลการเรียนรู้',
    navSyllabus: 'แผนการสอน',
    navChapters: 'เนื้อหาแต่ละบท',
    navInteractive: 'Interactive Lab',
    navAssessment: 'การประเมินผล',
    navResources: 'เครื่องมือและเอกสาร',
    navEvaluation: 'ประเมินการสอน',
    navContact: 'ติดต่อผู้สอน',
    evalTag: 'แบบประเมินการสอน • มาตรฐาน มรภ.สงขลา',
    evalTitle: '⭐ แบบประเมินการสอนของอาจารย์โดยนักศึกษา',
    evalSubtitle: 'ประเมินตนเองของนักศึกษา (12 ข้อ), ประเมินผู้สอน (14 ข้อ), และสิ่งสนับสนุนการเรียนการสอน (8 ข้อ) ระดับ 1–5 พร้อมบันทึก Log การเข้าประเมิน',
    navAdmin: '🔐 หลังบ้านอาจารย์',
    studentAuthBtn: '👤 ลงทะเบียน / เข้าสู่ระบบ',
    stuModalTitle: 'ลงทะเบียน / เข้าสู่ระบบนักศึกษา',
    stuTabRegister: '📝 ลงทะเบียนใหม่',
    stuTabLogin: '🔐 เข้าสู่ระบบ',
    stuCodeLbl: 'รหัสนักศึกษา *',
    stuNameLbl: 'ชื่อ-นามสกุล *',
    stuSecLbl: 'หมู่เรียน',
    stuEmailLbl: 'อีเมล *',
    stuPassLbl: 'ตั้งรหัสผ่าน (อย่างน้อย 6 ตัวอักษร) *',
    stuRegSubmit: '📝 ยืนยันการลงทะเบียน',
    stuLoginIdLbl: 'รหัสนักศึกษา หรือ อีเมล',
    stuPassShortLbl: 'รหัสผ่าน',
    stuLoginSubmit: '🔐 เข้าสู่ระบบนักศึกษา',
    stuLogoutBtn: 'ออกจากระบบนักศึกษา',
    templateBtn: 'ธีม',
    templateMenuTitle: 'เลือก Template เว็บไซต์',
    tplGamified: '🎮 Modern Gamified Classroom',
    tplSky: 'ฟ้า-ขาว (Sky Clean)',
    tplTech: 'เทค-ครามเข้ม (Modern Tech)',
    tplEmerald: 'เขียว-มรกต (Emerald)',
    tplSkru: 'น้ำเงิน-ทอง (SKRU Royal)',
    vis1Title: 'ช่วงครึ่งแรก (บทที่ 1–4): กระบวนการ Agile และการออกแบบซอฟต์แวร์',
    vis1Desc: 'วางแผน Sprint ใน Jira/Trello, ออกแบบโครงสร้างตามหลัก SOLID และประยุกต์ Design Patterns พร้อม Class Diagram',
    vis2Title: 'ช่วงครึ่งหลัง (บทที่ 5–8): การทดสอบ ประกันคุณภาพ และ CI/CD',
    vis2Desc: 'ทดสอบ API ด้วย Postman/Playwright, ตรวจคุณภาพตาม ISO/IEC 25010 & SonarQube และส่งมอบอัตโนมัติด้วย GitHub Actions',

    heroUniversity: 'สาขาวิชาวิทยาการคอมพิวเตอร์ • คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยราชภัฏสงขลา',
    heroTitle: 'วิศวกรรมซอฟต์แวร์',
    heroSubtitle: '4613240 Software Engineering',
    heroDesc:
      'เรียนรู้หลักการ กระบวนการ และเครื่องมือทางวิศวกรรมซอฟต์แวร์สมัยใหม่ ตั้งแต่การบริหารโครงการ Agile, การออกแบบด้วย SOLID และ Design Patterns, การทดสอบ, การประกันคุณภาพ ISO/IEC 25010, CI/CD ไปจนถึงการบูรณาการ AI-Assisted Development อย่างมีวิจารณญาณ',
    badgeCredits: '📚 3 หน่วยกิต (2-2-5)',
    badgeSemester: '📅 ภาคเรียนที่ 1/2569',
    badgeYear: '🎓 ชั้นปีที่ 3',
    badgeLocation: '🏛️ อาคาร 73',
    ctaAttendance: '✅ เช็คชื่อเข้าเรียน',
    ctaSyllabus: 'ดูแผนการสอน 17 สัปดาห์',
    ctaAssessment: 'เกณฑ์การประเมินและคำนวณเกรด',
    ctaQr: '📱 QR Code ห้องเรียน',
    attTag: 'ระบบเช็คชื่อเข้าเรียน • จิตพิสัย 10% (เกณฑ์เข้าเรียน ≥ 80%)',
    attTitle: 'เช็คชื่อเข้าเรียนรายวิชาวิศวกรรมซอฟต์แวร์',
    attSubtitle: 'เช็คชื่อด้วยรหัส PIN 6 หลักที่อาจารย์เปิดหน้าห้อง แจ้งลาเรียนออนไลน์ และตรวจสอบประวัติการเข้าเรียนได้ทันที',
    cdTag: 'ติดตามภาระงาน • นับถอยหลังแบบเรียลไทม์',
    cdTitle: 'การ์ดนับถอยหลังกำหนดส่งงานแต่ละงาน',
    cdSubtitle: 'ดูเวลาที่เหลือของใบงาน Lab โครงงาน และการสอบแบบเรียลไทม์ พร้อมติ๊กสถานะการส่งงานของตนเองได้ทันที',
    tutorTag: 'AI Tutor • Google Gemini 3.5 Flash Lite',
    tutorTitle: '🤖 Tutor — ผู้ช่วยติวเตอร์ถามตอบทุกเรื่อง',
    tutorSubtitle: 'ถาม-ตอบได้ทุกเรื่อง ทั้งเนื้อหารายวิชาวิศวกรรมซอฟต์แวร์ การเขียนโปรแกรม ออกแบบระบบ ทดสอบซอฟต์แวร์ และความรู้ทั่วไป',
    qrCardTitle: '📱 สแกน QR Code เข้าเว็บไซต์รายวิชา',
    qrZoomBtn: '🔍 ขยายฉายหน้าห้อง',
    qrDownloadBtn: '⬇️ ดาวน์โหลด QR',
    qrModalTitle: 'สแกนเพื่อเข้าสู่เว็บไซต์รายวิชา',
    qrModalSub: 'ใช้กล้องมือถือสแกนเพื่อเปิดแผนการสอน, Quiz, Flashcards และแชทบอท',
    rpProfileTitle: 'อาจารย์ผู้สอน',
    rpProfileSub: 'วิทยาการคอมพิวเตอร์ • มรภ.สงขลา',
    rpProgressTitle: 'ความคืบหน้าโดยรวม',
    rpDoneLabel: 'สำเร็จแล้ว',
    rpLegQuests: 'บทเรียน',
    rpLegQuiz: 'Quiz',
    rpLegLab: 'Cards/Poker',
    rpRemindersTitle: 'กำหนดการสำคัญ',
    rpRem1Title: 'สอบกลางภาค (20%)',
    rpRem1Meta: 'สัปดาห์ที่ 9 • บทที่ 1–4',
    rpRem2Title: 'นำเสนอโครงงานกลุ่ม',
    rpRem2Meta: 'สัปดาห์ที่ 16 • Peer + อาจารย์',
    rpRem3Title: 'สอบปลายภาค (20%)',
    rpRem3Meta: 'สัปดาห์ที่ 17 • ภาพรวมรายวิชา',
    rpRem4Title: 'ให้คำปรึกษาทางวิชาการ',
    rpRem4Meta: '2 ชม./สัปดาห์ • นัดทางอีเมล',

    quickInfoTitle: 'ข้อมูลรายวิชาตาม มคอ.3',
    metaCodeLabel: 'รหัสวิชา',
    metaProgramLabel: 'หลักสูตร',
    metaProgramVal: 'วท.บ. วิทยาการคอมพิวเตอร์',
    metaCategoryLabel: 'ประเภทวิชา',
    metaCategoryVal: 'วิชาเฉพาะบังคับ (เทคโนโลยีเพื่องานประยุกต์)',
    metaInstructorLabel: 'อาจารย์ผู้สอน',
    metaInstructorVal: 'ผศ.สารภี จุลแก้ว',
    metaPrereqLabel: 'วิชาบังคับก่อน',
    metaNone: 'ไม่มี',
    metaUpdatedLabel: 'ปรับปรุงล่าสุด',
    metaUpdatedVal: '22 มิถุนายน 2569 (หลักสูตร 2564)',

    overviewTag: 'หมวดที่ 2–3 • ภาพรวมรายวิชา',
    overviewTitle: 'คำอธิบายรายวิชาและจุดมุ่งหมาย',
    overviewSubtitle: 'ขอบเขตเนื้อหา จุดมุ่งหมายการเรียนรู้ และโครงสร้างชั่วโมงเรียนตลอดภาคการศึกษา',
    descHeading: 'คำอธิบายรายวิชา',
    courseDesc:
      'หลักของวิศวกรรมซอฟต์แวร์ เครื่องมือทางวิศวกรรมซอฟต์แวร์ การออกแบบและสร้างแบบจำลองซอฟต์แวร์ การวางแผนและเทคนิคการบริหารโครงการพัฒนาซอฟต์แวร์ วิศวกรรมซอฟต์แวร์เชิงวัตถุ การทดสอบซอฟต์แวร์ การทวนสอบและตรวจสอบความถูกต้องของซอฟต์แวร์ การบำรุงรักษาและการนำซอฟต์แวร์ไปใช้ การประเมินคุณภาพซอฟต์แวร์ และปฏิบัติการที่เกี่ยวข้อง',
    aimsHeading: 'จุดมุ่งหมายของรายวิชา',
    aimsLead: 'หลังเรียนจบวิชานี้แล้ว ผู้เรียนสามารถ:',
    courseAims: [
      'อธิบายเกี่ยวกับหลักการของวิศวกรรมซอฟต์แวร์ได้',
      'อธิบายหลักการออกแบบและสร้างแบบจำลองซอฟต์แวร์ การทดสอบซอฟต์แวร์ การตรวจสอบความถูกต้อง และการประเมินคุณภาพของซอฟต์แวร์ได้',
      'เลือกใช้เครื่องมือทางวิศวกรรมซอฟต์แวร์ได้อย่างเหมาะสม'
    ],
    devObjHeading: 'วัตถุประสงค์ในการพัฒนา/ปรับปรุงรายวิชา',
    devObjectives: [
      'เพื่อให้ผู้เรียนอธิบายหลักการพัฒนาซอฟต์แวร์ได้',
      'เพื่อให้ผู้เรียนอธิบายเทคนิคการจัดการและบริหารจัดการที่มีประสิทธิภาพได้',
      'เพื่อให้ผู้เรียนเลือกเทคนิคที่ใช้ในการพัฒนาและทดสอบซอฟต์แวร์ได้',
      'เพื่อให้ผู้เรียนเลือกเครื่องมือมาช่วยในกระบวนการของวิศวกรรมซอฟต์แวร์ได้'
    ],
    unitHoursTerm: 'ชั่วโมง / ภาคการศึกษา',
    unitHoursWeek: 'ชั่วโมง / สัปดาห์',
    statLecture: 'การบรรยาย',
    statLab: 'การฝึกปฏิบัติ (Lab)',
    statSelfStudy: 'การศึกษาด้วยตนเอง',
    statConsult: 'ให้คำปรึกษาทางวิชาการ',

    outcomesTag: 'หมวดที่ 4 • มาตรฐานผลการเรียนรู้',
    outcomesTitle: 'การพัฒนาผลการเรียนรู้ของนักศึกษา 5 ด้าน',
    outcomesSubtitle: 'เลือกดูความรับผิดชอบหลัก วิธีการสอน และวิธีการประเมินผลในแต่ละด้านตามกรอบมาตรฐานคุณวุฒิ',
    colResponsibility: 'ผลการเรียนรู้ที่พัฒนา (ความรับผิดชอบหลัก)',
    colTeaching: 'วิธีการสอน',
    colEvaluation: 'วิธีการประเมินผล',

    syllabusTag: 'หมวดที่ 5.1 • แผนการสอน',
    syllabusTitle: 'แผนการสอนรายสัปดาห์ (17 สัปดาห์)',
    syllabusSubtitle: 'ตารางภาพรวมการเรียนการสอนตลอดภาคการศึกษา พร้อมปุ่มเปิดดูเนื้อหา วิดีโอ เกม ใบงาน และแบบทดสอบของแต่ละบท',
    chaptersTag: 'บทเรียนรายบท • บทที่ 1–9',
    chaptersTitle: 'เนื้อหาและกิจกรรมการเรียนรู้แต่ละบท',
    chaptersSubtitle: 'เลือกบทเรียนที่ต้องการเพื่อศึกษาเรียงตามลำดับ 5 ขั้นตอน: 1. เนื้อหา → 2. วิดีโอ → 3. เกมประจำบท → 4. ใบงาน → 5. แบบทดสอบ',
    searchPlaceholder: 'ค้นหาบทเรียน, หัวข้อ, เครื่องมือ เช่น SOLID, Postman, Jira...',
    filterAll: 'ทั้งหมด (17 สัปดาห์)',
    filterAI: '✨ บทเรียนที่มี AI Lab',
    filterExam: '📝 สอบกลางภาค / ปลายภาค',
    expandAll: 'ขยายทั้งหมด',
    collapseAll: 'ย่อทั้งหมด',
    topicsLabel: 'หัวข้อเนื้อหา',
    labLabel: 'กิจกรรมฝึกปฏิบัติ (Lab / Workshop)',
    aiLabel: '✨ กิจกรรมบูรณาการ AI & การคิดวิเคราะห์',
    mediaLabel: 'สื่อและเครื่องมือที่ใช้',
    videoSectionLabel: '🎬 วิดีโอตัวอย่างและกรณีศึกษาการใช้งานเครื่องมือ',
    watchOnYoutube: 'เปิดดูบน YouTube ↗',
    hoursUnit: 'ชม.',
    emptySearch: 'ไม่พบหัวข้อที่ตรงกับคำค้นหา กรุณาลองคำค้นอื่น',

    assessmentTag: 'หมวดที่ 5.2 • การวัดและประเมินผล',
    assessmentTitle: 'สัดส่วนคะแนนและเกณฑ์การประเมินผล',
    assessmentSubtitle: 'รายละเอียดน้ำหนักคะแนนรวม 100% เกณฑ์ระดับคะแนน A–E และเครื่องมือทดลองคำนวณเกรดคาดการณ์',
    weightsHeading: 'สัดส่วนการวัดผล (รวม 100%)',
    gradingHeading: 'เกณฑ์การให้ระดับคะแนน',
    thScore: 'ช่วงคะแนน',
    thGrade: 'ระดับคะแนน',
    thMeaning: 'ความหมาย',
    thGpa: 'ค่าระดับ',
    calcHeading: '🧮 ทดลองคำนวณเกรดคาดการณ์ (Grade Simulator)',
    calcSubtitle: 'กรอกคะแนนที่ได้ในแต่ละส่วนเพื่อดูคะแนนรวมและเกรดคาดการณ์ตามเกณฑ์ มคอ.3',
    calcTotalLabel: 'คะแนนรวมและเกรดคาดการณ์',
    calcReset: 'รีเซ็ตค่าเริ่มต้น',

    resourcesTag: 'หมวดที่ 6 • ทรัพยากรการเรียนรู้',
    resourcesTitle: 'เครื่องมือที่ใช้ในรายวิชาและเอกสารอ้างอิง',
    resourcesSubtitle: 'ซอฟต์แวร์เครื่องมือสำหรับฝึกปฏิบัติในห้องเรียน ตำราหลัก หนังสืออ้างอิง และแหล่งเรียนรู้ออนไลน์',
    toolsHeading: '🛠️ เครื่องมือทางวิศวกรรมซอฟต์แวร์และ AI ที่ใช้ในวิชา',
    thaiRefsHeading: '📖 เอกสารหลักและตำราภาษาไทย',
    engRefsHeading: '🌐 ตำราภาษาอังกฤษและเอกสารออนไลน์',

    contactTag: 'ข้อมูลผู้สอนและการให้คำปรึกษา',
    contactTitle: 'อาจารย์ผู้รับผิดชอบรายวิชาและช่องทางติดต่อ',
    instructorRole: 'อาจารย์ผู้รับผิดชอบรายวิชาและอาจารย์ผู้สอน',
    instructorName: 'ผู้ช่วยศาสตราจารย์สารภี จุลแก้ว',
    instructorDept: 'สาขาวิชาวิทยาการคอมพิวเตอร์ คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยราชภัฏสงขลา',
    emailLabel: 'อีเมล:',
    roomLabel: 'สถานที่เรียน:',
    roomValue: 'อาคาร 73 คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยราชภัฏสงขลา',
    officeHoursLabel: 'เวลาให้คำปรึกษา:',
    officeHoursValue: '2 ชั่วโมงต่อสัปดาห์ (รายบุคคลหรือรายกลุ่มตามความต้องการ โดยนัดหมายผ่านทางอีเมลของอาจารย์)',
    channelHeading: 'ช่องทางส่งงานและสื่อสารในชั้นเรียน',
    channelDesc:
      'นักศึกษาสามารถติดตามสไลด์ประกอบการสอน ใบงาน Lab ประกาศสำคัญ และส่งงานประจำสัปดาห์ได้ผ่านทาง Google Classroom และติดต่อสอบถามเพิ่มเติมได้ทางอีเมล',
    btnEmail: 'ส่งอีเมลติดต่ออาจารย์',
    btnClassroom: 'เปิด Google Classroom',

    footerTitle: '4613240 วิศวกรรมซอฟต์แวร์ (Software Engineering)',
    footerSub: 'สาขาวิชาวิทยาการคอมพิวเตอร์ คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยราชภัฏสงขลา • ภาคการศึกษาที่ 1/2569',
    footerApproval: 'อ้างอิงตาม มคอ.3 (ฉบับปรับปรุง 22 มิถุนายน 2569)',

    interactiveTag: 'Interactive Classroom Lab',
    interactiveTitle: 'ห้องปฏิบัติการโต้ตอบสำหรับผู้เรียน',
    interactiveSubtitle: 'ฝึกทำแบบทดสอบท้ายบท พลิกแฟลชการ์ดทบทวนก่อนสอบ และใช้การ์ด Planning Poker สำหรับ Workshop Agile ในชั้นเรียน',
    labTabQuiz: '📝 Quiz ท้ายบท (8 ข้อ)',
    labTabFlashcards: '🃏 Flashcards ทบทวน',
    labTabPoker: '🎴 Planning Poker (บทที่ 2)',
    quizScoreLabel: 'คะแนน',
    quizNext: 'ข้อถัดไป →',
    quizRestart: 'เริ่มทำใหม่',
    quizFinishTitle: 'ทำแบบทดสอบครบทุกข้อแล้ว!',
    quizCorrectPrefix: '✅ ถูกต้อง! ',
    quizWrongPrefix: '❌ ยังไม่ถูก — ',
    fcClickFlip: 'คลิกที่การ์ดเพื่อพลิกดูคำตอบ',
    fcFrontTag: 'คำศัพท์ / แนวคิด',
    fcBackTag: 'คำอธิบาย',
    fcPrev: '← ก่อนหน้า',
    fcNext: 'ถัดไป →',
    fcShuffle: '🔀 สุ่มการ์ด',
    pokerTitle: 'Agile Planning Poker (บทที่ 2)',
    pokerDesc: 'เลือกการ์ด Story Point เพื่อประมาณการขนาดงาน (ซ่อนค่าไว้ก่อน) จากนั้นกด "เปิดการ์ด" พร้อมกันทั้งทีม',
    pokerHidden: 'เลือกแล้ว (ซ่อนอยู่)',
    pokerPickPrompt: 'เลือกการ์ดด้านล่าง',
    pokerReveal: '👁️ เปิดการ์ด',
    pokerHide: '🙈 ซ่อนการ์ด',
    pokerReset: 'รีเซ็ต',
    chatFabLabel: 'ถามผู้ช่วยรายวิชา',
    chatTitle: 'ผู้ช่วยรายวิชา 4613240',
    chatStatus: 'Offline • ตอบเฉพาะข้อมูลในเว็บไซต์นี้',
    chatSend: 'ส่ง',
    chatPlaceholder: 'ถามเกี่ยวกับรายวิชา เช่น คะแนน, บทที่ 1, อีเมล...',
    chatWelcome:
      'สวัสดีครับ! ผมคือผู้ช่วยรายวิชา 4613240 วิศวกรรมซอฟต์แวร์ (ทำงานแบบ Offline)\nผมตอบคำถามเฉพาะข้อมูลในเว็บไซต์นี้เท่านั้น เช่น แผนการสอน บทที่ 1–9, สัดส่วนคะแนน, เกณฑ์เกรด, เครื่องมือ, เอกสารอ้างอิง หรือช่องทางติดต่ออาจารย์ครับ',
    chatQuickQuestions: [
      'อาจารย์ผู้สอนและอีเมล?',
      'สัดส่วนคะแนนและเกรด?',
      'สอบกลางภาค/ปลายภาคสัปดาห์ไหน?',
      'บทที่ 1 เรียนอะไรบ้าง?',
      'ใช้เครื่องมืออะไรบ้าง?'
    ],
    chatOutOfScope:
      'ขออภัยครับ ผมตอบได้เฉพาะข้อมูลที่อยู่ในเว็บไซต์รายวิชา 4613240 วิศวกรรมซอฟต์แวร์ เท่านั้นครับ\nลองถามเกี่ยวกับ: ข้อมูลรายวิชา, อาจารย์ผู้สอน, แผนการสอนบทที่ 1–9, สอบกลางภาค/ปลายภาค, สัดส่วนคะแนน/เกรด, เครื่องมือ หรือหนังสืออ้างอิงนะครับ',
    questRanks: ['SE Novice (มือใหม่)', 'Agile Builder (นักวางแผน)', 'SOLID Architect (สถาปนิก)', 'QA Guardian (ผู้พิทักษ์คุณภาพ)', 'SE Master (ปรมาจารย์ SE)'],
    questProgressLabel: 'ความคืบหน้าภารกิจรายวิชา',
    questBtnTodo: '🎯 ทำภารกิจบทนี้สำเร็จ (+80 XP)',
    questBtnDone: '✅ ผ่านภารกิจบทนี้แล้ว (+80 XP)',
    questBadges: {
      first: '🏅 ภารกิจแรก',
      ai: '✨ นักสำรวจ AI',
      quiz: '🧠 เซียน Quiz',
      flash: '🃏 นักทบทวน',
      poker: '🎴 นักโหวต Agile'
    },

    quiz: [
      {
        ch: 'บทที่ 1',
        q: 'องค์ประกอบหลักของกรอบแนวคิดวิศวกรรมซอฟต์แวร์ (SE Framework) ประกอบด้วยอะไรบ้าง?',
        opts: ['Hardware, Network, Database', 'Process, Methods, Tools', 'Coding, Marketing, Sales', 'HTML, CSS, JavaScript'],
        ans: 1,
        exp: 'SE Framework ประกอบด้วย 3 ชั้นหลักบนรากฐานคุณภาพ คือ Process (กระบวนการ), Methods (วิธีการ), และ Tools (เครื่องมือ)'
      },
      {
        ch: 'บทที่ 2',
        q: 'เครื่องมือใดใน Agile ที่ใช้แสดงปริมาณงานคงเหลือเทียบกับเวลาที่เหลืออยู่ใน Sprint?',
        opts: ['Class Diagram', 'Burndown Chart', 'ER Diagram', 'Sequence Diagram'],
        ans: 1,
        exp: 'Burndown Chart ใช้ติดตามงานคงเหลือ (Story Points / Hours) ในแต่ละวันของ Sprint เพื่อดูแนวโน้มว่าจะเสร็จทันหรือไม่'
      },
      {
        ch: 'บทที่ 3',
        q: 'ตัวอักษร "S" ในหลักการออกแบบ SOLID หมายถึงข้อใด?',
        opts: ['Simple Interface Principle', 'Single Responsibility Principle', 'Static Inheritance Principle', 'Structured Integration Principle'],
        ans: 1,
        exp: 'Single Responsibility Principle (SRP) ระบุว่าคลาสหนึ่งควรมีหน้าที่รับผิดชอบเพียงอย่างเดียว (มีเหตุผลเดียวที่จะเปลี่ยนแปลง)'
      },
      {
        ch: 'บทที่ 4',
        q: 'Design Pattern กลุ่มใดที่เน้นเรื่อง "กลไกการสร้างออบเจกต์" เช่น Factory Method และ Singleton?',
        opts: ['Creational Patterns', 'Structural Patterns', 'Behavioral Patterns', 'Anti-Patterns'],
        ans: 0,
        exp: 'Creational Patterns (เช่น Singleton, Factory, Builder) ใช้จัดการการสร้างออบเจกต์ให้ยืดหยุ่นและลดการผูกมัดโดยตรง'
      },
      {
        ch: 'บทที่ 5',
        q: 'เครื่องมือใดในรายวิชานี้ที่ใช้สำหรับฝึกทดสอบ API (ส่ง Request และตรวจ Response)?',
        opts: ['draw.io', 'Postman', 'Trello', 'SonarQube'],
        ans: 1,
        exp: 'Postman ใช้สำหรับออกแบบและทดสอบ REST API (ส่ง HTTP Request, ตรวจ Status Code และ JSON Response)'
      },
      {
        ch: 'บทที่ 6',
        q: 'มาตรฐานสากลใดที่ใช้ประเมินคุณลักษณะคุณภาพซอฟต์แวร์ (เช่น Reliability, Security, Maintainability)?',
        opts: ['ISO 9001', 'ISO/IEC 25010', 'IEEE 802.11', 'HTTP/2'],
        ans: 1,
        exp: 'ISO/IEC 25010 เป็นมาตรฐานแบบจำลองคุณภาพผลิตภัณฑ์ซอฟต์แวร์ที่ใช้ในบทที่ 6 ร่วมกับ SQA Checklist และ SonarQube'
      },
      {
        ch: 'บทที่ 7',
        q: 'ไฟล์รูปแบบใดที่ใช้กำหนด Workflow ของ CI/CD Pipeline ใน GitHub Actions?',
        opts: ['YAML (.yml)', 'SQL (.sql)', 'DOCX (.docx)', 'CSV (.csv)'],
        ans: 0,
        exp: 'GitHub Actions ใช้ไฟล์ YAML ในโฟลเดอร์ .github/workflows/ เพื่อกำหนดขั้นตอน Build, Test และ Deploy อัตโนมัติ'
      },
      {
        ch: 'บทที่ 8',
        q: 'การปรับปรุงโครงสร้างภายในของโค้ดให้สะอาดขึ้นโดย "ไม่เปลี่ยนพฤติกรรมภายนอก" เรียกว่าอะไร?',
        opts: ['Deployment', 'Refactoring', 'Requirements Gathering', 'Planning Poker'],
        ans: 1,
        exp: 'Refactoring คือการปรับโครงสร้างโค้ดเพื่อลด Technical Debt และเพิ่มความสามารถในการบำรุงรักษาโดยผลลัพธ์ภายนอกยังเหมือนเดิม'
      }
    ],

    flashcards: [
      { tag: 'บทที่ 1 • SE Framework', term: 'Process, Methods, Tools', def: 'กรอบแนวคิดวิศวกรรมซอฟต์แวร์: กระบวนการจัดการ, วิธีการทางเทคนิค และเครื่องมือช่วยพัฒนา' },
      { tag: 'บทที่ 2 • Agile', term: 'Story Point & Planning Poker', def: 'หน่วยวัดความซับซ้อน/ขนาดงานสัมพัทธ์ โดยให้ทีมร่วมกันประมาณการด้วยการ์ดลำดับ Fibonacci' },
      { tag: 'บทที่ 3 • SOLID', term: 'High Cohesion & Low Coupling', def: 'โมดูลหนึ่งทำงานที่เกี่ยวข้องกันอย่างแน่นแฟ้น (Cohesion สูง) และพึ่งพาโมดูลอื่นให้น้อยที่สุด (Coupling ต่ำ)' },
      { tag: 'บทที่ 3 • SOLID', term: 'Open/Closed Principle (OCP)', def: 'ซอฟต์แวร์ควรเปิดรับการขยายความสามารถ (Open for extension) แต่ปิดต่อการแก้ไขโค้ดเดิม (Closed for modification)' },
      { tag: 'บทที่ 4 • Patterns', term: 'Creational / Structural / Behavioral', def: '3 กลุ่มหลักของ GoF Design Patterns: การสร้างออบเจกต์, การจัดโครงสร้างคลาส และพฤติกรรมการสื่อสารระหว่างออบเจกต์' },
      { tag: 'บทที่ 4 • Anti-Pattern', term: 'Anti-Pattern', def: 'แนวทางแก้ปัญหาที่ดูเหมือนสะดวกในตอนแรก แต่สร้างปัญหาและความยากลำบากในการดูแลระยะยาว (เช่น God Object)' },
      { tag: 'บทที่ 5 • Testing', term: 'Levels of Testing', def: 'ลำดับขั้นการทดสอบ: Unit Testing → Integration Testing → System Testing → Acceptance Testing (UAT)' },
      { tag: 'บทที่ 6 • SQA', term: 'ISO/IEC 25010 & Static Analysis', def: 'มาตรฐานคุณภาพซอฟต์แวร์ 8 ด้าน และการตรวจคุณภาพโค้ดโดยไม่ต้องรันโปรแกรมจริงด้วยเครื่องมือเช่น SonarQube' },
      { tag: 'บทที่ 7 • DevOps', term: 'CI / CD Pipeline', def: 'Continuous Integration (รวมโค้ดและทดสอบอัตโนมัติ) + Continuous Delivery/Deployment (ส่งมอบซอฟต์แวร์อย่างต่อเนื่อง)' },
      { tag: 'บทที่ 8 • Maintenance', term: 'Technical Debt & Refactoring', def: 'ต้นทุนแฝงจากการเลือกวิธีลัดในการเขียนโค้ด ซึ่งลดลงได้ด้วยการ Refactoring ปรับโครงสร้างโค้ดอย่างเป็นระบบ' }
    ],

    domains: [
      {
        tab: '1. คุณธรรม จริยธรรม',
        title: 'ด้านคุณธรรม จริยธรรม',
        codes: ['1.2'],
        outcomes: ['มีวินัย ตรงต่อเวลา และความรับผิดชอบต่อตนเอง วิชาชีพ และสังคม (1.2)'],
        teaching: [
          'บรรยายพร้อมยกตัวอย่างประเด็นทางจริยธรรมที่เกี่ยวข้องกับการพัฒนาซอฟต์แวร์',
          'ปลูกฝังระเบียบวินัย เน้นการเข้าชั้นเรียนตรงเวลาและแต่งกายถูกต้องตามระเบียบมหาวิทยาลัย',
          'ปลูกฝังความซื่อสัตย์ ไม่ทุจริตในการสอบหรือลอกการบ้านของผู้อื่น'
        ],
        evaluation: [
          'ประเมินจากพฤติกรรมการเข้าเรียน และการส่งงานตามขอบเขตและตรงเวลา',
          'ประเมินจากงานที่มอบหมาย ไม่คัดลอกผลงานผู้อื่น',
          'ประเมินจากการปฏิบัติตามระเบียบข้อบังคับของมหาวิทยาลัย'
        ]
      },
      {
        tab: '2. ความรู้',
        title: 'ด้านความรู้',
        codes: ['2.1', '2.2', '2.3', '2.7'],
        outcomes: [
          'มีความรู้และความเข้าใจเกี่ยวกับหลักการและทฤษฎีที่สำคัญในสาขาวิชา (2.1)',
          'สามารถวิเคราะห์ปัญหา เข้าใจความต้องการทางคอมพิวเตอร์ และประยุกต์ความรู้ ทักษะ และเครื่องมือที่เหมาะสม (2.2)',
          'สามารถวิเคราะห์ ออกแบบ ติดตั้ง ปรับปรุง และประเมินระบบคอมพิวเตอร์ให้ตรงตามข้อกำหนด (2.3)',
          'มีประสบการณ์ในการพัฒนาและ/หรือประยุกต์ซอฟต์แวร์ที่ใช้งานได้จริง (2.7)'
        ],
        teaching: [
          'บรรยายและอภิปรายในชั้นเรียน',
          'การวิเคราะห์กรณีศึกษาหรือโจทย์ปัญหา',
          'มอบหมายงานรายบุคคลและรายกลุ่ม',
          'ศึกษาหัวข้อประเด็นใหม่ ๆ เพิ่มเติมจากเอกสารวิชาการและแหล่งเรียนรู้อื่น'
        ],
        evaluation: [
          'การทดสอบย่อย สอบกลางภาค และสอบปลายภาค',
          'งานที่มอบหมายรายบุคคลและรายกลุ่ม',
          'การวิเคราะห์โจทย์ปัญหา',
          'การตอบคำถาม การมีส่วนร่วม และการแสดงความคิดเห็นในชั้นเรียน'
        ]
      },
      {
        tab: '3. ทักษะทางปัญญา',
        title: 'ด้านทักษะทางปัญญา',
        codes: ['3.1', '3.3', '3.4'],
        outcomes: [
          'คิดอย่างมีวิจารณญาณและอย่างเป็นระบบ (3.1)',
          'สามารถรวบรวม ศึกษา วิเคราะห์ และสรุปประเด็นปัญหาและความต้องการ (3.3)',
          'สามารถประยุกต์ความรู้และทักษะกับการแก้ไขปัญหาทางคอมพิวเตอร์ได้อย่างเหมาะสม (3.4)'
        ],
        teaching: [
          'อภิปรายกลุ่มและวิเคราะห์โจทย์ปัญหา',
          'กระตุ้นให้นักศึกษาเสนอความคิดเห็น คิดวิเคราะห์ และนำเสนอแนวทางแก้ปัญหา'
        ],
        evaluation: [
          'การตอบคำถาม ความสามารถในการวิเคราะห์ แก้ไขปัญหา และการมีส่วนร่วมในชั้นเรียน',
          'งานที่มอบหมายรายบุคคล',
          'ความคิดสร้างสรรค์ในการแก้ปัญหาที่ได้รับมอบหมาย'
        ]
      },
      {
        tab: '4. ความสัมพันธ์และความรับผิดชอบ',
        title: 'ด้านทักษะความสัมพันธ์ระหว่างบุคคลและความรับผิดชอบ',
        codes: ['4.4'],
        outcomes: ['มีความรับผิดชอบในการกระทำของตนเองและรับผิดชอบงานในกลุ่ม (4.4)'],
        teaching: [
          'จัดกิจกรรมกลุ่มในการวิเคราะห์และแก้ปัญหา',
          'มอบหมายงานกลุ่มและรายบุคคล'
        ],
        evaluation: [
          'ประเมินจากผลงานที่รับผิดชอบในกลุ่ม บทบาท และการร่วมกิจกรรมกลุ่ม',
          'ประเมินจากผลงานกลุ่ม พฤติกรรมการทำงานเป็นทีม และการแสดงออกต่อชิ้นงาน'
        ]
      },
      {
        tab: '5. วิเคราะห์ สื่อสาร และไอที',
        title: 'ด้านทักษะการวิเคราะห์เชิงตัวเลข การสื่อสาร และการใช้เทคโนโลยีสารสนเทศ',
        codes: ['5.1'],
        outcomes: ['มีทักษะการใช้เครื่องมือที่จำเป็นที่มีอยู่ในปัจจุบันต่อการทำงานที่เกี่ยวกับคอมพิวเตอร์ (5.1)'],
        teaching: [
          'ยกตัวอย่างและแนะนำเครื่องมือที่เป็นประโยชน์ในแต่ละหัวข้อเพื่อนำไปประยุกต์ใช้ในการพัฒนาซอฟต์แวร์อย่างเหมาะสม'
        ],
        evaluation: [
          'การเลือกใช้ซอฟต์แวร์หรือเครื่องมือในการทำงานที่ได้รับมอบหมาย',
          'ความสามารถในการอธิบายข้อจำกัดและเหตุผลในการเลือกใช้เครื่องมือ',
          'ทักษะในการใช้งานซอฟต์แวร์เครื่องมือได้อย่างเหมาะสม'
        ]
      }
    ],

    syllabus: [
      {
        id: 'w1-2',
        week: 'สัปดาห์ 1–2',
        hours: 8,
        title: 'บทที่ 1 หลักการวิศวกรรมซอฟต์แวร์และกระบวนการพัฒนา (Software Engineering Principles & Process)',
        hasAI: true,
        isExam: false,
        topics: [
          '1.1 ความหมายและความสำคัญของวิศวกรรมซอฟต์แวร์',
          '1.2 กรอบแนวคิดวิศวกรรมซอฟต์แวร์ (SE Framework: Process, Methods, Tools)',
          '1.3 กระบวนการพัฒนาซอฟต์แวร์ภาพรวม',
          '1.4 จริยธรรมในวิศวกรรมซอฟต์แวร์'
        ],
        lab: 'วิเคราะห์กรณีศึกษา Software Failure จริง ระบุสาเหตุหลักและบทเรียนที่ได้ (บรรยาย + อภิปรายกลุ่ม)',
        aiActivity: 'ใช้ AI (ChatGPT หรือ Claude) ช่วยวิเคราะห์กรณีศึกษาความล้มเหลวของซอฟต์แวร์ สรุปสาเหตุและบทเรียน แล้วเปรียบเทียบผลจาก AI กับการวิเคราะห์ของตนเอง',
        media: ['Slides', 'Video Clip', 'ChatGPT / Claude', 'Google Classroom'],
        videos: [
          {
            tool: 'Video Clip • กรณีศึกษา',
            vid: 'i10na3xjYW4',
            title: 'กรณีศึกษา Software Failure: จรวด Ariane 5 Flight 501',
            desc: 'วิเคราะห์สาเหตุความล้มเหลวของซอฟต์แวร์จริง (Integer Overflow จากการนำโค้ดเดิมมาใช้โดยไม่ทดสอบซ้ำ) ใช้เป็นโจทย์ Lab บทที่ 1'
          },
          {
            tool: 'ChatGPT / Claude',
            vid: 'rb8i-xEqeo0',
            title: 'แนวทางการใช้ Claude / AI วิเคราะห์กรณีศึกษา SE',
            desc: 'ตัวอย่างการใช้ AI ช่วยสรุปประเด็น วิเคราะห์สาเหตุหลัก (Root Cause) และตรวจสอบข้อจำกัดของคำตอบ AI'
          },
          {
            tool: 'Google Classroom',
            vid: '5xDIXNTX7J0',
            title: 'วิธีใช้งาน Google Classroom สำหรับดาวน์โหลดสื่อและส่งงาน',
            desc: 'สาธิตขั้นตอนการเข้าห้องเรียน ดาวน์โหลดสไลด์ประกอบการสอน และแนบไฟล์ส่งใบงาน Lab'
          }
        ]
      },
      {
        id: 'w3-4',
        week: 'สัปดาห์ 3–4',
        hours: 8,
        title: 'บทที่ 2 การบริหารโครงการซอฟต์แวร์ (Software Project Management)',
        hasAI: false,
        isExam: false,
        topics: [
          '2.1 หลักการบริหารโครงการซอฟต์แวร์',
          '2.2 การประมาณการโครงการ',
          '2.3 การบริหารความเสี่ยง',
          '2.4 การบริหารทีม Agile เชิงลึก',
          '2.5 การติดตามและควบคุมโครงการ',
          '2.6 เครื่องมือบริหารโครงการ (Jira, Trello)'
        ],
        lab: 'Workshop ประมาณการและวางแผน Sprint: ทำ Story Point + Planning Poker + Sprint Backlog + Burndown Chart ใน Jira',
        aiActivity: '',
        media: ['Jira', 'Trello', 'Google Classroom'],
        videos: [
          {
            tool: 'Jira • Scrum',
            vid: '8jWKwiIcWPI',
            title: 'กรณีศึกษาการใช้ Jira สร้าง Scrum Project & Sprint Backlog',
            desc: 'สาธิตการสร้าง User Stories, กำหนด Story Points และบริหารงานใน Active Sprint ของทีม'
          },
          {
            tool: 'Jira • Burndown',
            vid: 'tUvVcHC3aiA',
            title: 'วิธีอ่านและใช้งาน Burndown Chart ใน Jira',
            desc: 'ตัวอย่างการติดตามความคืบหน้าของ Sprint เพื่อควบคุมงานให้เสร็จตามกำหนดเวลา'
          },
          {
            tool: 'Trello • Kanban',
            vid: 'WZRtsgwYVps',
            title: 'กรณีศึกษาการใช้ Trello จัดการ Kanban Board',
            desc: 'สาธิตการสร้าง Board, List (To Do / Doing / Done), Card, Checklist และกำหนดวันส่งงาน'
          },
          {
            tool: 'Google Classroom',
            vid: '5xDIXNTX7J0',
            title: 'การส่งลิงก์บอร์ดและใบงาน Workshop ใน Google Classroom',
            desc: 'ขั้นตอนการแนบลิงก์โครงการ Jira/Trello และกดส่งงาน (Turn in) ให้ครบถ้วน'
          }
        ]
      },
      {
        id: 'w5-6',
        week: 'สัปดาห์ 5–6',
        hours: 8,
        title: 'บทที่ 3 การออกแบบซอฟต์แวร์และหลักการออกแบบ (Software Design and Design Principles)',
        hasAI: true,
        isExam: false,
        topics: [
          '3.1 แนวคิดพื้นฐานการออกแบบซอฟต์แวร์',
          '3.2 หลักการออกแบบ SOLID',
          '3.3 การเกาะกลุ่มสูงและการพึ่งพาต่ำ (High Cohesion & Low Coupling)'
        ],
        lab: 'วิเคราะห์โค้ดตัวอย่าง ระบุการละเมิดหลักการ SOLID และเสนอแนวทางการปรับปรุงโครงสร้างโค้ด',
        aiActivity: 'ใช้ GitHub Copilot Chat หรือ ChatGPT วิเคราะห์โค้ดตัวอย่างเพื่อตรวจหาการละเมิด SOLID และเสนอโค้ดที่ปรับปรุงแล้ว เปรียบเทียบผล AI กับการวิเคราะห์ตนเองและ SonarQube',
        media: ['draw.io', 'GitHub Copilot / ChatGPT', 'SonarQube', 'Slides', 'Google Classroom']
      },
      {
        id: 'w7-8',
        week: 'สัปดาห์ 7–8',
        hours: 8,
        title: 'บทที่ 4 รูปแบบการออกแบบซอฟต์แวร์ (Software Design Patterns)',
        hasAI: true,
        isExam: false,
        topics: [
          '4.1 แนวคิดและความสำคัญของรูปแบบการออกแบบ',
          '4.2 รูปแบบการสร้างออบเจกต์ (Creational Patterns)',
          '4.3 รูปแบบโครงสร้าง (Structural Patterns)',
          '4.4 รูปแบบพฤติกรรม (Behavioral Patterns)',
          '4.5 รูปแบบที่ควรหลีกเลี่ยง (Anti-Patterns)'
        ],
        lab: 'Workshop ระบุ Design Pattern ที่เหมาะสมกับโจทย์ และวาด Class Diagram ด้วย draw.io',
        aiActivity: 'อธิบายโจทย์ปัญหาให้ AI แนะนำ Pattern และสร้าง Class Diagram เบื้องต้น จากนั้นนักศึกษาปรับปรุงแผนภาพด้วย draw.io และวิจารณ์ความถูกต้องของ AI',
        media: ['draw.io', 'VS Code', 'AI Assistant', 'Google Classroom']
      },
      {
        id: 'w9',
        week: 'สัปดาห์ 9',
        hours: 0,
        title: 'สอบกลางภาค (Midterm Examination)',
        hasAI: false,
        isExam: true,
        topics: ['ประเมินความรู้ความเข้าใจเนื้อหาบทที่ 1–4 (สัดส่วนคะแนน 20%)'],
        lab: 'ข้อสอบกลางภาคตามตารางสอบของมหาวิทยาลัย',
        aiActivity: '',
        media: ['ข้อสอบกลางภาค']
      },
      {
        id: 'w10-11',
        week: 'สัปดาห์ 10–11',
        hours: 8,
        title: 'บทที่ 5 การทดสอบซอฟต์แวร์ (Software Testing)',
        hasAI: true,
        isExam: false,
        topics: [
          '5.1 หลักการและความสำคัญของการทดสอบ',
          '5.2 ระดับการทดสอบ (Levels of Testing)',
          '5.3 เทคนิคการทดสอบ (Testing Techniques)',
          '5.4 การออกแบบกรณีทดสอบและแผนการทดสอบ',
          '5.5 เครื่องมือทดสอบที่ใช้จริง'
        ],
        lab: 'เขียน Test Case + Test Plan และฝึกทดสอบ API ด้วย Postman และ Playwright',
        aiActivity: 'ป้อน Requirements ให้ AI ช่วยสร้าง Test Case แล้วตรวจสอบความครอบคลุมและปรับปรุงกรณีทดสอบให้สมบูรณ์',
        media: ['Postman', 'Playwright', 'AI Assistant', 'Google Classroom']
      },
      {
        id: 'w12-13',
        week: 'สัปดาห์ 12–13',
        hours: 8,
        title: 'บทที่ 6 การประกันและประเมินคุณภาพซอฟต์แวร์ (Software Quality Assurance & Evaluation)',
        hasAI: false,
        isExam: false,
        topics: [
          '6.1 แนวคิดคุณภาพซอฟต์แวร์',
          '6.2 มาตรฐานคุณภาพซอฟต์แวร์ ISO/IEC 25010',
          '6.3 การประกันคุณภาพซอฟต์แวร์ (SQA)',
          '6.4 การวัดและตัวชี้วัดซอฟต์แวร์',
          '6.5 การวิเคราะห์โค้ดแบบสถิต (Static Code Analysis)'
        ],
        lab: 'Workshop ประเมินคุณภาพซอฟต์แวร์ด้วย ISO/IEC 25010 Checklist + Code Review + ทดลองใช้ SonarQube',
        aiActivity: '',
        media: ['SonarQube', 'ISO/IEC 25010 Checklist', 'Google Classroom']
      },
      {
        id: 'w14',
        week: 'สัปดาห์ 14',
        hours: 4,
        title: 'บทที่ 7 การส่งมอบซอฟต์แวร์สมัยใหม่ (CI/CD & Modern Software Delivery)',
        hasAI: true,
        isExam: false,
        topics: [
          '7.1 การบูรณาการแบบต่อเนื่อง (Continuous Integration)',
          '7.2 การส่งมอบและปรับใช้แบบต่อเนื่อง (Continuous Delivery / Deployment)',
          '7.3 วัฒนธรรม DevOps',
          '7.4 เครื่องมือ CI/CD ที่ใช้จริง'
        ],
        lab: 'ออกแบบ CI/CD Pipeline และสร้าง Workflow จริงด้วย GitHub Actions',
        aiActivity: 'ให้ AI ช่วยสร้าง YAML Workflow สำหรับ GitHub Actions ทดลอง Deploy จริง แก้ไขข้อผิดพลาดร่วมกับ AI และบันทึกสิ่งที่ AI สร้างถูก/ผิด รวมถึงสิ่งที่ต้องแก้เอง',
        media: ['GitHub Actions', 'GitLab CI', 'AI Assistant', 'Google Classroom']
      },
      {
        id: 'w15',
        week: 'สัปดาห์ 15',
        hours: 4,
        title: 'บทที่ 8 การบำรุงรักษาและวิวัฒนาการซอฟต์แวร์ (Software Maintenance & Evolution)',
        hasAI: true,
        isExam: false,
        topics: [
          '8.1 ประเภทของการบำรุงรักษาซอฟต์แวร์',
          '8.2 ต้นทุนและความท้าทายการบำรุงรักษา',
          '8.3 หนี้ทางเทคนิค (Technical Debt)',
          '8.4 การปรับปรุงโครงสร้างโค้ด (Refactoring)'
        ],
        lab: 'วิเคราะห์ Technical Debt จากกรณีศึกษา และเสนอแผน Refactoring พร้อมเหตุผลประกอบ',
        aiActivity: 'ให้ AI เสนอแผนการปรับปรุงโครงสร้างโค้ด (Refactoring Plan) แล้วนักศึกษาประเมินว่าแผนนั้นเหมาะสมและปลอดภัยหรือไม่',
        media: ['Case Study / Worksheet', 'AI Assistant', 'Google Classroom']
      },
      {
        id: 'w16',
        week: 'สัปดาห์ 16',
        hours: 4,
        title: 'บทที่ 9 นำเสนอโครงงานและสรุปรายวิชา (Project Presentation & Course Wrap-up)',
        hasAI: false,
        isExam: false,
        topics: [
          '9.1 นำเสนอโครงงานกลุ่ม (Group Project Presentation)',
          '9.2 สรุปภาพรวมรายวิชา (Course Summary)',
          '9.3 แนวโน้มวิศวกรรมซอฟต์แวร์ในอนาคต',
          '9.4 แนะนำเส้นทางอาชีพ (Career Paths)'
        ],
        lab: 'นำเสนอโครงงานกลุ่ม อภิปรายและซักถาม ประเมินร่วมกันโดยเพื่อนร่วมชั้น (Peer) และอาจารย์ผู้สอน',
        aiActivity: '',
        media: ['Group Presentation', 'Peer & Instructor Rubric', 'Google Classroom']
      },
      {
        id: 'w17',
        week: 'สัปดาห์ 17',
        hours: 0,
        title: 'สอบปลายภาค (Final Examination)',
        hasAI: false,
        isExam: true,
        topics: ['ประเมินความรู้ความเข้าใจภาพรวมตลอดภาคการศึกษา (สัดส่วนคะแนน 20%)'],
        lab: 'ข้อสอบปลายภาคตามตารางสอบของมหาวิทยาลัย',
        aiActivity: '',
        media: ['ข้อสอบปลายภาค']
      }
    ],

    weights: [
      { id: 'quiz', name: 'สอบย่อย (Quizzes)', when: 'ตลอดภาคการศึกษา', max: 10, defaultVal: 8 },
      { id: 'lab', name: 'ฝึกปฏิบัติ (Lab / Workshop)', when: 'ตลอดภาคการศึกษา', max: 20, defaultVal: 16 },
      { id: 'midterm', name: 'สอบกลางภาค (Midterm)', when: 'สัปดาห์ที่ 9', max: 20, defaultVal: 15 },
      { id: 'final', name: 'สอบปลายภาค (Final)', when: 'สัปดาห์ที่ 17', max: 20, defaultVal: 15 },
      { id: 'assign', name: 'การส่งงานและความรับผิดชอบ', when: 'ตลอดภาคการศึกษา', max: 10, defaultVal: 9 },
      { id: 'group', name: 'กิจกรรมกลุ่ม / โครงงาน', when: 'ตลอดภาคการศึกษา', max: 10, defaultVal: 8 },
      { id: 'attend', name: 'การเข้าชั้นเรียนและความตรงต่อเวลา', when: 'ตลอดภาคการศึกษา', max: 10, defaultVal: 9 }
    ],

    grades: [
      { range: '80–100', min: 80, letter: 'A', meaning: 'ดีเยี่ยม', gpa: '4.0' },
      { range: '75–79', min: 75, letter: 'B+', meaning: 'ดีมาก', gpa: '3.5' },
      { range: '70–74', min: 70, letter: 'B', meaning: 'ดี', gpa: '3.0' },
      { range: '65–69', min: 65, letter: 'C+', meaning: 'ดีพอใช้', gpa: '2.5' },
      { range: '60–64', min: 60, letter: 'C', meaning: 'พอใช้', gpa: '2.0' },
      { range: '55–59', min: 55, letter: 'D+', meaning: 'อ่อน', gpa: '1.5' },
      { range: '50–54', min: 50, letter: 'D', meaning: 'อ่อนมาก', gpa: '1.0' },
      { range: '0–49', min: 0, letter: 'E', meaning: 'ตก', gpa: '0.0' }
    ],

    tools: [
      { cat: 'LMS', name: 'Google Classroom', desc: 'ศูนย์กลางเอกสารประกอบการสอน ประกาศ และส่งใบงาน Lab' },
      { cat: 'Project Management', name: 'Jira & Trello', desc: 'บริหารโครงการ Agile, Sprint Backlog, Planning Poker และ Burndown Chart' },
      { cat: 'Modeling', name: 'draw.io', desc: 'ออกแบบและวาดแผนภาพสถาปัตยกรรมและ Class Diagram' },
      { cat: 'IDE', name: 'VS Code', desc: 'สภาพแวดล้อมหลักสำหรับการเขียนและปรับปรุงโครงสร้างโค้ด' },
      { cat: 'AI Assistants', name: 'ChatGPT / Claude / Copilot', desc: 'ช่วยวิเคราะห์กรณีศึกษา ตรวจ SOLID สร้าง Test Case และ YAML CI/CD พร้อมวิพากษ์ผล' },
      { cat: 'Testing', name: 'Postman & Playwright', desc: 'ทดสอบ API และ Automated Testing สำหรับซอฟต์แวร์สมัยใหม่' },
      { cat: 'Code Quality', name: 'SonarQube', desc: 'วิเคราะห์โค้ดแบบสถิต (Static Analysis) และตรวจวัด Technical Debt' },
      { cat: 'CI/CD', name: 'GitHub Actions & GitLab CI', desc: 'สร้าง Automated Pipeline สำหรับการทดสอบและส่งมอบซอฟต์แวร์ต่อเนื่อง' }
    ],

    thaiRefs: [
      '<strong>เอกสารหลัก:</strong> สไลด์และเอกสารประกอบการสอนรายวิชา 4613240 วิศวกรรมซอฟต์แวร์ โดย ผศ.สารภี จุลแก้ว (2569)',
      'น้ำฝน อัศวเมฆิน. (2558). <em>หลักการพื้นฐานของวิศวกรรมซอฟต์แวร์ (Fundamentals of Software Engineering)</em>. กรุงเทพฯ: ซีเอ็ดยูเคชั่น.',
      'กิตติ ภักดีวัฒนะกุล และพนิดา พานิชกุล. (2551). <em>วิศวกรรมซอฟต์แวร์</em>. กรุงเทพฯ: เคทีพี คอมพ์ แอนด์ คอนซัลท์.',
      'กิตติพงษ์ กลมกล่อม. (2552). <em>การวิเคราะห์และออกแบบเชิงวัตถุด้วย UML</em>. กรุงเทพฯ: เคทีพี คอมพ์ แอนด์ คอนซัลท์.'
    ],

    engRefs: [
      'Pressman, R. S. & Maxim, B. R. (2019). <em>Software Engineering: A Practitioner\'s Approach</em> (9th ed.). McGraw-Hill Education.',
      'Sommerville, I. (2015). <em>Software Engineering</em> (10th ed.). Pearson Education Limited.',
      'Fowler, M. (2018). <em>Refactoring: Improving the Design of Existing Code</em> (2nd ed.). Addison-Wesley.',
      'Martin, R. C. (2017). <em>Clean Architecture: A Craftsman\'s Guide to Software Structure and Design</em>. Prentice Hall.',
      'Gamma, E., Helm, R., Johnson, R., & Vlissides, J. (1994). <em>Design Patterns: Elements of Reusable Object-Oriented Software</em>. Addison-Wesley.',
      '<strong>Online Docs:</strong> <a href="https://www.atlassian.com/agile" target="_blank" rel="noopener noreferrer">Atlassian Agile Coach</a>, <a href="https://docs.github.com/actions" target="_blank" rel="noopener noreferrer">GitHub Actions Documentation</a>, <a href="https://docs.sonarsource.com/" target="_blank" rel="noopener noreferrer">SonarQube Documentation</a>'
    ]
  },

  en: {
    pageTitle: '4613240 Software Engineering | Songkhla Rajabhat University',
    brandTitle: 'Software Engineering',
    navAttendance: 'Attendance',
    navDeadlines: 'Task Countdowns',
    navTutor: 'Tutor',
    navOverview: 'Overview',
    navOutcomes: 'Outcomes',
    navSyllabus: 'Syllabus',
    navChapters: 'Chapters (1–9)',
    navInteractive: 'Interactive Lab',
    navAssessment: 'Assessment',
    navResources: 'Resources',
    navEvaluation: 'Course Evaluation',
    navContact: 'Contact',
    evalTag: 'Teaching Evaluation • SKRU Standard',
    evalTitle: '⭐ Student Teaching Evaluation Form',
    evalSubtitle: 'Self-Evaluation (12 items), Instructor Evaluation (14 items), and Learning Support (8 items) on a 1–5 scale with individual student log tracking.',
    navAdmin: '🔐 Instructor Portal',
    studentAuthBtn: '👤 Student Sign Up / Login',
    stuModalTitle: 'Student Registration & Login',
    stuTabRegister: '📝 Register',
    stuTabLogin: '🔐 Login',
    stuCodeLbl: 'Student ID *',
    stuNameLbl: 'Full Name *',
    stuSecLbl: 'Section',
    stuEmailLbl: 'Email *',
    stuPassLbl: 'Password (min 6 characters) *',
    stuRegSubmit: '📝 Complete Registration',
    stuLoginIdLbl: 'Student ID or Email',
    stuPassShortLbl: 'Password',
    stuLoginSubmit: '🔐 Student Login',
    stuLogoutBtn: 'Sign Out',
    templateBtn: 'Theme',
    templateMenuTitle: 'Select Website Template',
    tplGamified: '🎮 Modern Gamified Classroom',
    tplSky: 'Sky Clean (Blue & White)',
    tplTech: 'Modern Tech (Deep Navy)',
    tplEmerald: 'Emerald Academic',
    tplSkru: 'SKRU Royal (Blue & Gold)',
    vis1Title: 'First Half (Ch. 1–4): Agile Process & Software Design',
    vis1Desc: 'Sprint planning in Jira/Trello, SOLID software design principles, and Design Patterns with UML Class Diagrams.',
    vis2Title: 'Second Half (Ch. 5–8): Testing, Quality Assurance & CI/CD',
    vis2Desc: 'API & E2E testing with Postman/Playwright, ISO/IEC 25010 & SonarQube audits, and GitHub Actions CI/CD delivery.',

    heroUniversity: 'Computer Science Program • Faculty of Science and Technology, Songkhla Rajabhat University',
    heroTitle: 'Software Engineering',
    heroSubtitle: 'Course Code 4613240 • B.Sc. in Computer Science',
    heroDesc:
      'Master modern software engineering principles, processes, and industry tools—from Agile project management, SOLID & Design Patterns, software testing, ISO/IEC 25010 quality assurance, and CI/CD pipelines to critical AI-Assisted Development.',
    badgeCredits: '📚 3 Credits (2-2-5)',
    badgeSemester: '📅 Semester 1/2026 (2569)',
    badgeYear: '🎓 3rd Year',
    badgeLocation: '🏛️ Building 73',
    ctaAttendance: '✅ Check-in Attendance',
    ctaSyllabus: 'Explore 17-Week Syllabus',
    ctaAssessment: 'Grading & Score Simulator',
    ctaQr: '📱 Classroom QR',
    attTag: 'Classroom Attendance • 10% Participation (≥ 80% Required)',
    attTitle: 'Software Engineering Attendance Check-in',
    attSubtitle: 'Check in using the 6-digit classroom PIN, submit leave requests online, and track your attendance rate.',
    cdTag: 'Task Tracker • Live Real-Time Countdowns',
    cdTitle: 'Assignment & Exam Countdown Cards',
    cdSubtitle: 'Track remaining time for each lab, assignment, exam, and group project—and mark your completed submissions.',
    tutorTag: 'AI Tutor • Google Gemini 3.5 Flash Lite',
    tutorTitle: '🤖 Tutor — Interactive AI Q&A Assistant',
    tutorSubtitle: 'Ask anything about Software Engineering, programming, system design, testing, AI, or general academic topics.',
    qrCardTitle: '📱 Scan QR Code to Open Course Site',
    qrZoomBtn: '🔍 Project Fullscreen',
    qrDownloadBtn: '⬇️ Download QR',
    qrModalTitle: 'Scan to Open Course Website',
    qrModalSub: 'Point your phone camera to access syllabus, Quiz, Flashcards & Assistant.',
    rpProfileTitle: 'Instructor Profile',
    rpProfileSub: 'Computer Science • SKRU',
    rpProgressTitle: 'Overall Progress',
    rpDoneLabel: 'Completed',
    rpLegQuests: 'Chapters',
    rpLegQuiz: 'Quiz',
    rpLegLab: 'Cards/Poker',
    rpRemindersTitle: 'Key Reminders',
    rpRem1Title: 'Midterm Exam (20%)',
    rpRem1Meta: 'Week 9 • Chapters 1–4',
    rpRem2Title: 'Group Project Presentation',
    rpRem2Meta: 'Week 16 • Peer + Instructor',
    rpRem3Title: 'Final Exam (20%)',
    rpRem3Meta: 'Week 17 • Comprehensive',
    rpRem4Title: 'Academic Consultation',
    rpRem4Meta: '2 hrs/week • By Email',

    quickInfoTitle: 'TQF3 Course Specification',
    metaCodeLabel: 'Course Code',
    metaProgramLabel: 'Program',
    metaProgramVal: 'B.Sc. in Computer Science',
    metaCategoryLabel: 'Category',
    metaCategoryVal: 'Core Major (Applied Technology)',
    metaInstructorLabel: 'Instructor',
    metaInstructorVal: 'Asst. Prof. Sarapee Chulkaew',
    metaPrereqLabel: 'Pre-requisite',
    metaNone: 'None',
    metaUpdatedLabel: 'Last Revised',
    metaUpdatedVal: '22 June 2026 (2021 Curriculum)',

    overviewTag: 'Sections 2–3 • Course Overview',
    overviewTitle: 'Course Description & Learning Objectives',
    overviewSubtitle: 'Scope of study, intended outcomes, and semester study-hour allocation',
    descHeading: 'Course Description',
    courseDesc:
      'Principles of software engineering, software engineering tools, software design and modeling, software project planning and management techniques, object-oriented software engineering, software testing, verification and validation, software maintenance and deployment, software quality evaluation, and related laboratory practices.',
    aimsHeading: 'Course Aims',
    aimsLead: 'Upon completing this course, students will be able to:',
    courseAims: [
      'Explain fundamental principles and processes of software engineering.',
      'Explain software design and modeling, software testing, verification & validation, and software quality evaluation.',
      'Select and apply appropriate software engineering tools effectively.'
    ],
    devObjHeading: 'Course Development Objectives',
    devObjectives: [
      'Enable students to explain software development principles.',
      'Enable students to explain effective project management techniques.',
      'Enable students to select appropriate software development and testing techniques.',
      'Enable students to choose suitable tools supporting the software engineering lifecycle.'
    ],
    unitHoursTerm: 'Hours / Semester',
    unitHoursWeek: 'Hours / Week',
    statLecture: 'Lecture',
    statLab: 'Laboratory Practice',
    statSelfStudy: 'Self-Directed Study',
    statConsult: 'Academic Consultation',

    outcomesTag: 'Section 4 • TQF Learning Domains',
    outcomesTitle: '5 Learning Outcome Domains',
    outcomesSubtitle: 'Explore primary responsibilities, teaching strategies, and evaluation methods across all 5 domains',
    colResponsibility: 'Primary Learning Outcomes',
    colTeaching: 'Teaching Strategies',
    colEvaluation: 'Evaluation Methods',

    syllabusTag: 'Section 5.1 • Course Schedule',
    syllabusTitle: '17-Week Teaching Schedule',
    syllabusSubtitle: 'Semester-wide overview with direct links to each chapter\'s content, videos, mini-game, worksheet, and quiz.',
    chaptersTag: 'Chapter Modules • Chapters 1–9',
    chaptersTitle: 'Chapter Content & Learning Activities',
    chaptersSubtitle: 'Select any chapter to follow the 5-step learning path: 1. Content → 2. Video → 3. Mini-Game → 4. Worksheet → 5. Mini-Quiz.',
    searchPlaceholder: 'Search chapters, topics, tools e.g. SOLID, Postman, Jira...',
    filterAll: 'All (17 Weeks)',
    filterAI: '✨ AI-Integrated Labs',
    filterExam: '📝 Midterm / Final Exams',
    expandAll: 'Expand All',
    collapseAll: 'Collapse All',
    topicsLabel: 'Key Topics',
    labLabel: 'Hands-on Lab / Workshop',
    aiLabel: '✨ AI-Assisted & Critical Review Activity',
    mediaLabel: 'Tools & Instructional Media',
    videoSectionLabel: '🎬 Tool Tutorials & Case-Study Videos',
    watchOnYoutube: 'Watch on YouTube ↗',
    hoursUnit: 'hrs',
    emptySearch: 'No matching syllabus topics found. Try another keyword.',

    assessmentTag: 'Section 5.2 • Assessment & Grading',
    assessmentTitle: 'Evaluation Weights & Grading Criteria',
    assessmentSubtitle: 'Full 100% score breakdown, official A–E grading scale, and interactive grade simulator',
    weightsHeading: 'Assessment Breakdown (Total 100%)',
    gradingHeading: 'Official Grading Scale',
    thScore: 'Score Range',
    thGrade: 'Grade',
    thMeaning: 'Meaning',
    thGpa: 'GPA',
    calcHeading: '🧮 Interactive Grade Simulator',
    calcSubtitle: 'Adjust scores in each category to estimate your total score and projected letter grade.',
    calcTotalLabel: 'Projected Total Score & Grade',
    calcReset: 'Reset Defaults',

    resourcesTag: 'Section 6 • Learning Resources',
    resourcesTitle: 'Software Tools & Reference Materials',
    resourcesSubtitle: 'Industry-standard tools used in labs, primary slides, textbooks, and online documentation',
    toolsHeading: '🛠️ Software Engineering & AI Tools',
    thaiRefsHeading: '📖 Primary Course Slides & Thai Textbooks',
    engRefsHeading: '🌐 International Textbooks & Online Documentation',

    contactTag: 'Instructor & Consultation',
    contactTitle: 'Course Instructor & Contact Channels',
    instructorRole: 'Course Coordinator & Instructor',
    instructorName: 'Asst. Prof. Sarapee Chulkaew',
    instructorDept: 'Computer Science Program, Faculty of Science and Technology, Songkhla Rajabhat University',
    emailLabel: 'Email:',
    roomLabel: 'Classroom:',
    roomValue: 'Building 73, Faculty of Science and Technology, Songkhla Rajabhat University',
    officeHoursLabel: 'Consultation Hours:',
    officeHoursValue: '2 hours/week (individual or group consultation by appointment via instructor email)',
    channelHeading: 'Class Communication & Submissions',
    channelDesc:
      'Access lecture slides, lab worksheets, announcements, and submit weekly assignments via Google Classroom, or reach out via email for academic consultation.',
    btnEmail: 'Email Instructor',
    btnClassroom: 'Open Google Classroom',

    footerTitle: '4613240 Software Engineering',
    footerSub: 'Computer Science, Faculty of Science and Technology, Songkhla Rajabhat University • Semester 1/2026',
    footerApproval: 'Aligned with Official TQF3 (Revised 22 June 2026)',

    interactiveTag: 'Interactive Classroom Lab',
    interactiveTitle: 'Interactive Student Activities',
    interactiveSubtitle: 'Test your knowledge with chapter quizzes, flip study flashcards, and run live Agile Planning Poker in class.',
    labTabQuiz: '📝 Chapter Quiz (8 Qs)',
    labTabFlashcards: '🃏 Study Flashcards',
    labTabPoker: '🎴 Planning Poker (Ch. 2)',
    quizScoreLabel: 'Score',
    quizNext: 'Next Question →',
    quizRestart: 'Restart Quiz',
    quizFinishTitle: 'Quiz Completed!',
    quizCorrectPrefix: '✅ Correct! ',
    quizWrongPrefix: '❌ Not quite — ',
    fcClickFlip: 'Click card to flip',
    fcFrontTag: 'Term / Concept',
    fcBackTag: 'Explanation',
    fcPrev: '← Previous',
    fcNext: 'Next →',
    fcShuffle: '🔀 Shuffle',
    pokerTitle: 'Agile Planning Poker (Chapter 2)',
    pokerDesc: 'Pick a Story Point card privately (kept face-down), then click "Reveal Card" together with your Agile team.',
    pokerHidden: 'Selected (Hidden)',
    pokerPickPrompt: 'Pick a card below',
    pokerReveal: '👁️ Reveal Card',
    pokerHide: '🙈 Hide Card',
    pokerReset: 'Reset',
    chatFabLabel: 'Course Assistant',
    chatTitle: '4613240 SE Assistant',
    chatStatus: 'Offline • Course Website Info Only',
    chatSend: 'Send',
    chatPlaceholder: 'Ask about grades, Chapter 1, instructor...',
    chatWelcome:
      'Hello! I am the Offline Assistant for 4613240 Software Engineering.\nI answer questions strictly based on this course website: syllabus (Ch. 1–9), exam weeks, grading weights, tools, references, and instructor contact.',
    chatQuickQuestions: [
      'Instructor & email?',
      'Grading & score weights?',
      'When are Midterm & Final?',
      'What is in Chapter 1?',
      'What tools are used?'
    ],
    chatOutOfScope:
      'Sorry, I can only answer questions about the 4613240 Software Engineering course information on this website.\nTry asking about: course info, instructor, Chapters 1–9, exams, grading criteria, tools, or textbooks.',
    questRanks: ['SE Novice', 'Agile Builder', 'SOLID Architect', 'QA Guardian', 'SE Master'],
    questProgressLabel: 'Course Quest Progress',
    questBtnTodo: '🎯 Complete Chapter Quest (+80 XP)',
    questBtnDone: '✅ Quest Completed (+80 XP)',
    questBadges: {
      first: '🏅 First Quest',
      ai: '✨ AI Explorer',
      quiz: '🧠 Quiz Pro',
      flash: '🃏 Card Flipper',
      poker: '🎴 Agile Voter'
    },

    quiz: [
      {
        ch: 'Chapter 1',
        q: 'What are the three core layers of the Software Engineering (SE) Framework?',
        opts: ['Hardware, Network, Database', 'Process, Methods, Tools', 'Coding, Marketing, Sales', 'HTML, CSS, JavaScript'],
        ans: 1,
        exp: 'The SE Framework sits on a quality focus and consists of Process, Methods, and Tools.'
      },
      {
        ch: 'Chapter 2',
        q: 'Which Agile chart tracks remaining work versus time left in a Sprint?',
        opts: ['Class Diagram', 'Burndown Chart', 'ER Diagram', 'Sequence Diagram'],
        ans: 1,
        exp: 'A Burndown Chart visualizes remaining Story Points or hours across the Sprint timeline.'
      },
      {
        ch: 'Chapter 3',
        q: 'What does the "S" in SOLID design principles stand for?',
        opts: ['Simple Interface Principle', 'Single Responsibility Principle', 'Static Inheritance Principle', 'Structured Integration Principle'],
        ans: 1,
        exp: 'Single Responsibility Principle (SRP) states that a class should have only one reason to change.'
      },
      {
        ch: 'Chapter 4',
        q: 'Which Design Pattern category focuses on object creation mechanisms (e.g., Factory, Singleton)?',
        opts: ['Creational Patterns', 'Structural Patterns', 'Behavioral Patterns', 'Anti-Patterns'],
        ans: 0,
        exp: 'Creational Patterns abstract the instantiation process to keep systems flexible and decoupled.'
      },
      {
        ch: 'Chapter 5',
        q: 'Which tool covered in this course is used for API Testing (requests & responses)?',
        opts: ['draw.io', 'Postman', 'Trello', 'SonarQube'],
        ans: 1,
        exp: 'Postman is used in Chapter 5 labs to design, send, and validate REST API test cases.'
      },
      {
        ch: 'Chapter 6',
        q: 'Which international standard defines software product quality characteristics (Reliability, Security, etc.)?',
        opts: ['ISO 9001', 'ISO/IEC 25010', 'IEEE 802.11', 'HTTP/2'],
        ans: 1,
        exp: 'ISO/IEC 25010 defines the software quality model used alongside SQA Checklists and SonarQube.'
      },
      {
        ch: 'Chapter 7',
        q: 'Which file format is used to define CI/CD Workflows in GitHub Actions?',
        opts: ['YAML (.yml)', 'SQL (.sql)', 'DOCX (.docx)', 'CSV (.csv)'],
        ans: 0,
        exp: 'GitHub Actions workflows are defined using YAML files inside .github/workflows/.'
      },
      {
        ch: 'Chapter 8',
        q: 'Improving internal code structure without changing its external behavior is called what?',
        opts: ['Deployment', 'Refactoring', 'Requirements Gathering', 'Planning Poker'],
        ans: 1,
        exp: 'Refactoring reduces Technical Debt and improves maintainability while preserving external behavior.'
      }
    ],

    flashcards: [
      { tag: 'Ch. 1 • SE Framework', term: 'Process, Methods, Tools', def: 'The three foundational layers of Software Engineering built upon a commitment to quality.' },
      { tag: 'Ch. 2 • Agile', term: 'Story Point & Planning Poker', def: 'Relative effort estimation technique where teams vote using Fibonacci-numbered cards.' },
      { tag: 'Ch. 3 • SOLID', term: 'High Cohesion & Low Coupling', def: 'Modules should group closely related responsibilities while minimizing dependencies on other modules.' },
      { tag: 'Ch. 3 • SOLID', term: 'Open/Closed Principle (OCP)', def: 'Software entities should be open for extension, yet closed for modification.' },
      { tag: 'Ch. 4 • Patterns', term: 'Creational / Structural / Behavioral', def: 'The three GoF Design Pattern categories addressing object creation, class composition, and object interaction.' },
      { tag: 'Ch. 4 • Anti-Pattern', term: 'Anti-Pattern', def: 'A common but counterproductive solution that causes long-term maintenance issues (e.g., God Object).' },
      { tag: 'Ch. 5 • Testing', term: 'Levels of Testing', def: 'Testing progression: Unit Testing → Integration Testing → System Testing → Acceptance Testing (UAT).' },
      { tag: 'Ch. 6 • SQA', term: 'ISO/IEC 25010 & Static Analysis', def: 'International software quality model paired with automated static code inspection tools like SonarQube.' },
      { tag: 'Ch. 7 • DevOps', term: 'CI / CD Pipeline', def: 'Continuous Integration (automated build/test) combined with Continuous Delivery/Deployment.' },
      { tag: 'Ch. 8 • Maintenance', term: 'Technical Debt & Refactoring', def: 'Implied future rework cost caused by quick shortcuts, repaid through disciplined code refactoring.' }
    ],

    domains: [
      {
        tab: '1. Ethics & Morals',
        title: 'Morals and Professional Ethics',
        codes: ['1.2'],
        outcomes: ['Demonstrate discipline, punctuality, and responsibility toward oneself, the profession, and society (1.2).'],
        teaching: [
          'Lectures with real-world ethical case examples in software engineering.',
          'Cultivating discipline through punctual attendance and university dress code adherence.',
          'Promoting academic integrity, honesty in exams, and zero plagiarism.'
        ],
        evaluation: [
          'Attendance behavior and timely submission of scoped assignments.',
          'Originality verification of submitted work (no copying).',
          'Compliance with university rules and regulations.'
        ]
      },
      {
        tab: '2. Knowledge',
        title: 'Knowledge',
        codes: ['2.1', '2.2', '2.3', '2.7'],
        outcomes: [
          'Understand core principles and theories in computer science and software engineering (2.1).',
          'Analyze computing problems, identify requirements, and apply appropriate knowledge, skills, and tools (2.2).',
          'Analyze, design, implement, improve, and evaluate computer system components against specifications (2.3).',
          'Gain practical experience developing and applying working software systems (2.7).'
        ],
        teaching: [
          'Interactive lectures and class discussions.',
          'Case study and problem-based analysis.',
          'Individual and team assignments.',
          'Independent study of emerging topics from academic literature.'
        ],
        evaluation: [
          'Quizzes, Midterm Examination, and Final Examination.',
          'Individual and group assignments.',
          'Problem-solving and case analysis tasks.',
          'In-class Q&A participation and discussions.'
        ]
      },
      {
        tab: '3. Cognitive Skills',
        title: 'Cognitive & Critical Thinking Skills',
        codes: ['3.1', '3.3', '3.4'],
        outcomes: [
          'Think critically and systematically (3.1).',
          'Gather, study, analyze, and synthesize problems and system requirements (3.3).',
          'Apply knowledge and skills appropriately to solve computing problems (3.4).'
        ],
        teaching: [
          'Group discussions and structured problem analysis.',
          'Encouraging students to critique, propose solutions, and justify design choices.'
        ],
        evaluation: [
          'Analytical responses, problem-solving ability, and active class participation.',
          'Individual analytical assignments.',
          'Creativity and soundness of proposed technical solutions.'
        ]
      },
      {
        tab: '4. Interpersonal',
        title: 'Interpersonal Skills & Responsibility',
        codes: ['4.4'],
        outcomes: ['Take accountability for personal actions and contribute responsibly to team deliverables (4.4).'],
        teaching: [
          'Collaborative group activities for problem analysis and solution design.',
          'Structured team projects alongside individual tasks.'
        ],
        evaluation: [
          'Individual contribution, role fulfillment, and engagement within group activities.',
          'Overall group deliverables and teamwork behavior.'
        ]
      },
      {
        tab: '5. Analytical & IT',
        title: 'Numerical Analysis, Communication & IT Skills',
        codes: ['5.1'],
        outcomes: ['Demonstrate proficiency in modern computing and software engineering tools (5.1).'],
        teaching: [
          'Demonstrating and recommending modern tools for each phase of software development.'
        ],
        evaluation: [
          'Appropriate selection of software tools for assigned tasks.',
          'Ability to explain trade-offs, limitations, and rationale for tool selection.',
          'Hands-on proficiency with industry tools.'
        ]
      }
    ],

    syllabus: [
      {
        id: 'w1-2',
        week: 'Weeks 1–2',
        hours: 8,
        title: 'Ch. 1: Software Engineering Principles & Process',
        hasAI: true,
        isExam: false,
        topics: [
          '1.1 Definition and Importance of Software Engineering',
          '1.2 SE Framework: Process, Methods, and Tools',
          '1.3 Overview of Software Development Processes',
          '1.4 Ethics in Software Engineering'
        ],
        lab: 'Analyze real-world Software Failure case studies to identify root causes and lessons learned.',
        aiActivity: 'Use ChatGPT or Claude to analyze a software failure case, then compare and critically evaluate AI outputs against your own analysis.',
        media: ['Slides', 'Video Clip', 'ChatGPT / Claude', 'Google Classroom'],
        videos: [
          {
            tool: 'Video Clip • Case Study',
            vid: 'i10na3xjYW4',
            title: 'Software Failure Case Study: Ariane 5 Flight 501',
            desc: 'Engineering breakdown of the famous integer overflow & code reuse disaster used for Chapter 1 lab analysis.'
          },
          {
            tool: 'ChatGPT / Claude',
            vid: 'rb8i-xEqeo0',
            title: 'Using Claude / AI for Software Engineering Analysis',
            desc: 'Practical walkthrough of prompting AI to analyze case studies, summarize root causes, and critically verify AI outputs.'
          },
          {
            tool: 'Google Classroom',
            vid: '5xDIXNTX7J0',
            title: 'How to Use Google Classroom for Slides & Lab Submissions',
            desc: 'Step-by-step student guide for accessing course slides and turning in lab worksheets.'
          }
        ]
      },
      {
        id: 'w3-4',
        week: 'Weeks 3–4',
        hours: 8,
        title: 'Ch. 2: Software Project Management',
        hasAI: false,
        isExam: false,
        topics: [
          '2.1 Software Project Management Principles',
          '2.2 Project Estimation',
          '2.3 Risk Management',
          '2.4 In-Depth Agile Team Management',
          '2.5 Project Tracking and Control',
          '2.6 Project Management Tools (Jira, Trello)'
        ],
        lab: 'Sprint Planning Workshop: Story Points + Planning Poker + Sprint Backlog + Burndown Chart in Jira.',
        aiActivity: '',
        media: ['Jira', 'Trello', 'Google Classroom'],
        videos: [
          {
            tool: 'Jira • Scrum',
            vid: '8jWKwiIcWPI',
            title: 'Jira Case Study: Scrum Project & Sprint Backlog',
            desc: 'Hands-on walkthrough creating User Stories, estimating Story Points, and running an Active Sprint.'
          },
          {
            tool: 'Jira • Burndown',
            vid: 'tUvVcHC3aiA',
            title: 'How to Read & Use the Burndown Chart in Jira',
            desc: 'Track remaining Sprint effort versus ideal guideline to keep software delivery on schedule.'
          },
          {
            tool: 'Trello • Kanban',
            vid: 'WZRtsgwYVps',
            title: 'Trello Case Study: Building a Kanban Board',
            desc: 'Organize team tasks with Boards, Lists (To Do / Doing / Done), Cards, Checklists, and due dates.'
          },
          {
            tool: 'Google Classroom',
            vid: '5xDIXNTX7J0',
            title: 'Submitting Sprint Boards & Labs in Google Classroom',
            desc: 'How to attach Jira/Trello links and submit Workshop assignments properly.'
          }
        ]
      },
      {
        id: 'w5-6',
        week: 'Weeks 5–6',
        hours: 8,
        title: 'Ch. 3: Software Design and Design Principles',
        hasAI: true,
        isExam: false,
        topics: [
          '3.1 Fundamentals of Software Design',
          '3.2 SOLID Design Principles',
          '3.3 High Cohesion and Low Coupling'
        ],
        lab: 'Analyze sample code to identify SOLID principle violations and propose improved designs.',
        aiActivity: 'Use GitHub Copilot Chat or ChatGPT to detect SOLID violations and suggest refactored code; compare AI findings against your own review and SonarQube.',
        media: ['draw.io', 'GitHub Copilot / ChatGPT', 'SonarQube', 'Slides', 'Google Classroom']
      },
      {
        id: 'w7-8',
        week: 'Weeks 7–8',
        hours: 8,
        title: 'Ch. 4: Software Design Patterns',
        hasAI: true,
        isExam: false,
        topics: [
          '4.1 Concepts & Importance of Design Patterns',
          '4.2 Creational Patterns',
          '4.3 Structural Patterns',
          '4.4 Behavioral Patterns',
          '4.5 Anti-Patterns'
        ],
        lab: 'Workshop: Select appropriate Design Patterns for given scenarios and draw Class Diagrams in draw.io.',
        aiActivity: 'Prompt AI with a problem statement to recommend a pattern and draft an initial Class Diagram, then refine it in draw.io and critique AI accuracy.',
        media: ['draw.io', 'VS Code', 'AI Assistant', 'Google Classroom']
      },
      {
        id: 'w9',
        week: 'Week 9',
        hours: 0,
        title: 'Midterm Examination',
        hasAI: false,
        isExam: true,
        topics: ['Covers Chapters 1–4 (20% of total course grade).'],
        lab: 'Scheduled Midterm Exam per university calendar.',
        aiActivity: '',
        media: ['Midterm Exam']
      },
      {
        id: 'w10-11',
        week: 'Weeks 10–11',
        hours: 8,
        title: 'Ch. 5: Software Testing',
        hasAI: true,
        isExam: false,
        topics: [
          '5.1 Principles & Importance of Software Testing',
          '5.2 Levels of Testing',
          '5.3 Testing Techniques',
          '5.4 Test Case & Test Plan Design',
          '5.5 Practical Testing Tools'
        ],
        lab: 'Write Test Cases & Test Plans and perform API testing with Postman and Playwright.',
        aiActivity: 'Feed system requirements to AI to generate Test Cases, then inspect coverage, edge cases, and refine them.',
        media: ['Postman', 'Playwright', 'AI Assistant', 'Google Classroom']
      },
      {
        id: 'w12-13',
        week: 'Weeks 12–13',
        hours: 8,
        title: 'Ch. 6: Software Quality Assurance & Evaluation',
        hasAI: false,
        isExam: false,
        topics: [
          '6.1 Software Quality Concepts',
          '6.2 ISO/IEC 25010 Software Quality Standard',
          '6.3 Software Quality Assurance (SQA)',
          '6.4 Software Metrics & Measurement',
          '6.5 Static Code Analysis'
        ],
        lab: 'Evaluate software quality using an ISO/IEC 25010 Checklist, Code Review, and SonarQube.',
        aiActivity: '',
        media: ['SonarQube', 'ISO/IEC 25010 Checklist', 'Google Classroom']
      },
      {
        id: 'w14',
        week: 'Week 14',
        hours: 4,
        title: 'Ch. 7: CI/CD & Modern Software Delivery',
        hasAI: true,
        isExam: false,
        topics: [
          '7.1 Continuous Integration (CI)',
          '7.2 Continuous Delivery & Deployment (CD)',
          '7.3 DevOps Culture',
          '7.4 Practical CI/CD Tools'
        ],
        lab: 'Design a CI/CD Pipeline and build a live workflow with GitHub Actions.',
        aiActivity: 'Ask AI to generate a GitHub Actions YAML workflow, deploy it on GitHub, debug errors with AI assistance, and log what AI got right vs. what required manual fixes.',
        media: ['GitHub Actions', 'GitLab CI', 'AI Assistant', 'Google Classroom']
      },
      {
        id: 'w15',
        week: 'Week 15',
        hours: 4,
        title: 'Ch. 8: Software Maintenance & Evolution',
        hasAI: true,
        isExam: false,
        topics: [
          '8.1 Types of Software Maintenance',
          '8.2 Maintenance Costs & Challenges',
          '8.3 Technical Debt',
          '8.4 Code Refactoring'
        ],
        lab: 'Analyze Technical Debt in a case study and propose a justified Refactoring Plan.',
        aiActivity: 'Have AI propose a Refactoring Plan, then evaluate whether the AI plan is appropriate, maintainable, and safe.',
        media: ['Case Study / Worksheet', 'AI Assistant', 'Google Classroom']
      },
      {
        id: 'w16',
        week: 'Week 16',
        hours: 4,
        title: 'Ch. 9: Project Presentation & Course Wrap-up',
        hasAI: false,
        isExam: false,
        topics: [
          '9.1 Group Project Presentation',
          '9.2 Course Summary',
          '9.3 Future Trends in Software Engineering',
          '9.4 Software Engineering Career Paths'
        ],
        lab: 'Group project presentation and Q&A evaluated by both peers and the instructor.',
        aiActivity: '',
        media: ['Group Presentation', 'Peer & Instructor Rubric', 'Google Classroom']
      },
      {
        id: 'w17',
        week: 'Week 17',
        hours: 0,
        title: 'Final Examination',
        hasAI: false,
        isExam: true,
        topics: ['Comprehensive evaluation covering course concepts (20% of total course grade).'],
        lab: 'Scheduled Final Exam per university calendar.',
        aiActivity: '',
        media: ['Final Exam']
      }
    ],

    weights: [
      { id: 'quiz', name: 'Quizzes', when: 'Throughout Semester', max: 10, defaultVal: 8 },
      { id: 'lab', name: 'Lab / Practical Workshops', when: 'Throughout Semester', max: 20, defaultVal: 16 },
      { id: 'midterm', name: 'Midterm Examination', when: 'Week 9', max: 20, defaultVal: 15 },
      { id: 'final', name: 'Final Examination', when: 'Week 17', max: 20, defaultVal: 15 },
      { id: 'assign', name: 'Assignments & Responsibility', when: 'Throughout Semester', max: 10, defaultVal: 9 },
      { id: 'group', name: 'Group Activities & Project', when: 'Throughout Semester', max: 10, defaultVal: 8 },
      { id: 'attend', name: 'Attendance & Punctuality', when: 'Throughout Semester', max: 10, defaultVal: 9 }
    ],

    grades: [
      { range: '80–100', min: 80, letter: 'A', meaning: 'Excellent', gpa: '4.0' },
      { range: '75–79', min: 75, letter: 'B+', meaning: 'Very Good', gpa: '3.5' },
      { range: '70–74', min: 70, letter: 'B', meaning: 'Good', gpa: '3.0' },
      { range: '65–69', min: 65, letter: 'C+', meaning: 'Fairly Good', gpa: '2.5' },
      { range: '60–64', min: 60, letter: 'C', meaning: 'Fair', gpa: '2.0' },
      { range: '55–59', min: 55, letter: 'D+', meaning: 'Poor', gpa: '1.5' },
      { range: '50–54', min: 50, letter: 'D', meaning: 'Very Poor', gpa: '1.0' },
      { range: '0–49', min: 0, letter: 'E', meaning: 'Fail', gpa: '0.0' }
    ],

    tools: [
      { cat: 'LMS', name: 'Google Classroom', desc: 'Central hub for lecture slides, lab worksheets, announcements, and submissions.' },
      { cat: 'Project Management', name: 'Jira & Trello', desc: 'Agile boards, Sprint Backlog, Planning Poker, and Burndown Charts.' },
      { cat: 'Modeling', name: 'draw.io', desc: 'System architecture diagrams and UML Class Diagrams.' },
      { cat: 'IDE', name: 'VS Code', desc: 'Primary development environment for coding and refactoring labs.' },
      { cat: 'AI Assistants', name: 'ChatGPT / Claude / Copilot', desc: 'AI-assisted analysis, SOLID reviews, test generation, and CI/CD workflows.' },
      { cat: 'Testing', name: 'Postman & Playwright', desc: 'API testing and automated end-to-end software testing.' },
      { cat: 'Code Quality', name: 'SonarQube', desc: 'Static code analysis, quality gates, and Technical Debt inspection.' },
      { cat: 'CI/CD', name: 'GitHub Actions & GitLab CI', desc: 'Automated pipelines for continuous integration and modern software delivery.' }
    ],

    thaiRefs: [
      '<strong>Primary Material:</strong> Lecture Slides & Course Handouts for 4613240 Software Engineering by Asst. Prof. Sarapee Chulkaew (2026).',
      'Namfon Assawamekin. (2015). <em>Fundamentals of Software Engineering</em> (Thai ed.). Bangkok: SE-EDUCATION.',
      'Kitti Pakdeewattanakul & Panida Panichkul. (2008). <em>Software Engineering</em> (Thai ed.). Bangkok: KTP Comp & Consult.',
      'Kittipong Klomklom. (2009). <em>Object-Oriented Analysis and Design with UML</em> (Thai ed.). Bangkok: KTP Comp & Consult.'
    ],

    engRefs: [
      'Pressman, R. S. & Maxim, B. R. (2019). <em>Software Engineering: A Practitioner\'s Approach</em> (9th ed.). McGraw-Hill Education.',
      'Sommerville, I. (2015). <em>Software Engineering</em> (10th ed.). Pearson Education Limited.',
      'Fowler, M. (2018). <em>Refactoring: Improving the Design of Existing Code</em> (2nd ed.). Addison-Wesley.',
      'Martin, R. C. (2017). <em>Clean Architecture: A Craftsman\'s Guide to Software Structure and Design</em>. Prentice Hall.',
      'Gamma, E., Helm, R., Johnson, R., & Vlissides, J. (1994). <em>Design Patterns: Elements of Reusable Object-Oriented Software</em>. Addison-Wesley.',
      '<strong>Online Docs:</strong> <a href="https://www.atlassian.com/agile" target="_blank" rel="noopener noreferrer">Atlassian Agile Coach</a>, <a href="https://docs.github.com/actions" target="_blank" rel="noopener noreferrer">GitHub Actions Documentation</a>, <a href="https://docs.sonarsource.com/" target="_blank" rel="noopener noreferrer">SonarQube Documentation</a>'
    ]
  }
};

/* ==========================================================================
   Application State
   ========================================================================== */
const FONT_SIZES = ['sm', 'md', 'lg', 'xl'];

const CHAPTER_IMAGES = {
  'w1-2': 'images/ch1-principles.jpg',
  'w3-4': 'images/agile-design.jpg',
  'w5-6': 'images/ch3-solid.jpg',
  'w7-8': 'images/ch4-patterns.jpg',
  'w10-11': 'images/ch5-testing.jpg',
  'w12-13': 'images/ch6-sqa.jpg',
  'w14': 'images/testing-cicd.jpg',
  'w15': 'images/ch8-maintenance.jpg',
  'w16': 'images/ch9-presentation.jpg'
};

/* ==========================================================================
   Prioritized 5-Step Chapter Modules (Video, Game, Worksheet, Mini-Quiz)
   For ALL 9 Chapters (TH & EN)
   ========================================================================== */
/* ==========================================================================
   Built-in Custom Animated Teaching Videos (All 9 Chapters — 100% Offline)
   4 Structured Scenes per Chapter + Synchronized TH/EN Voice & Subtitles
   ========================================================================== */
const CHAPTER_VIDEOS = {
  'w1-2': {
    th: [
      {
        badge: 'ฉากที่ 1/4 • บทนำ',
        title: 'ทำไมเราจึงต้องมี "วิศวกรรมซอฟต์แวร์"?',
        points: [
          'ซอฟต์แวร์ขนาดใหญ่ไม่สามารถเขียนแบบลองผิดลองถูกคนเดียวได้',
          'วิศวกรรมซอฟต์แวร์ช่วยคุมคุณภาพ งบประมาณ และเวลาส่งมอบให้เป็นระบบ',
          'ฐานรากสำคัญที่สุดคือ A Quality Focus (การมุ่งเน้นคุณภาพ)'
        ],
        visualType: 'image',
        narration: 'ยินดีต้อนรับสู่บทที่ 1 หลักการวิศวกรรมซอฟต์แวร์ ซอฟต์แวร์สมัยใหม่มีความซับซ้อนสูง วิศวกรรมซอฟต์แวร์จึงช่วยให้เราพัฒนาซอฟต์แวร์ได้อย่างมีคุณภาพ ตรงเวลา และคุมงบประมาณได้ครับ'
      },
      {
        badge: 'ฉากที่ 2/4 • SE Framework',
        title: 'กรอบแนวคิด Process → Methods → Tools',
        points: [
          'Process: ขั้นตอนการทำงานของทีมตั้งแต่เก็บความต้องการจนถึงบำรุงรักษา',
          'Methods: เทคนิคเชิงวิศวกรรม เช่น การออกแบบ, UML, และการทดสอบ',
          'Tools: เครื่องมือช่วยงานอัตโนมัติ เช่น VS Code, Git, Jira และ AI'
        ],
        visualType: 'code',
        code: '[ SE Framework Layers ]\n───────────────────────────\n  Tools   : VS Code, Jira, AI\n  Methods : Design, UML, Test\n  Process : Agile / SDLC\n═══════════════════════════\n  Bedrock : A Quality Focus',
        narration: 'กรอบแนวคิดวิศวกรรมซอฟต์แวร์ประกอบด้วย 3 ชั้นหลัก บนฐานรากคุณภาพ ได้แก่ กระบวนการ วิธีการ และเครื่องมือช่วยพัฒนาครับ'
      },
      {
        badge: 'ฉากที่ 3/4 • กรณีศึกษาจริง',
        title: 'บทเรียนจากจรวด Ariane 5 Flight 501',
        points: [
          'นำโค้ดระบบนำร่องจาก Ariane 4 มาใช้ซ้ำโดยไม่ทดสอบกับค่าความเร็วใหม่',
          'เกิดการแปลงค่า 64-bit float เป็น 16-bit int จนเกิด Integer Overflow',
          'คอมพิวเตอร์สำรองรันโค้ดเดียวกันจึงล่มพร้อมกัน จรวดระเบิดใน 37 วินาที'
        ],
        visualType: 'code',
        code: '// Ariane 5 Overflow Lesson\nfloat64 horizVelocity = 32768.5;\n// Unsafe cast -> Overflow!\nint16 bh = (int16) horizVelocity;\n// Lesson: Always re-validate\n// reused code & handle errors!',
        narration: 'กรณีศึกษาจรวดแอเรียน 5 แสดงให้เห็นอันตรายของการนำโค้ดเก่ามาใช้โดยไม่ทดสอบซ้ำ จนเกิดตัวเลขล้นและระบบล่มภายใน 37 วินาทีครับ'
      },
      {
        badge: 'ฉากที่ 4/4 • แนวทางปฏิบัติ',
        title: 'จริยธรรม & การใช้ AI วิเคราะห์อย่างมีวิจารณญาณ',
        points: [
          'วิศวกรต้องยึดถือความปลอดภัยของผู้ใช้และประโยชน์สาธารณะเป็นหลัก',
          'ในใบงานบทที่ 1: วิเคราะห์กรณีศึกษาด้วยตนเองก่อน แล้วค่อยถาม ChatGPT/Claude',
          'เปรียบเทียบว่า AI สรุปจุดไหนดี และจุดไหนที่ AI พลาดหรือให้ข้อมูลไม่ครบ'
        ],
        visualType: 'image',
        narration: 'สำหรับใบงานบทที่ 1 ให้นักศึกษาวิเคราะห์กรณีศึกษาด้วยตนเองก่อน แล้วลองใช้แชทจีพีทีหรือคลอดช่วยวิเคราะห์ เพื่อเปรียบเทียบและฝึกคิดอย่างมีวิจารณญาณครับ'
      }
    ],
    en: [
      {
        badge: 'Scene 1/4 • Introduction',
        title: 'Why Do We Need Software Engineering?',
        points: [
          'Large-scale software cannot rely on ad-hoc coding alone.',
          'Software Engineering provides disciplined processes for quality, budget, and schedule.',
          'Everything rests on one foundation: A Quality Focus.'
        ],
        visualType: 'image',
        narration: 'Welcome to Chapter 1, Software Engineering Principles. Modern systems are complex, and software engineering gives us the discipline to deliver reliable software on time and on budget.'
      },
      {
        badge: 'Scene 2/4 • SE Framework',
        title: 'Process → Methods → Tools',
        points: [
          'Process: Defines the workflow from requirements to maintenance.',
          'Methods: Technical practices including design, UML, and testing.',
          'Tools: Automated support such as VS Code, Git, Jira, and AI.'
        ],
        visualType: 'code',
        code: '[ SE Framework Layers ]\n───────────────────────────\n  Tools   : VS Code, Jira, AI\n  Methods : Design, UML, Test\n  Process : Agile / SDLC\n═══════════════════════════\n  Bedrock : A Quality Focus',
        narration: 'The SE Framework combines three core layers on top of a quality focus: Process, Methods, and Tools.'
      },
      {
        badge: 'Scene 3/4 • Real Case Study',
        title: 'Lessons from Ariane 5 Flight 501',
        points: [
          'Navigation code from Ariane 4 was reused without re-validating new flight trajectories.',
          'Converting a 64-bit float into a 16-bit integer triggered an uncaught overflow.',
          'Both primary and backup computers ran identical code and failed at 37 seconds.'
        ],
        visualType: 'code',
        code: '// Ariane 5 Overflow Lesson\nfloat64 horizVelocity = 32768.5;\n// Unsafe cast -> Overflow!\nint16 bh = (int16) horizVelocity;\n// Lesson: Always re-validate\n// reused code & handle errors!',
        narration: 'The Ariane 5 disaster shows why blindly reusing legacy code without re-validation and exception handling can be catastrophic.'
      },
      {
        badge: 'Scene 4/4 • Lab Walkthrough',
        title: 'Ethics & Critical AI Analysis',
        points: [
          'Software engineers prioritize user safety and public interest.',
          'In Lab 1: Analyze a software failure case yourself before prompting ChatGPT or Claude.',
          'Compare where AI adds insight and where human engineering judgment is essential.'
        ],
        visualType: 'image',
        narration: 'In Lab 1, analyze your chosen software failure independently first, then compare your findings against ChatGPT or Claude critically.'
      }
    ]
  },

  'w3-4': {
    th: [
      {
        badge: 'ฉากที่ 1/4 • ภาพรวม',
        title: 'การบริหารโครงการซอฟต์แวร์แบบ Agile',
        points: [
          'แบ่งงานใหญ่ให้เป็นรอบสั้น ๆ (Sprint 1–2 สัปดาห์) เพื่อส่งมอบงานได้เร็ว',
          'รับมือการเปลี่ยนแปลงความต้องการของผู้ใช้ได้ดีกว่าแบบดั้งเดิม',
          'เน้นการสื่อสารสั้น กระชับ ในทีมผ่าน Daily Scrum ทุกวัน'
        ],
        visualType: 'image',
        narration: 'บทที่ 2 การบริหารโครงการซอฟต์แวร์แบบอาจายล์ ช่วยให้ทีมแบ่งงานออกเป็นรอบสั้น ๆ ส่งมอบคุณค่าได้ต่อเนื่อง และปรับตัวตามความต้องการได้รวดเร็วครับ'
      },
      {
        badge: 'ฉากที่ 2/4 • การประมาณการ',
        title: 'Story Points & Planning Poker',
        points: [
          'ใช้เลขลำดับ Fibonacci (1, 2, 3, 5, 8, 13) วัดความซับซ้อนสัมพัทธ์ของงาน',
          'ทุกคนในทีมโหวตการ์ดพร้อมกันเพื่อป้องกันอคติจากการคล้อยตามคนแรก',
          'ถ้าคะแนนต่างกันมาก ให้คุยเหตุผลแล้วโหวตใหม่จนเห็นพ้องต้องกัน'
        ],
        visualType: 'code',
        code: '[ Planning Poker Scale ]\n  1–2 pts : งานเล็ก ชัดเจน\n  3–5 pts : งานปานกลาง 1–2 วัน\n  8–13pts : ซับซ้อน/เสี่ยงสูง\n            → ควรแตกเป็นงานย่อย!',
        narration: 'สตอรีพอยต์และแพลนนิ่งโป๊กเกอร์ช่วยให้ทีมประเมินความซับซ้อนของงานร่วมกันอย่างโปร่งใส หากงานได้คะแนน 8 หรือ 13 ควรแตกเป็นงานย่อยครับ'
      },
      {
        badge: 'ฉากที่ 3/4 • Jira & Burndown',
        title: 'ติดตามงานด้วย Sprint Backlog & Burndown Chart',
        points: [
          'ย้ายการ์ดงานจาก To Do → In Progress → Done บนบอร์ด Jira / Trello',
          'ดูกราฟ Burndown Chart เพื่อเปรียบเทียบงานคงเหลือจริงกับเส้นแผน (Guideline)',
          'หากเส้นจริงอยู่สูงกว่าแผน แปลว่างานล่าช้า ต้องรีบแก้ปัญหาคอขวดทันที'
        ],
        visualType: 'code',
        code: 'Sprint Burndown (Points)\n40 |*.\n30 |  * .   (Ideal Guideline)\n20 |    *---* (Actual -> ช้ากว่าแผน!)\n10 |          *.\n 0 +-----------------> Days',
        narration: 'เบิร์นดาวน์ชาร์ตในจิราช่วยให้เห็นทันทีว่าทีมทำงานทันกำหนดหรือไม่ หากเส้นจริงลอยสูงกว่าเส้นแผน ต้องรีบช่วยกันปลดล็อกอุปสรรคครับ'
      },
      {
        badge: 'ฉากที่ 4/4 • Workshop',
        title: 'วิธีทำใบงานบทที่ 2 ให้ครบสมบูรณ์',
        points: [
          'สร้างบอร์ดโปรเจกต์กลุ่มใน Jira หรือ Trello พร้อม User Stories อย่างน้อย 6 ข้อ',
          'ลองใช้เครื่องมือ Planning Poker ในแท็บ Interactive Lab เพื่อโหวตคะแนนกับเพื่อน',
          'ระบุความเสี่ยงสำคัญ 2 ข้อพร้อมแผนรับมือ แล้วส่งลิงก์บอร์ดใน Google Classroom'
        ],
        visualType: 'image',
        narration: 'ในเวิร์กชอปบทที่ 2 ให้นักศึกษาสร้างสปรินต์แบ็กล็อกจริงในจิราหรือเทรลโล โหวตสตอรีพอยต์ด้วยแพลนนิ่งโป๊กเกอร์ แล้วส่งลิงก์บอร์ดในกูเกิลคลาสรูมครับ'
      }
    ],
    en: [
      {
        badge: 'Scene 1/4 • Overview',
        title: 'Agile Software Project Management',
        points: [
          'Break large projects into short 1–2 week Sprints for rapid delivery.',
          'Adapt smoothly to evolving user requirements and feedback.',
          'Stay aligned with brief Daily Scrum check-ins.'
        ],
        visualType: 'image',
        narration: 'Chapter 2 explores Agile Software Project Management, delivering working software iteratively in focused Sprints.'
      },
      {
        badge: 'Scene 2/4 • Estimation',
        title: 'Story Points & Planning Poker',
        points: [
          'Use Fibonacci numbers (1, 2, 3, 5, 8, 13) to estimate relative effort.',
          'Everyone reveals cards simultaneously to avoid anchoring bias.',
          'High scores (8–13) signal the team should split the story.'
        ],
        visualType: 'code',
        code: '[ Planning Poker Scale ]\n  1–2 pts : Small & clear\n  3–5 pts : Moderate (1–2 days)\n  8–13pts : Complex / High Risk\n            -> Split into smaller tasks!',
        narration: 'Story Points and Planning Poker help teams estimate complexity collaboratively without anchoring bias.'
      },
      {
        badge: 'Scene 3/4 • Jira & Burndown',
        title: 'Tracking Sprints with Burndown Charts',
        points: [
          'Move cards across To Do → In Progress → Done in Jira or Trello.',
          'Compare actual remaining points against the ideal Burndown guideline.',
          'If the actual line stays above ideal, inspect blockers early.'
        ],
        visualType: 'code',
        code: 'Sprint Burndown (Points)\n40 |*.\n30 |  * .   (Ideal Guideline)\n20 |    *---* (Actual -> Behind!)\n10 |          *.\n 0 +-----------------> Days',
        narration: 'A Burndown Chart gives instant visibility into Sprint progress so the team can resolve bottlenecks before the deadline.'
      },
      {
        badge: 'Scene 4/4 • Workshop',
        title: 'Completing Worksheet 2',
        points: [
          'Set up a Jira Scrum or Trello Kanban board with at least 6 User Stories.',
          'Use the built-in Planning Poker tool in Interactive Lab with your teammates.',
          'Document 2 project risks with mitigations and submit your board link.'
        ],
        visualType: 'image',
        narration: 'For Worksheet 2, build your team Sprint Backlog in Jira or Trello, run Planning Poker, and submit your link on Google Classroom.'
      }
    ]
  },

  'w5-6': {
    th: [
      {
        badge: 'ฉากที่ 1/4 • แนวคิดออกแบบ',
        title: 'High Cohesion & Low Coupling',
        points: [
          'High Cohesion: ฟังก์ชันภายในคลาสเดียวกันต้องทำงานที่เกี่ยวข้องกันอย่างชัดเจน',
          'Low Coupling: แต่ละโมดูลพึ่งพากันให้น้อยที่สุด แก้จุดหนึ่งไม่กระทบทั้งระบบ',
          'เป็นหัวใจสำคัญที่ทำให้โค้ดอ่านง่าย ทดสอบง่าย และต่อยอดได้เร็ว'
        ],
        visualType: 'image',
        narration: 'บทที่ 3 การออกแบบซอฟต์แวร์ หัวใจหลักคือการเกาะกลุ่มสูงและการพึ่งพาต่ำ เพื่อให้แต่ละโมดูลชัดเจนและแก้ไขได้โดยไม่กระทบส่วนอื่นครับ'
      },
      {
        badge: 'ฉากที่ 2/4 • SOLID 5 ข้อ',
        title: 'รู้จักหลักการออกแบบ SOLID ทั้ง 5 ข้อ',
        points: [
          'S (Single Responsibility): 1 คลาส มี 1 หน้าที่รับผิดชอบหลัก',
          'O (Open/Closed): เปิดรับการขยายฟีเจอร์ใหม่ ปิดการแก้โค้ดเดิม',
          'L (Liskov), I (Interface Segregation), D (Dependency Inversion)'
        ],
        visualType: 'code',
        code: 'S - Single Responsibility\nO - Open / Closed\nL - Liskov Substitution\nI - Interface Segregation\nD - Dependency Inversion',
        narration: 'หลักการโซลิดทั้ง 5 ข้อ ช่วยวางโครงสร้างโค้ดเชิงวัตถุให้ยืดหยุ่น โดยเฉพาะข้อเอส หนึ่งคลาสหนึ่งหน้าที่ และข้อโอ เปิดรับการขยายโดยไม่แก้โค้ดเดิมครับ'
      },
      {
        badge: 'ฉากที่ 3/4 • ตัวอย่างโค้ด',
        title: 'ตัวอย่างแก้โค้ดที่ละเมิด SRP',
        points: [
          'แบบไม่ดี: OrderManager ทำทั้งคิดเงิน, เซฟลง DB, และส่งอีเมลในคลาสเดียว',
          'แบบดี: แยกหน้าที่ออกเป็น 3 คลาสอิสระ เพื่อให้ง่ายต่อการทดสอบและแก้ไข',
          'ช่วยลดโอกาสเกิดบั๊กเมื่อต้องเปลี่ยนระบบส่งอีเมลหรือฐานข้อมูล'
        ],
        visualType: 'code',
        code: '// ❌ Bad (Violates SRP)\nclass OrderManager {\n  calcTotal(); saveDB(); sendMail();\n}\n// ✅ Good (High Cohesion)\nclass OrderCalculator { calcTotal(); }\nclass OrderRepository { save(); }\nclass EmailNotifier   { send(); }',
        narration: 'ดูตัวอย่างโค้ดด้านขวา แทนที่จะยัดทุกอย่างไว้ในออร์เดอร์เมเนเจอร์ เราแยกออกเป็นสามคลาสตามหน้าที่ ทำให้แต่ละคลาสดูแลและทดสอบได้ง่ายมากครับ'
      },
      {
        badge: 'ฉากที่ 4/4 • AI + SonarQube',
        title: 'ตรวจโค้ดด้วยตนเอง + AI + SonarQube',
        points: [
          'ลองวิเคราะห์โค้ดตัวอย่างด้วยตนเองก่อน แล้วค่อยใช้ Copilot/ChatGPT ช่วยตรวจ',
          'นำผลจาก AI มาเทียบกับ SonarQube และวาดโครงสร้างใหม่ด้วย draw.io',
          'ตรวจสอบเสมอว่าโค้ดที่ AI เสนอนั้นซับซ้อนเกินจำเป็นหรือไม่'
        ],
        visualType: 'image',
        narration: 'ในแล็บบทที่ 3 ให้นักศึกษาเปรียบเทียบการตรวจโซลิดด้วยตนเอง กับผลจากเอไอและโซนาร์คิวบ์ พร้อมวาดโครงสร้างใหม่ในดรอว์ดอตไอโอครับ'
      }
    ],
    en: [
      {
        badge: 'Scene 1/4 • Core Concept',
        title: 'High Cohesion & Low Coupling',
        points: [
          'High Cohesion: Keep closely related responsibilities together inside one module.',
          'Low Coupling: Minimize dependencies between modules so changes stay isolated.',
          'Results in cleaner, testable, and maintainable architectures.'
        ],
        visualType: 'image',
        narration: 'Chapter 3 covers Software Design Principles, centered on High Cohesion and Low Coupling for maintainable systems.'
      },
      {
        badge: 'Scene 2/4 • SOLID',
        title: 'The 5 SOLID Design Principles',
        points: [
          'S: Single Responsibility — one reason to change per class.',
          'O: Open/Closed — extend behavior without editing stable code.',
          'L: Liskov Substitution, I: Interface Segregation, D: Dependency Inversion.'
        ],
        visualType: 'code',
        code: 'S - Single Responsibility\nO - Open / Closed\nL - Liskov Substitution\nI - Interface Segregation\nD - Dependency Inversion',
        narration: 'The five SOLID principles guide clean object-oriented design, preventing rigid and fragile codebases.'
      },
      {
        badge: 'Scene 3/4 • Code Example',
        title: 'Fixing an SRP Violation',
        points: [
          'Bad: OrderManager computes totals, saves to DB, and sends emails.',
          'Good: Split into OrderCalculator, OrderRepository, and EmailNotifier.',
          'Each class can now be unit-tested and updated independently.'
        ],
        visualType: 'code',
        code: '// ❌ Bad (Violates SRP)\nclass OrderManager {\n  calcTotal(); saveDB(); sendMail();\n}\n// ✅ Good (High Cohesion)\nclass OrderCalculator { calcTotal(); }\nclass OrderRepository { save(); }\nclass EmailNotifier   { send(); }',
        narration: 'Splitting OrderManager into three cohesive classes immediately lowers coupling and simplifies unit testing.'
      },
      {
        badge: 'Scene 4/4 • AI + SonarQube',
        title: 'Auditing Code with AI & SonarQube',
        points: [
          'Audit sample code yourself first, then prompt Copilot or ChatGPT.',
          'Cross-check AI suggestions against SonarQube warnings.',
          'Diagram your improved architecture in draw.io.'
        ],
        visualType: 'image',
        narration: 'In Lab 3, compare your manual SOLID review against AI suggestions and SonarQube results.'
      }
    ]
  },

  'w7-8': {
    th: [
      {
        badge: 'ฉากที่ 1/4 • แนวคิด',
        title: 'ทำไมต้องใช้ Design Patterns?',
        points: [
          'คือ "แม่แบบการแก้ปัญหาที่พิสูจน์แล้ว" สำหรับปัญหาการออกแบบที่พบบ่อย',
          'ช่วยให้นักพัฒนาสื่อสารกันเข้าใจทันทีด้วยคำศัพท์มาตรฐานเดียวกัน',
          'แบ่งเป็น 3 กลุ่มหลัก: Creational, Structural, Behavioral (+ Anti-Patterns)'
        ],
        visualType: 'image',
        narration: 'บทที่ 4 รูปแบบการออกแบบซอฟต์แวร์ หรือดีไซน์แพตเทิร์น คือแนวทางแก้ปัญหาที่ผ่านการพิสูจน์แล้ว ช่วยให้ทีมออกแบบระบบได้อย่างมีมาตรฐานครับ'
      },
      {
        badge: 'ฉากที่ 2/4 • 3 กลุ่มหลัก',
        title: 'Creational • Structural • Behavioral',
        points: [
          'Creational: จัดการการสร้างออบเจกต์ (Singleton, Factory Method, Builder)',
          'Structural: จัดโครงสร้างเชื่อมคลาสเข้าด้วยกัน (Adapter, Facade, Decorator)',
          'Behavioral: จัดการการสื่อสารและพฤติกรรม (Observer, Strategy, Command)'
        ],
        visualType: 'code',
        code: '[ GoF Pattern Categories ]\n• Creational : Factory, Singleton\n• Structural : Adapter, Facade\n• Behavioral : Observer, Strategy\n• Avoid!     : God Object (Anti-Pattern)',
        narration: 'ดีไซน์แพตเทิร์นแบ่งเป็นสามกลุ่มหลัก คือกลุ่มสร้างออบเจกต์ กลุ่มโครงสร้าง และกลุ่มพฤติกรรม พร้อมเรียนรู้แอนตีแพตเทิร์นที่ควรหลีกเลี่ยงครับ'
      },
      {
        badge: 'ฉากที่ 3/4 • ตัวอย่างจริง',
        title: 'Strategy Pattern สำหรับระบบชำระเงิน',
        points: [
          'แทนที่จะเขียน if-else ยาวเหยียดเพื่อเลือกวิธีชำระเงิน',
          'สร้าง Interface `PaymentStrategy` แล้วแยกคลาส PromptPay / CreditCard',
          'เพิ่มช่องทางจ่ายเงินใหม่ในอนาคตได้ทันทีโดยไม่กระทบโค้ดเดิม (OCP)'
        ],
        visualType: 'code',
        code: 'interface PaymentStrategy { pay(amt); }\nclass PromptPay   implements PaymentStrategy\nclass CreditCard  implements PaymentStrategy\n\n// Swap strategy cleanly at runtime!\ncheckout.setStrategy(new PromptPay());\ncheckout.process(500);',
        narration: 'ตัวอย่างสแตรทีจีแพตเทิร์น ช่วยให้สลับวิธีชำระเงินระหว่างพร้อมเพย์และบัตรเครดิตได้อย่างยืดหยุ่นโดยไม่ต้องใช้คำสั่งอีฟเอลส์ยาวเหยียดครับ'
      },
      {
        badge: 'ฉากที่ 4/4 • Lab & draw.io',
        title: 'วาด Class Diagram & วิพากษ์ผลจาก AI',
        points: [
          'ลองอธิบายโจทย์ให้ AI แนะนำ Pattern และร่างแผนภาพคลาสเบื้องต้น',
          'ตรวจสอบลูกศรความสัมพันธ์ (Inheritance, Composition, Association) ให้ถูกต้อง',
          'วาดแผนภาพฉบับสมบูรณ์ใน draw.io พร้อมวิจารณ์จุดที่ AI เสนอถูก/ผิด'
        ],
        visualType: 'image',
        narration: 'ในเวิร์กชอปบทที่ 4 ให้นักศึกษาใช้เอไอช่วยร่างคลาสไดอะแกรม แล้วนำมาปรับแก้ให้ถูกต้องในดรอว์ดอตไอโอพร้อมวิพากษ์ผลครับ'
      }
    ],
    en: [
      {
        badge: 'Scene 1/4 • Overview',
        title: 'Why Use Software Design Patterns?',
        points: [
          'Proven reusable blueprints for recurring software design problems.',
          'Creates a shared architectural vocabulary across engineering teams.',
          'Grouped into Creational, Structural, and Behavioral patterns.'
        ],
        visualType: 'image',
        narration: 'Chapter 4 introduces Software Design Patterns — proven architectural solutions to recurring design challenges.'
      },
      {
        badge: 'Scene 2/4 • 3 Categories',
        title: 'Creational • Structural • Behavioral',
        points: [
          'Creational: Flexible object creation (Factory, Singleton, Builder).',
          'Structural: Composing classes cleanly (Adapter, Facade, Decorator).',
          'Behavioral: Object communication (Observer, Strategy, Command).'
        ],
        visualType: 'code',
        code: '[ GoF Pattern Categories ]\n• Creational : Factory, Singleton\n• Structural : Adapter, Facade\n• Behavioral : Observer, Strategy\n• Avoid!     : God Object (Anti-Pattern)',
        narration: 'GoF patterns span Creational, Structural, and Behavioral families, alongside Anti-Patterns to avoid.'
      },
      {
        badge: 'Scene 3/4 • Example',
        title: 'Strategy Pattern for Payments',
        points: [
          'Eliminate sprawling if-else chains for payment methods.',
          'Define a PaymentStrategy interface with PromptPay & CreditCard classes.',
          'Add new payment channels without modifying checkout logic.'
        ],
        visualType: 'code',
        code: 'interface PaymentStrategy { pay(amt); }\nclass PromptPay   implements PaymentStrategy\nclass CreditCard  implements PaymentStrategy\n\ncheckout.setStrategy(new PromptPay());\ncheckout.process(500);',
        narration: 'The Strategy Pattern lets us swap payment algorithms cleanly at runtime while respecting Open/Closed design.'
      },
      {
        badge: 'Scene 4/4 • Lab & draw.io',
        title: 'UML Class Diagrams & AI Critique',
        points: [
          'Ask AI to suggest a pattern and draft an initial Class Diagram.',
          'Verify UML arrows (inheritance, composition, dependency) yourself.',
          'Build the polished diagram in draw.io and critique AI accuracy.'
        ],
        visualType: 'image',
        narration: 'In Lab 4, refine an AI-drafted Class Diagram in draw.io and document your critique of the AI output.'
      }
    ]
  },

  'w10-11': {
    th: [
      {
        badge: 'ฉากที่ 1/4 • ระดับการทดสอบ',
        title: 'พีระมิดการทดสอบ (Levels of Testing)',
        points: [
          'Unit Testing: ทดสอบฟังก์ชันย่อย (เร็วที่สุด ควรมีจำนวนมากที่สุด)',
          'Integration Testing: ทดสอบการเชื่อมต่อระหว่างโมดูล / API / ฐานข้อมูล',
          'System & Acceptance (UAT): ทดสอบทั้งระบบตรงตามความต้องการผู้ใช้จริง'
        ],
        visualType: 'image',
        narration: 'บทที่ 5 การทดสอบซอฟต์แวร์ เริ่มจากการเข้าใจระดับการทดสอบทั้งสี่ขั้น ตั้งแต่ยูนิตเทสต์ อินทิเกรชัน ซิสเต็ม ไปจนถึงยูเอทีครับ'
      },
      {
        badge: 'ฉากที่ 2/4 • เทคนิคออกแบบ',
        title: 'Black-Box (EP & BVA) vs White-Box',
        points: [
          'Equivalence Partitioning (EP): แบ่งกลุ่มข้อมูลนำเข้าที่ให้พฤติกรรมเหมือนกัน',
          'Boundary Value Analysis (BVA): เจาะทดสอบค่าที่ขอบเขต (เช่น 17, 18, 60, 61)',
          'White-Box: ทดสอบเส้นทางเงื่อนไข (Branch / Path Coverage) ในโค้ด'
        ],
        visualType: 'code',
        code: '[ BVA Example: Credits 1..22 ]\n• Invalid Low  : 0   -> Reject\n• Valid Min    : 1   -> Pass\n• Valid Max    : 22  -> Pass\n• Invalid High : 23  -> Reject',
        narration: 'เทคนิคบาวดารีแวลูแอนะไลซิสช่วยจับบั๊กที่ซ่อนอยู่ตามขอบเขตข้อมูล เช่น ขอบล่างและขอบบนของจำนวนหน่วยกิตลงทะเบียนครับ'
      },
      {
        badge: 'ฉากที่ 3/4 • Postman API',
        title: 'ทดสอบ REST API ด้วย Postman',
        points: [
          'ส่ง HTTP Request (GET, POST, PUT, DELETE) พร้อม Header และ JSON Body',
          'ตรวจสอบ HTTP Status Code (200 OK, 201 Created, 400 Bad Request, 404)',
          'เขียนสคริปต์ตรวจอัตโนมัติในแท็บ Tests ของ Postman และทดสอบ UI ด้วย Playwright'
        ],
        visualType: 'code',
        code: 'POST /api/courses/register\nBody: { "studentId": "66101", "credits": 23 }\n\n// Postman Test Assertion\npm.test("Reject >22 credits", () => {\n  pm.response.to.have.status(400);\n});',
        narration: 'ในโพสต์แมน เราส่งคำขอเอพีไอและเขียนสคริปต์ตรวจสอบสถานะตอบกลับอัตโนมัติ เช่น การปฏิเสธเมื่อหน่วยกิตเกิน 22 หน่วยกิตครับ'
      },
      {
        badge: 'ฉากที่ 4/4 • AI Test Cases',
        title: 'ใช้ AI สร้าง Test Case & ตรวจความครบถ้วน',
        points: [
          'ป้อน Requirements ให้ AI ร่าง Test Case ทั้งกรณีปกติและกรณีผิดพลาด',
          'ตรวจสอบว่า AI ลืม Edge Case สำคัญ (เช่น ค่าว่าง, ค่าติดลบ) หรือไม่',
          'ส่งตาราง Test Case, Test Plan และผลทดสอบ Postman ใน Google Classroom'
        ],
        visualType: 'image',
        narration: 'ในแล็บบทที่ 5 ให้นักศึกษาป้อนความต้องการให้เอไอช่วยร่างเทสต์เคส แล้วตรวจสอบความครอบคลุมก่อนรันทดสอบจริงในโพสต์แมนครับ'
      }
    ],
    en: [
      {
        badge: 'Scene 1/4 • Testing Levels',
        title: 'The Software Testing Pyramid',
        points: [
          'Unit Testing: Fast, isolated checks on individual functions.',
          'Integration Testing: Verifying API, module, and database interactions.',
          'System & UAT: End-to-end validation against real user requirements.'
        ],
        visualType: 'image',
        narration: 'Chapter 5 covers Software Testing, from fast Unit Tests at the base up to Integration, System, and Acceptance Testing.'
      },
      {
        badge: 'Scene 2/4 • Techniques',
        title: 'Black-Box (EP & BVA) vs White-Box',
        points: [
          'Equivalence Partitioning groups equivalent input classes.',
          'Boundary Value Analysis targets exact edges and off-by-one values.',
          'White-Box inspects internal code branches and execution paths.'
        ],
        visualType: 'code',
        code: '[ BVA Example: Credits 1..22 ]\n• Invalid Low  : 0   -> Reject\n• Valid Min    : 1   -> Pass\n• Valid Max    : 22  -> Pass\n• Invalid High : 23  -> Reject',
        narration: 'Boundary Value Analysis catches edge-case bugs by testing right on and just outside valid limits.'
      },
      {
        badge: 'Scene 3/4 • Postman API',
        title: 'API Testing with Postman',
        points: [
          'Send GET, POST, PUT, DELETE requests with JSON payloads.',
          'Verify HTTP status codes (200, 201, 400, 404) and response schema.',
          'Automate assertions in Postman Tests and E2E flows in Playwright.'
        ],
        visualType: 'code',
        code: 'POST /api/courses/register\nBody: { "studentId": "66101", "credits": 23 }\n\npm.test("Reject >22 credits", () => {\n  pm.response.to.have.status(400);\n});',
        narration: 'Postman lets us automate API assertions to verify both happy paths and validation errors.'
      },
      {
        badge: 'Scene 4/4 • AI Test Cases',
        title: 'AI-Assisted Test Case Generation',
        points: [
          'Feed requirements to AI to draft normal and negative Test Cases.',
          'Audit AI output for missing edge cases like nulls or boundary values.',
          'Submit your Test Plan and Postman collection on Google Classroom.'
        ],
        visualType: 'image',
        narration: 'In Lab 5, generate draft test cases with AI, refine edge-case coverage, and validate APIs in Postman.'
      }
    ]
  },

  'w12-13': {
    th: [
      {
        badge: 'ฉากที่ 1/4 • คุณภาพซอฟต์แวร์',
        title: 'มาตรฐานคุณภาพ ISO/IEC 25010',
        points: [
          'คุณภาพซอฟต์แวร์ไม่ได้วัดแค่ "รันผ่าน" แต่ต้องวัดครบ 8 คุณลักษณะหลัก',
          'ได้แก่ Functional Suitability, Performance, Compatibility, Usability',
          'และ Reliability, Security, Maintainability, Portability'
        ],
        visualType: 'image',
        narration: 'บทที่ 6 การประกันคุณภาพซอฟต์แวร์ ใช้มาตรฐานไอเอสโอ 25010 ประเมินคุณภาพครบทั้ง 8 ด้าน ตั้งแต่ความถูกต้อง ความปลอดภัย ไปจนถึงการบำรุงรักษาครับ'
      },
      {
        badge: 'ฉากที่ 2/4 • SQA & Code Review',
        title: 'การประกันคุณภาพและ Peer Code Review',
        points: [
          'SQA เน้นป้องกันปัญหาตั้งแต่กระบวนการพัฒนา ไม่ใช่รอแก้ตอนจบ',
          'Code Review ช่วยให้เพื่อนร่วมทีมช่วยตรวจจับจุดเสี่ยงและแชร์ความรู้',
          'ใช้ Checklist เพื่อให้การตรวจโค้ดมีมาตรฐานสม่ำเสมอ'
        ],
        visualType: 'code',
        code: '[ ISO/IEC 25010 Checklist ]\n✓ Functional Suitability\n✓ Performance Efficiency\n✓ Usability & Accessibility\n✓ Reliability & Security\n✓ Maintainability & Portability',
        narration: 'การทำโค้ดรีวิวควบคู่กับเช็กลิสต์มาตรฐานช่วยให้ทีมตรวจพบข้อบกพร่องได้เร็วและยกระดับคุณภาพซอฟต์แวร์ร่วมกันครับ'
      },
      {
        badge: 'ฉากที่ 3/4 • SonarQube',
        title: 'วิเคราะห์โค้ดแบบสถิตด้วย SonarQube',
        points: [
          'สแกนซอร์สโค้ดอัตโนมัติโดยไม่ต้องรันโปรแกรมจริง (Static Analysis)',
          'แยกปัญหาชัดเจน: Bugs, Vulnerabilities, Security Hotspots, Code Smells',
          'กำหนด Quality Gate (ผ่าน / ไม่ผ่าน) ก่อนนำโค้ดขึ้นระบบจริง'
        ],
        visualType: 'code',
        code: '[ SonarQube Quality Gate: PASSED ]\n• Bugs            : 0  (Rating A)\n• Vulnerabilities : 0  (Rating A)\n• Code Smells     : 3  (Rating A)\n• Duplications    : 1.2% (< 3%)',
        narration: 'โซนาร์คิวบ์ช่วยวิเคราะห์โค้ดแบบสถิต ชี้จุดบั๊ก ช่องโหว่ และโค้ดสเมลล์ พร้อมตั้งเกณฑ์ควอลิตีเกตก่อนปล่อยงานครับ'
      },
      {
        badge: 'ฉากที่ 4/4 • Workshop',
        title: 'ใบงานประเมินคุณภาพโปรเจกต์จริง',
        points: [
          'นำโปรเจกต์กลุ่มมาประเมินด้วย ISO/IEC 25010 Checklist',
          'รันสแกนด้วย SonarQube แล้วสรุปปัญหาสำคัญ 3 อันดับแรกที่ต้องแก้',
          'ส่งรายงาน SQA และภาพผลสแกนใน Google Classroom'
        ],
        visualType: 'image',
        narration: 'ในเวิร์กชอปบทที่ 6 ให้นักศึกษาประเมินโปรเจกต์กลุ่มด้วยเช็กลิสต์ไอเอสโอ 25010 และโซนาร์คิวบ์ แล้วสรุปแผนปรับปรุงคุณภาพครับ'
      }
    ],
    en: [
      {
        badge: 'Scene 1/4 • Quality Standard',
        title: 'ISO/IEC 25010 Software Quality Model',
        points: [
          'Quality goes far beyond "it runs" — it spans 8 engineering dimensions.',
          'Functional Suitability, Performance Efficiency, Compatibility, Usability.',
          'Reliability, Security, Maintainability, and Portability.'
        ],
        visualType: 'image',
        narration: 'Chapter 6 introduces Software Quality Assurance using the 8-characteristic ISO/IEC 25010 quality standard.'
      },
      {
        badge: 'Scene 2/4 • SQA & Review',
        title: 'SQA & Structured Peer Code Review',
        points: [
          'SQA prevents defects across the process rather than fixing them late.',
          'Peer Code Reviews catch subtle logic bugs and spread team knowledge.',
          'Checklists ensure consistent, objective reviews.'
        ],
        visualType: 'code',
        code: '[ ISO/IEC 25010 Checklist ]\n✓ Functional Suitability\n✓ Performance Efficiency\n✓ Usability & Accessibility\n✓ Reliability & Security\n✓ Maintainability & Portability',
        narration: 'Pairing peer code reviews with standardized checklists keeps software quality consistently high.'
      },
      {
        badge: 'Scene 3/4 • SonarQube',
        title: 'Static Code Analysis with SonarQube',
        points: [
          'Analyzes source code automatically without executing the program.',
          'Reports Bugs, Vulnerabilities, Security Hotspots, and Code Smells.',
          'Enforces automated Quality Gates before production release.'
        ],
        visualType: 'code',
        code: '[ SonarQube Quality Gate: PASSED ]\n• Bugs            : 0  (Rating A)\n• Vulnerabilities : 0  (Rating A)\n• Code Smells     : 3  (Rating A)\n• Duplications    : 1.2% (< 3%)',
        narration: 'SonarQube inspects source code statically and enforces Quality Gates for security and maintainability.'
      },
      {
        badge: 'Scene 4/4 • Workshop',
        title: 'Auditing Your Team Project',
        points: [
          'Audit your project with the ISO/IEC 25010 Checklist.',
          'Run a SonarQube scan and prioritize the top 3 quality improvements.',
          'Submit your SQA report on Google Classroom.'
        ],
        visualType: 'image',
        narration: 'In Lab 6, evaluate your team repository using ISO/IEC 25010 and SonarQube, then submit your quality audit.'
      }
    ]
  },

  'w14': {
    th: [
      {
        badge: 'ฉากที่ 1/4 • DevOps & CI/CD',
        title: 'การส่งมอบซอฟต์แวร์สมัยใหม่ (CI/CD)',
        points: [
          'CI (Continuous Integration): รวมโค้ดบ่อย ๆ พร้อม Build & Test อัตโนมัติ',
          'CD (Continuous Delivery/Deployment): ส่งมอบซอฟต์แวร์สู่ผู้ใช้อย่างต่อเนื่อง',
          'DevOps เชื่อมทีมพัฒนา (Dev) และปฏิบัติการ (Ops) ทำงานร่วมกันเป็นเนื้อเดียว'
        ],
        visualType: 'image',
        narration: 'บทที่ 7 ซีไอซีดีและเดฟออปส์ ช่วยเปลี่ยนการส่งมอบซอฟต์แวร์จากการทำด้วยมือที่เสี่ยงผิดพลาด ให้เป็นกระบวนการอัตโนมัติที่รวดเร็วและเสถียรครับ'
      },
      {
        badge: 'ฉากที่ 2/4 • Pipeline Flow',
        title: 'ขั้นตอนการทำงานของ CI/CD Pipeline',
        points: [
          '1. Trigger: เมื่อมีการ `git push` หรือเปิด Pull Request',
          '2. Build & Test: ติดตั้ง Dependencies, ตรวจ Lint และรัน Automated Tests',
          '3. Deploy: หากผ่านทั้งหมด จึงนำขึ้นเซิร์ฟเวอร์หรือ GitHub Pages อัตโนมัติ'
        ],
        visualType: 'code',
        code: 'git push main\n   │\n   ▼\n[ Build & Lint ] ──► [ Run Tests ]\n                           │ (Pass)\n                           ▼\n                    [ Auto Deploy ]',
        narration: 'เมื่อนักพัฒนาพุชโค้ดขึ้นกิตฮับ ไปป์ไลน์จะทำงานอัตโนมัติตั้งแต่บิลด์ ตรวจโค้ด รันเทสต์ จนถึงดีพลอยขึ้นระบบจริงครับ'
      },
      {
        badge: 'ฉากที่ 3/4 • YAML จริง',
        title: 'โครงสร้างไฟล์ GitHub Actions (.yml)',
        points: [
          'เก็บไฟล์ไว้ที่ `.github/workflows/ci.yml` ใน Repository',
          'กำหนด `on:` (เหตุการณ์กระตุ้น), `jobs:` และ `steps:` ให้ชัดเจน',
          'ระวังการเว้นวรรค (Indentation) ของ YAML ซึ่งเป็นจุดที่ผิดพลาดบ่อยที่สุด'
        ],
        visualType: 'code',
        code: 'name: SE Classroom CI\non: [push]\njobs:\n  verify:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: node --check script.js',
        narration: 'ตัวอย่างไฟล์วายเอเอ็มแอลของกิตฮับแอ็กชันส์ด้านขวา จะสั่งตรวจสอบความถูกต้องของสคริปต์อัตโนมัติทุกครั้งที่มีการพุชโค้ดครับ'
      },
      {
        badge: 'ฉากที่ 4/4 • AI Lab',
        title: 'ทดลอง Deploy จริง & บันทึกผลการช่วยของ AI',
        points: [
          'ให้ AI ช่วยสร้าง YAML Workflow แล้วลองรันจริงบนแท็บ Actions ของ GitHub',
          'หาก Workflow ขึ้นสีแดง (Failed) ให้นำ Error Log มาวิเคราะห์และแก้ร่วมกับ AI',
          'จดบันทึกว่า AI สร้างส่วนไหนถูก และส่วนไหนที่เราต้องแก้เอง'
        ],
        visualType: 'image',
        narration: 'ในแล็บบทที่ 7 ให้นักศึกษารันกิตฮับแอ็กชันส์จริง และบันทึกสิ่งที่เอไอสร้างถูกหรือผิดลงในใบงานครับ'
      }
    ],
    en: [
      {
        badge: 'Scene 1/4 • DevOps & CI/CD',
        title: 'Modern Software Delivery (CI/CD)',
        points: [
          'CI: Frequently merge code with automated builds and tests.',
          'CD: Deliver and deploy verified builds continuously.',
          'DevOps unites Development and Operations for reliable releases.'
        ],
        visualType: 'image',
        narration: 'Chapter 7 covers CI/CD and DevOps, turning manual error-prone releases into fast automated pipelines.'
      },
      {
        badge: 'Scene 2/4 • Pipeline Flow',
        title: 'Anatomy of a CI/CD Pipeline',
        points: [
          '1. Trigger on git push or Pull Request.',
          '2. Build, lint, and execute automated test suites.',
          '3. Automatically deploy only when all quality checks pass.'
        ],
        visualType: 'code',
        code: 'git push main\n   │\n   ▼\n[ Build & Lint ] ──► [ Run Tests ]\n                           │ (Pass)\n                           ▼\n                    [ Auto Deploy ]',
        narration: 'Every push automatically triggers build, test, and deployment stages with zero manual steps.'
      },
      {
        badge: 'Scene 3/4 • Live YAML',
        title: 'GitHub Actions Workflow Syntax',
        points: [
          'Store workflows inside .github/workflows/ci.yml.',
          'Define triggers (on:), jobs, runners, and ordered steps.',
          'Watch YAML indentation carefully — it is the #1 beginner pitfall.'
        ],
        visualType: 'code',
        code: 'name: SE Classroom CI\non: [push]\njobs:\n  verify:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: node --check script.js',
        narration: 'This concise YAML workflow checks JavaScript syntax automatically on every push to GitHub.'
      },
      {
        badge: 'Scene 4/4 • AI Lab',
        title: 'Live Deployment & AI Debug Log',
        points: [
          'Ask AI to draft your YAML workflow and run it live on GitHub Actions.',
          'Debug any failed runs using error logs and AI assistance.',
          'Log what AI got right versus what required manual fixes.'
        ],
        visualType: 'image',
        narration: 'In Lab 7, deploy a live GitHub Actions workflow and record what AI generated accurately versus what you fixed.'
      }
    ]
  },

  'w15': {
    th: [
      {
        badge: 'ฉากที่ 1/4 • การบำรุงรักษา',
        title: '4 ประเภทของการบำรุงรักษาซอฟต์แวร์',
        points: [
          'Corrective: แก้ไขบั๊กที่พบหลังใช้งานจริง',
          'Adaptive: ปรับระบบให้รองรับ OS, Browser หรือ API เวอร์ชันใหม่',
          'Perfective & Preventive: เพิ่มประสิทธิภาพและปรับโครงสร้างป้องกันปัญหาอนาคต'
        ],
        visualType: 'image',
        narration: 'บทที่ 8 การบำรุงรักษาซอฟต์แวร์ ซึ่งเป็นช่วงที่ใช้ต้นทุนมากที่สุดของวงจรชีวิตซอฟต์แวร์ แบ่งออกเป็น 4 ประเภทหลักครับ'
      },
      {
        badge: 'ฉากที่ 2/4 • Technical Debt',
        title: 'หนี้ทางเทคนิค (Technical Debt) คืออะไร?',
        points: [
          'เปรียบเสมือน "หนี้การเงิน" ที่เกิดจากการเลือกวิธีเขียนโค้ดแบบลัดเพื่อรีบส่งงาน',
          'ยิ่งปล่อยไว้นาน "ดอกเบี้ย" ยิ่งเพิ่ม ทำให้เพิ่มฟีเจอร์ใหม่ช้าลงและบั๊กเยอะขึ้น',
          'เราชำระหนี้นี้ได้ด้วยการ Refactoring อย่างค่อยเป็นค่อยไป'
        ],
        visualType: 'code',
        code: '[ Technical Debt Formula ]\nQuick Shortcut Today\n  + No Tests / Duplicated Code\n  = Slower Features Tomorrow\n\nSolution: Incremental Refactoring!',
        narration: 'หนี้ทางเทคนิคเกิดจากการรีบเขียนโค้ดแบบลัด ยิ่งปล่อยไว้นานยิ่งเพิ่มต้นทุนการแก้ไขในอนาคต เราจึงต้องทยอยปรับโครงสร้างโค้ดอยู่เสมอครับ'
      },
      {
        badge: 'ฉากที่ 3/4 • Refactoring',
        title: 'ตัวอย่าง Refactoring อย่างปลอดภัย',
        points: [
          'ปรับโครงสร้างภายในให้สะอาดขึ้นโดย "ไม่เปลี่ยนพฤติกรรมภายนอก"',
          'ใช้ Extract Method แยกฟังก์ชันยาว ๆ เป็นฟังก์ชันย่อยที่สื่อความหมาย',
          'ต้องรัน Automated Tests ทุกครั้งหลังแก้เพื่อยืนยันว่าของเดิมไม่พัง'
        ],
        visualType: 'code',
        code: '// ❌ Before (Hard to read)\nif (u.age>=18 && u.cr<=22 && !u.ban) { ... }\n\n// ✅ After (Refactored & Clear)\nfunction canRegister(user) {\n  return user.age >= 18 && user.cr <= 22 && !user.ban;\n}\nif (canRegister(u)) { ... }',
        narration: 'การรีแฟกเตอริงที่ดี เช่น การแยกเงื่อนไขซับซ้อนออกมาเป็นฟังก์ชันที่ชื่อชัดเจน ช่วยให้โค้ดอ่านเข้าใจทันทีโดยผลลัพธ์ยังเหมือนเดิมครับ'
      },
      {
        badge: 'ฉากที่ 4/4 • AI Lab',
        title: 'ประเมินแผน Refactoring ที่ AI เสนอ',
        points: [
          'หลีกเลี่ยงกับดัก "ลบเขียนใหม่ทั้งหมด" (Full Rewrite) เพราะเสี่ยงสูงมาก',
          'ให้ AI เสนอ Refactoring Plan แล้วประเมินว่าแผนนั้นปลอดภัยและคุ้มค่าหรือไม่',
          'สรุปเหตุผลการตัดสินใจลงใบงานส่งใน Google Classroom'
        ],
        visualType: 'image',
        narration: 'ในแล็บบทที่ 8 ให้นักศึกษาประเมินแผนรีแฟกเตอริงที่เอไอเสนอ ว่าปลอดภัยและเหมาะกับการนำไปใช้จริงหรือไม่ครับ'
      }
    ],
    en: [
      {
        badge: 'Scene 1/4 • Maintenance',
        title: '4 Types of Software Maintenance',
        points: [
          'Corrective: Fixing bugs discovered in production.',
          'Adaptive: Updating software for new OS, browsers, or APIs.',
          'Perfective & Preventive: Improving performance and preventing future failures.'
        ],
        visualType: 'image',
        narration: 'Chapter 8 examines Software Maintenance, the longest and costliest phase of the software lifecycle.'
      },
      {
        badge: 'Scene 2/4 • Technical Debt',
        title: 'Understanding Technical Debt',
        points: [
          'Like financial debt, shortcuts taken for speed incur ongoing interest.',
          'Unpaid debt slows feature delivery and increases regression bugs.',
          'Pay down debt steadily through disciplined refactoring.'
        ],
        visualType: 'code',
        code: '[ Technical Debt Formula ]\nQuick Shortcut Today\n  + No Tests / Duplicated Code\n  = Slower Features Tomorrow\n\nSolution: Incremental Refactoring!',
        narration: 'Technical debt compounds over time; incremental refactoring is how engineering teams keep velocity healthy.'
      },
      {
        badge: 'Scene 3/4 • Refactoring',
        title: 'Safe Incremental Refactoring',
        points: [
          'Improve internal code clarity without changing external behavior.',
          'Use Extract Method to turn complex conditions into readable functions.',
          'Always verify behavior with Automated Tests after each step.'
        ],
        visualType: 'code',
        code: '// ❌ Before\nif (u.age>=18 && u.cr<=22 && !u.ban) { ... }\n\n// ✅ After (Refactored)\nfunction canRegister(user) {\n  return user.age >= 18 && user.cr <= 22 && !user.ban;\n}\nif (canRegister(u)) { ... }',
        narration: 'Extracting readable helper functions clarifies intent without altering program behavior.'
      },
      {
        badge: 'Scene 4/4 • AI Lab',
        title: 'Evaluating AI Refactoring Plans',
        points: [
          'Avoid risky overnight Full Rewrites whenever incremental refactoring works.',
          'Have AI propose a Refactoring Plan and critique its safety.',
          'Submit your technical debt worksheet on Google Classroom.'
        ],
        visualType: 'image',
        narration: 'In Lab 8, critically evaluate an AI-generated refactoring plan for safety and maintainability.'
      }
    ]
  },

  'w16': {
    th: [
      {
        badge: 'ฉากที่ 1/4 • ภาพรวมทั้งวิชา',
        title: 'เส้นทางทั้งหมดที่เราเรียนใน 4613240',
        points: [
          'วางแผนด้วย Agile/Jira → ออกแบบด้วย SOLID & Patterns → ทดสอบด้วย Postman',
          'ประกันคุณภาพด้วย ISO/IEC 25010 & SonarQube → ส่งมอบด้วย GitHub Actions',
          'ดูแลระยะยาวด้วย Refactoring และใช้ AI เป็นผู้ช่วยอย่างมีวิจารณญาณ'
        ],
        visualType: 'image',
        narration: 'บทที่ 9 สรุปรายวิชา ตลอดทั้งเทอมนักศึกษาได้ฝึกครบวงจรวิศวกรรมซอฟต์แวร์สมัยใหม่ ตั้งแต่การวางแผน ออกแบบ ทดสอบ ไปจนถึงการส่งมอบและบำรุงรักษาครับ'
      },
      {
        badge: 'ฉากที่ 2/4 • เทคนิคนำเสนอ',
        title: 'โครงสร้างการนำเสนอโครงงานกลุ่ม (10–15 นาที)',
        points: [
          '1. ปัญหาและเป้าหมายของระบบ + แผน Sprint ใน Jira/Trello',
          '2. สถาปัตยกรรม, SOLID/Design Patterns และ Class Diagram',
          '3. สาธิตระบบจริง (Live Demo) + ผลทดสอบ Postman, SonarQube & CI/CD'
        ],
        visualType: 'code',
        code: '[ Winning Project Pitch ]\n• 2 min : Problem & Agile Plan\n• 3 min : Architecture & Patterns\n• 5 min : Live Software Demo!\n• 3 min : QA, Tests & CI/CD Proof\n• 2 min : Q&A + Peer Feedback',
        narration: 'การนำเสนอโครงงานที่ดีควรกระชับ เห็นทั้งสถาปัตยกรรม การสาธิตระบบจริง และหลักฐานการทดสอบคุณภาพซอฟต์แวร์ครับ'
      },
      {
        badge: 'ฉากที่ 3/4 • เส้นทางอาชีพ',
        title: 'เส้นทางอาชีพสาย Software Engineering',
        points: [
          'Full-Stack / Frontend / Backend Developer — สร้างผลิตภัณฑ์และ API',
          'QA / Test Automation Engineer — เชี่ยวชาญการทดสอบและคุณภาพระบบ',
          'DevOps / Cloud Engineer & Software Architect — ดูแล Pipeline และสถาปัตยกรรม'
        ],
        visualType: 'code',
        code: '[ SE Career Tracks ]\nJunior SE (0–2 yrs)\n  └─► Mid-Level SE (2–5 yrs)\n        └─► Senior SE (5+ yrs)\n              ├── Staff / Architect (Tech)\n              └── Engineering Manager (Lead)',
        narration: 'สายงานวิศวกรรมซอฟต์แวร์เปิดกว้างมาก ทั้งสายพัฒนาเว็บ สายทดสอบคุณภาพ สายเดฟออปส์ และเติบโตต่อได้ทั้งสายสถาปนิกและผู้บริหารทีมครับ'
      },
      {
        badge: 'ฉากที่ 4/4 • เตรียมสอบปลายภาค',
        title: 'พร้อมสู่สัปดาห์ที่ 16 & สอบปลายภาคสัปดาห์ที่ 17',
        points: [
          'ทบทวนครบทุกบทด้วย Flashcards 3D และ Quiz รวมในแท็บ Interactive Lab',
          'ทดลองกรอกคะแนนเก็บใน Grade Simulator เพื่อตั้งเป้าหมายเกรด A',
          'ขอให้นักศึกษาทุกคนประสบความสำเร็จในการนำเสนอและสอบปลายภาคครับ!'
        ],
        visualType: 'image',
        narration: 'อย่าลืมใช้แฟลชการ์ดและแบบทดสอบบนเว็บไซต์นี้ช่วยทบทวนก่อนสอบปลายภาคในสัปดาห์ที่ 17 นะครับ ขอให้ทุกคนโชคดีครับ'
      }
    ],
    en: [
      {
        badge: 'Scene 1/4 • Course Recap',
        title: 'Your Full 4613240 Software Engineering Journey',
        points: [
          'Agile & Jira Planning → SOLID & Design Patterns → Postman Testing.',
          'ISO/IEC 25010 & SonarQube SQA → GitHub Actions CI/CD.',
          'Technical Debt Refactoring & Critical AI-Assisted Engineering.'
        ],
        visualType: 'image',
        narration: 'Chapter 9 wraps up our entire Software Engineering lifecycle, from Agile planning and clean design to testing, QA, and automated delivery.'
      },
      {
        badge: 'Scene 2/4 • Presentation Guide',
        title: 'Delivering a Strong Group Project Pitch',
        points: [
          '1. Problem statement & Agile Sprint Backlog highlights.',
          '2. Architecture, SOLID/Design Patterns, and UML Class Diagram.',
          '3. Live Demo + Postman, SonarQube, and CI/CD evidence.'
        ],
        visualType: 'code',
        code: '[ Winning Project Pitch ]\n• 2 min : Problem & Agile Plan\n• 3 min : Architecture & Patterns\n• 5 min : Live Software Demo!\n• 3 min : QA, Tests & CI/CD Proof\n• 2 min : Q&A + Peer Feedback',
        narration: 'Structure your group pitch clearly with a live demo and concrete testing and quality evidence.'
      },
      {
        badge: 'Scene 3/4 • Career Paths',
        title: 'Software Engineering Career Tracks',
        points: [
          'Frontend, Backend, Full-Stack & Mobile Engineering.',
          'QA / Test Automation Engineering & Security Engineering.',
          'DevOps / Cloud Engineering, Software Architect & Engineering Manager.'
        ],
        visualType: 'code',
        code: '[ SE Career Tracks ]\nJunior SE (0–2 yrs)\n  └─► Mid-Level SE (2–5 yrs)\n        └─► Senior SE (5+ yrs)\n              ├── Staff / Architect (Tech)\n              └── Engineering Manager (Lead)',
        narration: 'Software engineering offers rich career tracks across development, QA, DevOps, architecture, and leadership.'
      },
      {
        badge: 'Scene 4/4 • Final Exam Prep',
        title: 'Ready for Week 16 & Week 17 Final Exam',
        points: [
          'Review all concepts using 3D Flashcards and Chapter Quizzes.',
          'Check your target score with the Grade Simulator.',
          'Best of luck on your presentation and final examination!'
        ],
        visualType: 'image',
        narration: 'Use the flashcards and quizzes on this portal to review for your Week 17 final exam. Good luck!'
      }
    ]
  }
};

function stopVideoPlayback() {
  if (state.videoTimer) {
    clearTimeout(state.videoTimer);
    state.videoTimer = null;
  }
  state.videoPlaying = false;
  if (window.speechSynthesis) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
}

function speakScene(text, onDone) {
  if (!state.videoVoice || !window.speechSynthesis) {
    state.videoTimer = setTimeout(onDone, 6500);
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = state.lang === 'th' ? 'th-TH' : 'en-US';
    utter.rate = state.lang === 'th' ? 1.02 : 1.0;
    utter.onend = () => {
      if (state.videoPlaying) state.videoTimer = setTimeout(onDone, 700);
    };
    utter.onerror = () => {
      if (state.videoPlaying) state.videoTimer = setTimeout(onDone, 6000);
    };
    window.speechSynthesis.speak(utter);
  } catch (e) {
    state.videoTimer = setTimeout(onDone, 6500);
  }
}

const CHAPTER_MODULES = {
  'w1-2': {
    game: {
      th: {
        badge: '🎮 เกมบทที่ 1: นักสืบ Software Failure',
        prompt: 'เหตุการณ์จรวด Ariane 5 ระเบิดหลังปล่อยเพียง 37 วินาที เกิดจากสาเหตุหลักข้อใดทางวิศวกรรมซอฟต์แวร์?',
        opts: ['อินเทอร์เน็ตล่มระหว่างปล่อยจรวด', 'นำโค้ดเดิมมาใช้โดยไม่ทดสอบซ้ำจนเกิด Integer Overflow (64-bit → 16-bit)', 'แบตเตอรี่จรวดหมดกลางอากาศ', 'ลืมติดตั้งระบบปฏิบัติการ'],
        ans: 1,
        exp: 'ถูกต้อง! การนำโค้ดจาก Ariane 4 มาใช้ซ้ำใน Ariane 5 โดยไม่ทวนสอบข้อกำหนดใหม่ ทำให้เกิด Integer Overflow'
      },
      en: {
        badge: '🎮 Ch.1 Game: Software Failure Detective',
        prompt: 'What was the primary software engineering root cause of the Ariane 5 Flight 501 explosion?',
        opts: ['Internet outage during launch', 'Unvalidated legacy code reuse causing 64-bit to 16-bit Integer Overflow', 'Low rocket battery', 'Missing OS installation'],
        ans: 1,
        exp: 'Correct! Reusing Ariane 4 code without re-validating against Ariane 5 flight parameters caused an uncaught Integer Overflow.'
      }
    },
    worksheet: {
      th: {
        title: '📋 ใบงานที่ 1: วิเคราะห์กรณีศึกษา Software Failure & เปรียบเทียบ AI',
        steps: [
          'เลือกกรณีศึกษาความล้มเหลวของซอฟต์แวร์จริง 1 เหตุการณ์ (เช่น Ariane 5, Therac-25 หรือ CrowdStrike)',
          'วิเคราะห์สาเหตุหลัก (Root Cause) และบทเรียนด้าน Process / Methods / Tools ด้วยตนเองก่อน',
          'นำโจทย์ไปถาม ChatGPT หรือ Claude แล้วเปรียบเทียบจุดที่ AI วิเคราะห์ตรง/ต่างจากตนเอง',
          'สรุปเป็นรายงานสั้น 1 หน้า ส่งใน Google Classroom'
        ],
        prompt: 'ช่วยวิเคราะห์กรณีศึกษาความล้มเหลวของซอฟต์แวร์ Ariane 5 Flight 501 โดยแยกสาเหตุตามกรอบ SE Framework (Process, Methods, Tools) พร้อมสรุปบทเรียนด้านจริยธรรมวิศวกรรมซอฟต์แวร์ 3 ข้อ'
      },
      en: {
        title: '📋 Worksheet 1: Software Failure Case Study & AI Comparison',
        steps: [
          'Select 1 real-world Software Failure case (e.g., Ariane 5, Therac-25, or CrowdStrike).',
          'Independently analyze Root Causes and lessons across Process, Methods, and Tools.',
          'Prompt ChatGPT or Claude on the same case and critically compare AI outputs vs. your own.',
          'Submit your 1-page comparison summary on Google Classroom.'
        ],
        prompt: 'Analyze the Ariane 5 Flight 501 software failure using the SE Framework (Process, Methods, Tools) and summarize 3 key software engineering ethics lessons.'
      }
    },
    quiz: {
      th: [
        { q: 'ชั้นฐานราก (Bedrock) ที่รองรับ Process, Methods และ Tools ใน SE Framework คือข้อใด?', opts: ['A Quality Focus (การมุ่งเน้นคุณภาพ)', 'Hardware Speed', 'Marketing Plan', 'Social Media'], ans: 0, exp: 'SE Framework วางอยู่บนฐานรากของการมุ่งเน้นคุณภาพ (A Quality Focus)' },
        { q: 'จริยธรรมวิศวกรรมซอฟต์แวร์ให้ความสำคัญกับเรื่องใดมากที่สุด?', opts: ['เขียนโค้ดให้สั้นที่สุดเสมอ', 'ความปลอดภัย ประโยชน์สาธารณะ และความรับผิดชอบต่อผู้ใช้', 'ซ่อนบั๊กไว้ไม่ให้ลูกค้าเห็น', 'ไม่ใช้เครื่องมือใด ๆ'], ans: 1, exp: 'วิศวกรซอฟต์แวร์ต้องยึดถือความปลอดภัยและประโยชน์สาธารณะ (Public Interest) เป็นสำคัญ' }
      ],
      en: [
        { q: 'What is the bedrock layer supporting Process, Methods, and Tools in the SE Framework?', opts: ['A Quality Focus', 'Hardware Speed', 'Marketing Plan', 'Social Media'], ans: 0, exp: 'The SE Framework rests upon a commitment to quality (A Quality Focus).' },
        { q: 'What is the highest priority in Software Engineering Ethics?', opts: ['Shortest code possible', 'Public safety, welfare, and professional accountability', 'Hiding software defects', 'Avoiding modern tools'], ans: 1, exp: 'Software engineers must act consistently with the public interest and user safety.' }
      ]
    }
  },

  'w3-4': {
    game: {
      th: {
        badge: '🎮 เกมบทที่ 2: Agile Sprint Master',
        prompt: 'ทีมของคุณมี User Story ที่ซับซ้อนและยังไม่ชัดเจนเรื่อง API ภายนอก ควรให้คะแนน Story Point แบบใดใน Planning Poker?',
        opts: ['1 คะแนน (ง่ายมาก)', '2 คะแนน (ทำเสร็จใน 1 ชม.)', '8 หรือ 13 คะแนน (ซับซ้อน/มีความเสี่ยงสูง ควรแตกงานย่อย)', '0 คะแนน (ไม่ต้องทำ)'],
        ans: 2,
        exp: 'เยี่ยมมาก! งานที่ซับซ้อนและมีความไม่แน่นอนสูงจะได้ Story Point สูง (8–13) เพื่อเป็นสัญญาณให้ทีมแตก Story เป็นงานย่อย'
      },
      en: {
        badge: '🎮 Ch.2 Game: Agile Sprint Master',
        prompt: 'Your team has a complex User Story with uncertain third-party API behavior. What Story Point estimate fits best?',
        opts: ['1 point (trivial)', '2 points (very easy)', '8 or 13 points (high complexity/risk — consider splitting)', '0 points'],
        ans: 2,
        exp: 'Great! High Fibonacci points (8–13) signal complexity and risk, prompting the team to break the story down.'
      }
    },
    worksheet: {
      th: {
        title: '📋 ใบงานที่ 2: วางแผน Sprint Backlog & Burndown Chart ใน Jira/Trello',
        steps: [
          'สร้างโปรเจกต์ Scrum ใน Jira (หรือ Kanban Board ใน Trello) สำหรับโครงงานกลุ่ม',
          'เขียน User Stories อย่างน้อย 6 รายการ พร้อมประเมิน Story Points ด้วย Planning Poker',
          'จัดลำดับความสำคัญเข้า Sprint Backlog (Sprint 1 — 2 สัปดาห์)',
          'จำลองการอัปเดตสถานะงานเพื่อดู Burndown Chart แล้วแนบลิงก์บอร์ดส่งใน Google Classroom'
        ],
        prompt: ''
      },
      en: {
        title: '📋 Worksheet 2: Sprint Backlog & Burndown Chart in Jira/Trello',
        steps: [
          'Create a Scrum project in Jira (or Kanban Board in Trello) for your team project.',
          'Write at least 6 User Stories and estimate Story Points via Planning Poker.',
          'Prioritize items into Sprint Backlog (Sprint 1 — 2 weeks).',
          'Update task progress to inspect the Burndown Chart and submit your board link on Google Classroom.'
        ],
        prompt: ''
      }
    },
    quiz: {
      th: [
        { q: 'ถ้าเส้นกราฟจริงใน Burndown Chart อยู่ "สูงกว่า" เส้นแนวทาง (Guideline) ตลอดสัปดาห์ แปลว่าอะไร?', opts: ['งานเสร็จเร็วกว่ากำหนด', 'งานคืบหน้าช้ากว่าแผน อาจไม่ทันจบ Sprint', 'ไม่ต้องทำ Daily Scrum', 'Story Point เป็นศูนย์'], ans: 1, exp: 'เส้นจริงอยู่สูงกว่าเส้น Guideline แปลว่ายังมีงานเหลือมากกว่าที่วางแผนไว้ ต้องรีบปรับแผนหรือลดอุปสรรค' },
        { q: 'ข้อใดคือหน้าที่หลักของ Risk Management ในโครงการซอฟต์แวร์?', opts: ['ระบุ ประเมิน และวางแผนรับมือความเสี่ยงล่วงหน้า', 'รอให้ระบบล่มก่อนแล้วค่อยแก้', 'ตัดขั้นตอนการทดสอบออก', 'เพิ่มจำนวนฟีเจอร์เรื่อย ๆ'], ans: 0, exp: 'การบริหารความเสี่ยงช่วยลดโอกาสและผลกระทบก่อนที่ปัญหาจะเกิดขึ้นจริง' }
      ],
      en: [
        { q: 'If the actual line on a Sprint Burndown Chart stays ABOVE the ideal guideline, what does it indicate?', opts: ['Ahead of schedule', 'Behind schedule — more work remains than planned', 'Sprint is finished', 'Zero technical debt'], ans: 1, exp: 'Being above the guideline means remaining effort is higher than planned, signaling a risk of missing the Sprint goal.' },
        { q: 'What is the core purpose of Software Risk Management?', opts: ['Proactively identify, assess, and mitigate risks', 'Wait for failures in production', 'Skip testing phases', 'Add unplanned scope'], ans: 0, exp: 'Risk management identifies and mitigates threats before they derail the project.' }
      ]
    }
  },

  'w5-6': {
    videos: [
      {
        tool: 'SOLID • Clean Code',
        vid: 'WBPxN2C_PNg',
        th: { title: 'สรุปหลักการออกแบบ SOLID ทั้ง 5 ข้อใน 5 นาที', desc: 'ทำความเข้าใจ SRP, OCP, LSP, ISP และ DIP ด้วยภาพตัวอย่างเข้าใจง่าย ก่อนลงมือตรวจโค้ดใน Lab บทที่ 3' },
        en: { title: 'SOLID Principles Explained in 5 Minutes', desc: 'Clear visual breakdown of SRP, OCP, LSP, ISP, and DIP before auditing sample code in Chapter 3 Lab.' }
      }
    ],
    game: {
      th: {
        badge: '🎮 เกมบทที่ 3: SOLID Code Clinic',
        prompt: 'คลาส `OrderManager` ทำทั้งคำนวณราคา, บันทึกลงฐานข้อมูล, ส่งอีเมล และพิมพ์ใบเสร็จ PDF คลาสนี้ละเมิดหลักการ SOLID ข้อใดมากที่สุด?',
        opts: ['S — Single Responsibility Principle (SRP)', 'L — Liskov Substitution Principle', 'I — Interface Segregation Principle', 'D — Dependency Inversion Principle'],
        ans: 0,
        exp: 'แม่นมาก! คลาสเดียวรับผิดชอบหลายหน้าที่เกินไป ละเมิด SRP ควรแยกเป็น OrderCalculator, OrderRepository, EmailService และ InvoicePrinter'
      },
      en: {
        badge: '🎮 Ch.3 Game: SOLID Code Clinic',
        prompt: 'A single `OrderManager` class calculates totals, writes to SQL, sends emails, and exports PDFs. Which SOLID principle is violated?',
        opts: ['S — Single Responsibility Principle (SRP)', 'L — Liskov Substitution Principle', 'I — Interface Segregation Principle', 'D — Dependency Inversion Principle'],
        ans: 0,
        exp: 'Spot on! Having multiple unrelated responsibilities violates SRP; split it into cohesive single-purpose classes.'
      }
    },
    worksheet: {
      th: {
        title: '📋 ใบงานที่ 3: ตรวจหาการละเมิด SOLID ด้วยตนเอง + AI + SonarQube',
        steps: [
          'เปิดโค้ดตัวอย่างที่อาจารย์มอบหมาย แล้วระบุจุดที่ละเมิด SOLID และจุดที่ Coupling สูงด้วยตนเอง',
          'ใช้ GitHub Copilot Chat หรือ ChatGPT วิเคราะห์โค้ดเดียวกันและเสนอโค้ดที่ปรับปรุงแล้ว',
          'เปรียบเทียบผลจาก AI กับการวิเคราะห์ตนเองและผลจาก SonarQube พร้อมวาดแผนภาพโครงสร้างใหม่ใน draw.io',
          'ส่งไฟล์รายงานเปรียบเทียบและโค้ดใหม่ใน Google Classroom'
        ],
        prompt: 'ช่วยวิเคราะห์โค้ดต่อไปนี้ว่าละเมิดหลักการ SOLID ข้อใดบ้าง อธิบายเหตุผลทีละข้อ และเสนอโค้ดที่ปรับปรุงให้มี High Cohesion และ Low Coupling'
      },
      en: {
        title: '📋 Worksheet 3: SOLID Audit with Self-Review, AI & SonarQube',
        steps: [
          'Inspect the sample code independently to spot SOLID violations and tight coupling.',
          'Prompt GitHub Copilot Chat or ChatGPT to audit the same code and propose improvements.',
          'Compare AI results with your review and SonarQube findings, and diagram the improved structure in draw.io.',
          'Submit your comparison report and refactored code on Google Classroom.'
        ],
        prompt: 'Analyze the following code for SOLID principle violations, explain each issue clearly, and propose a refactored version with High Cohesion and Low Coupling.'
      }
    },
    quiz: {
      th: [
        { q: 'โครงสร้างซอฟต์แวร์ที่ดีควรมีลักษณะการเกาะกลุ่มและการพึ่งพาอย่างไร?', opts: ['Low Cohesion, High Coupling', 'High Cohesion, Low Coupling', 'Low Cohesion, Low Coupling', 'High Cohesion, High Coupling'], ans: 1, exp: 'ซอฟต์แวร์ที่ดีควรมี High Cohesion (ภายในโมดูลทำงานสอดคล้องกัน) และ Low Coupling (พึ่งพาโมดูลอื่นน้อย)' },
        { q: 'Open/Closed Principle (OCP) แนะนำการเพิ่มฟีเจอร์ใหม่อย่างไร?', opts: ['เปิดรับการขยาย (Extension) โดยไม่ต้องแก้โค้ดเดิมที่เสถียรแล้ว', 'ลบโค้ดเดิมทิ้งทั้งหมด', 'เขียนทุกอย่างไว้ในฟังก์ชัน main()', 'ห้ามสร้างคลาสเพิ่ม'], ans: 0, exp: 'OCP ช่วยลดโอกาสเกิดบั๊กในโค้ดเดิมเมื่อต้องเพิ่มความสามารถใหม่' }
      ],
      en: [
        { q: 'What combination characterizes a well-designed modular software architecture?', opts: ['Low Cohesion, High Coupling', 'High Cohesion, Low Coupling', 'Low Cohesion, Low Coupling', 'High Cohesion, High Coupling'], ans: 1, exp: 'High Cohesion and Low Coupling make modules easier to maintain, test, and reuse.' },
        { q: 'How does the Open/Closed Principle (OCP) guide adding new features?', opts: ['Open for extension, closed for modifying existing stable code', 'Rewrite all existing code', 'Put all logic in one function', 'Avoid abstractions'], ans: 0, exp: 'OCP minimizes regressions by extending behavior via interfaces/polymorphism rather than editing tested code.' }
      ]
    }
  },

  'w7-8': {
    videos: [
      {
        tool: 'Design Patterns • UML',
        vid: 'tv-_1er1mWI',
        th: { title: 'สรุป 10 Design Patterns ยอดนิยมใน 10 นาที (Fireship)', desc: 'เห็นภาพรวม Creational, Structural และ Behavioral Patterns เช่น Singleton, Factory, Observer และ Strategy' },
        en: { title: '10 Design Patterns Explained in 10 Minutes (Fireship)', desc: 'Fast-paced visual overview of Creational, Structural, and Behavioral patterns with practical examples.' }
      }
    ],
    game: {
      th: {
        badge: '🎮 เกมบทที่ 4: Design Pattern Detective',
        prompt: 'ระบบแจ้งเตือนข่าวสารต้องการให้เมื่อมีประกาศใหม่ ผู้สมัครรับข่าวสารทุกคนได้รับแจ้งเตือนอัตโนมัติ ควรเลือกใช้ Pattern ใด?',
        opts: ['Singleton Pattern', 'Observer Pattern (Behavioral)', 'Adapter Pattern', 'God Object (Anti-Pattern)'],
        ans: 1,
        exp: 'ถูกต้อง! Observer Pattern ออกแบบมาเพื่อความสัมพันธ์แบบ 1-to-many เมื่อ Subject เปลี่ยนแปลง Observers ทุกตัวจะได้รับแจ้งเตือนทันที'
      },
      en: {
        badge: '🎮 Ch.4 Game: Design Pattern Detective',
        prompt: 'When a new announcement is posted, all subscribed students should be notified automatically. Which pattern fits best?',
        opts: ['Singleton Pattern', 'Observer Pattern (Behavioral)', 'Adapter Pattern', 'God Object (Anti-Pattern)'],
        ans: 1,
        exp: 'Correct! The Observer Pattern defines a one-to-many dependency so all subscribers are notified automatically.'
      }
    },
    worksheet: {
      th: {
        title: '📋 ใบงานที่ 4: เลือก Design Pattern & วาด Class Diagram ด้วย draw.io',
        steps: [
          'อ่านโจทย์สถานการณ์ปัญหา แล้วอธิบายโจทย์ให้ AI แนะนำ Design Pattern ที่เหมาะสม',
          'ให้ AI ร่าง Class Diagram เบื้องต้น แล้วนำมาตรวจสอบความถูกต้องด้วยตนเอง',
          'ปรับปรุงและวาด Class Diagram ฉบับสมบูรณ์ด้วย draw.io พร้อมระบุความสัมพันธ์ให้ถูกต้อง',
          'เขียนบทวิจารณ์ 3 ข้อว่า AI แนะนำถูก/พลาดตรงจุดใด และส่งใน Google Classroom'
        ],
        prompt: 'จากโจทย์ระบบชำระเงินที่รองรับทั้ง PromptPay, บัตรเครดิต และ Mobile Banking ควรใช้ Design Pattern ใด พร้อมอธิบายเหตุผลและโครงสร้าง Class Diagram'
      },
      en: {
        title: '📋 Worksheet 4: Design Pattern Selection & UML Class Diagram',
        steps: [
          'Prompt AI with the assigned scenario to recommend an appropriate Design Pattern.',
          'Have AI draft an initial Class Diagram, then verify relationships and design soundness yourself.',
          'Refine and draw the final UML Class Diagram in draw.io.',
          'Write 3 critique points on AI accuracy and submit on Google Classroom.'
        ],
        prompt: 'For a payment system supporting PromptPay, Credit Card, and Mobile Banking, which Design Pattern is most appropriate? Explain why and outline the Class Diagram.'
      }
    },
    quiz: {
      th: [
        { q: 'Adapter Pattern จัดอยู่ใน Design Pattern กลุ่มใด?', opts: ['Creational Patterns', 'Structural Patterns', 'Behavioral Patterns', 'Anti-Patterns'], ans: 1, exp: 'Adapter Pattern อยู่ในกลุ่ม Structural Patterns ใช้เชื่อมต่ออินเทอร์เฟซที่เข้ากันไม่ได้ให้ทำงานร่วมกันได้' },
        { q: 'ข้อใดเป็นตัวอย่างของ Anti-Pattern ที่ควรหลีกเลี่ยง?', opts: ['Strategy Pattern', 'Factory Method', 'God Object / Spaghetti Code', 'Observer Pattern'], ans: 2, exp: 'God Object (คลาสเดียวทำทุกอย่าง) และ Spaghetti Code เป็น Anti-Pattern ที่ทำให้ระบบดูแลรักษายากมาก' }
      ],
      en: [
        { q: 'Which category does the Adapter Pattern belong to?', opts: ['Creational Patterns', 'Structural Patterns', 'Behavioral Patterns', 'Anti-Patterns'], ans: 1, exp: 'Adapter is a Structural Pattern that allows incompatible interfaces to collaborate.' },
        { q: 'Which of the following is an Anti-Pattern to avoid?', opts: ['Strategy Pattern', 'Factory Method', 'God Object / Spaghetti Code', 'Observer Pattern'], ans: 2, exp: 'God Object and Spaghetti Code are classic Anti-Patterns that severely hurt maintainability.' }
      ]
    }
  },

  'w10-11': {
    videos: [
      {
        tool: 'Postman • API Testing',
        vid: 'VywxIQ2ZXw4',
        th: { title: 'คอร์สเริ่มต้นทดสอบ API ด้วย Postman (freeCodeCamp)', desc: 'เรียนรู้การส่ง Request (GET/POST/PUT/DELETE), ตรวจ Status Code และสร้าง Test Scripts ใน Postman' },
        en: { title: 'Postman Beginner\'s Course — API Testing (freeCodeCamp)', desc: 'Hands-on guide covering HTTP requests, collections, status checks, and automated API tests.' }
      }
    ],
    game: {
      th: {
        badge: '🎮 เกมบทที่ 5: QA Bug Hunter',
        prompt: 'ช่องกรอกอายุรับค่าได้ 18–60 ปี ถ้าใช้เทคนิค Boundary Value Analysis (BVA) ควรเลือกทดสอบค่าขอบเขตชุดใด?',
        opts: ['25, 30, 40', '17, 18, 60, 61', '100, 200, 300', 'ทดสอบแค่เลข 35 ค่าเดียว'],
        ans: 1,
        exp: 'ยอดเยี่ยม! Boundary Value Analysis เน้นทดสอบค่าที่ขอบพอดี (18, 60) และค่าที่เกิน/ต่ำกว่าขอบเล็กน้อย (17, 61) เพราะบั๊กมักซ่อนอยู่ตรงขอบเขต'
      },
      en: {
        badge: '🎮 Ch.5 Game: QA Bug Hunter',
        prompt: 'An age field accepts 18–60. Using Boundary Value Analysis (BVA), which test values should you prioritize?',
        opts: ['25, 30, 40', '17, 18, 60, 61', '100, 200, 300', 'Only 35'],
        ans: 1,
        exp: 'Awesome! BVA targets exact boundaries (18, 60) and immediate off-by-one neighbors (17, 61) where defects cluster.'
      }
    },
    worksheet: {
      th: {
        title: '📋 ใบงานที่ 5: ออกแบบ Test Case + ทดสอบ API ด้วย Postman',
        steps: [
          'ป้อน Requirements ของระบบให้ AI ช่วยร่าง Test Case (ทั้ง Normal Case และ Edge Case)',
          'ตรวจสอบความครอบคลุม ปรับปรุง Test Case และจัดทำ Test Plan ให้ครบถ้วน',
          'เปิด Postman สร้าง Collection ทดสอบ API (GET, POST, Error 400/404) พร้อมจับภาพผลลัพธ์',
          'ส่งตาราง Test Case, Test Plan และไฟล์ Export Collection ใน Google Classroom'
        ],
        prompt: 'จาก Requirement "ระบบลงทะเบียนเรียนออนไลน์ที่ตรวจสอบหน่วยกิตสูงสุด 22 หน่วยกิต" ช่วยสร้างตาราง Test Case โดยใช้เทคนิค Equivalence Partitioning และ Boundary Value Analysis'
      },
      en: {
        title: '📋 Worksheet 5: Test Case Design & Postman API Testing',
        steps: [
          'Feed system requirements to AI to draft initial Test Cases (normal & edge cases).',
          'Review coverage, refine the Test Cases, and assemble a concise Test Plan.',
          'Run API requests (GET, POST, 400/404 checks) in Postman and capture test results.',
          'Submit your Test Plan and Postman Collection export on Google Classroom.'
        ],
        prompt: 'Given the requirement "Online course registration enforcing a maximum of 22 credits", generate a Test Case table using Equivalence Partitioning and Boundary Value Analysis.'
      }
    },
    quiz: {
      th: [
        { q: 'การทดสอบระดับใดที่ทดสอบการทำงานของฟังก์ชันหรือเมธอดย่อยทีละหน่วย?', opts: ['Unit Testing', 'System Testing', 'Acceptance Testing (UAT)', 'Deployment'], ans: 0, exp: 'Unit Testing เป็นระดับฐานล่างสุดที่ทดสอบหน่วยโค้ดย่อยที่สุดอย่างรวดเร็ว' },
        { q: 'Black-Box Testing แตกต่างจาก White-Box Testing อย่างไร?', opts: ['Black-Box ทดสอบจาก Input/Output ตาม Requirements โดยไม่ดูโค้ดภายใน', 'Black-Box ต้องอ่านซอร์สโค้ดทุกบรรทัด', 'ทั้งสองแบบเหมือนกันทุกประการ', 'Black-Box ใช้เฉพาะทดสอบฮาร์ดแวร์'], ans: 0, exp: 'Black-Box เน้นพฤติกรรมตามสเปก ส่วน White-Box เน้นโครงสร้างและเส้นทางในซอร์สโค้ด' }
      ],
      en: [
        { q: 'Which testing level verifies individual functions or methods in isolation?', opts: ['Unit Testing', 'System Testing', 'Acceptance Testing (UAT)', 'Deployment'], ans: 0, exp: 'Unit Testing forms the base of the test pyramid, verifying smallest code units.' },
        { q: 'How does Black-Box Testing differ from White-Box Testing?', opts: ['Black-Box tests inputs/outputs against requirements without inspecting internal code', 'Black-Box requires reading every line of source code', 'They are identical', 'Black-Box is only for hardware'], ans: 0, exp: 'Black-Box focuses on external specification behavior, whereas White-Box inspects internal code paths.' }
      ]
    }
  },

  'w12-13': {
    videos: [
      {
        tool: 'SonarQube • SQA',
        vid: '16zCTx6FC7k',
        th: { title: 'การใช้งาน SonarQube สำหรับวิเคราะห์โค้ดแบบสถิต (Static Analysis)', desc: 'สาธิตการตรวจหา Bugs, Vulnerabilities, Code Smells และอ่านค่าคุณภาพบน SonarQube Dashboard' },
        en: { title: 'How to Use SonarQube — Code Quality & Static Analysis', desc: 'Step-by-step walkthrough inspecting Bugs, Vulnerabilities, Code Smells, and Quality Gates.' }
      }
    ],
    game: {
      th: {
        badge: '🎮 เกมบทที่ 6: ISO/IEC 25010 Quality Inspector',
        prompt: 'เว็บไซต์รายวิชาโหลดหน้าเว็บเสร็จภายใน 0.8 วินาที และรองรับนักศึกษาเข้าพร้อมกัน 500 คนได้ดี คุณสมบัตินี้ตรงกับด้านใดของ ISO/IEC 25010?',
        opts: ['Performance Efficiency (ประสิทธิภาพ)', 'Portability (ความสามารถในการพกพา)', 'Compatibility (ความเข้ากันได้)', 'Security (ความปลอดภัย)'],
        ans: 0,
        exp: 'ถูกต้อง! เวลาตอบสนอง (Time Behaviour) และการใช้ทรัพยากรจัดอยู่ในด้าน Performance Efficiency ของ ISO/IEC 25010'
      },
      en: {
        badge: '🎮 Ch.6 Game: ISO/IEC 25010 Quality Inspector',
        prompt: 'A course portal loads in 0.8s and smoothly serves 500 concurrent students. Which ISO/IEC 25010 characteristic is this?',
        opts: ['Performance Efficiency', 'Portability', 'Compatibility', 'Security'],
        ans: 0,
        exp: 'Correct! Response time and resource utilization fall under Performance Efficiency in ISO/IEC 25010.'
      }
    },
    worksheet: {
      th: {
        title: '📋 ใบงานที่ 6: ประเมินคุณภาพด้วย ISO/IEC 25010 Checklist + SonarQube',
        steps: [
          'เลือกซอฟต์แวร์หรือโปรเจกต์กลุ่ม 1 ระบบ แล้วประเมินตาม ISO/IEC 25010 Checklist (8 ด้าน)',
          'ทำการ Code Review ร่วมกับเพื่อนในทีมเพื่อตรวจหาจุดเสี่ยงและ Code Smells',
          'ทดลองสแกนโค้ดด้วย SonarQube และบันทึกค่า Bugs, Vulnerabilities และ Maintainability Rating',
          'สรุปข้อเสนอแนะปรับปรุงคุณภาพและส่งใน Google Classroom'
        ],
        prompt: ''
      },
      en: {
        title: '📋 Worksheet 6: ISO/IEC 25010 Quality Audit & SonarQube Scan',
        steps: [
          'Evaluate your team project against the 8-characteristic ISO/IEC 25010 Checklist.',
          'Conduct a peer Code Review to identify defects and maintainability issues.',
          'Scan the repository with SonarQube and log Bugs, Vulnerabilities, and Code Smells.',
          'Submit your SQA Evaluation Report on Google Classroom.'
        ],
        prompt: ''
      }
    },
    quiz: {
      th: [
        { q: 'Static Code Analysis (การวิเคราะห์โค้ดแบบสถิต) มีลักษณะเด่นอย่างไร?', opts: ['ตรวจหาบั๊กและช่องโหว่จากซอร์สโค้ดโดย "ไม่ต้องรันโปรแกรมจริง"', 'ต้องให้ผู้ใช้จริงคลิกทดสอบทุกหน้า', 'ใช้ได้เฉพาะหลัง Deploy ขึ้นเซิร์ฟเวอร์แล้ว', 'ทำหน้าที่ออกแบบกราฟิก'], ans: 0, exp: 'Static Analysis (เช่น SonarQube) วิเคราะห์โค้ดได้ตั้งแต่ก่อนรันโปรแกรม ช่วยเจอปัญหาได้เร็วมาก' },
        { q: 'ข้อใดไม่ใช่คุณลักษณะคุณภาพในมาตรฐาน ISO/IEC 25010?', opts: ['Security', 'Maintainability', 'Usability', 'Social Media Likes'], ans: 3, exp: 'ISO/IEC 25010 ประกอบด้วย 8 ด้าน เช่น Functional Suitability, Reliability, Performance, Usability, Security, Compatibility, Maintainability และ Portability' }
      ],
      en: [
        { q: 'What defines Static Code Analysis?', opts: ['Inspecting source code for bugs and smells WITHOUT executing the program', 'Manual clicking by end users', 'Only running after production release', 'Graphic design auditing'], ans: 0, exp: 'Static analysis tools like SonarQube inspect code directly before execution to catch defects early.' },
        { q: 'Which of the following is NOT an ISO/IEC 25010 quality characteristic?', opts: ['Security', 'Maintainability', 'Usability', 'Social Media Likes'], ans: 3, exp: 'ISO/IEC 25010 covers 8 engineering quality attributes including Security, Maintainability, Usability, Reliability, etc.' }
      ]
    }
  },

  'w14': {
    videos: [
      {
        tool: 'GitHub Actions • CI/CD',
        vid: 'FbV57lDXEbY',
        th: { title: 'เริ่มต้นสร้าง CI/CD Pipeline ด้วย GitHub Actions (YAML Workflow)', desc: 'เรียนรู้ Triggers, Jobs, Steps และ Runners เพื่อสร้าง Workflow ทดสอบและ Deploy อัตโนมัติ' },
        en: { title: 'GitHub Actions — CI/CD, YAML, Triggers & Runners', desc: 'Beginner walkthrough of building automated CI/CD workflows in GitHub Actions.' }
      }
    ],
    game: {
      th: {
        badge: '🎮 เกมบทที่ 7: CI/CD Pipeline Builder',
        prompt: 'ลำดับขั้นตอนมาตรฐานของ CI/CD Pipeline เมื่อนักพัฒนา Push โค้ดขึ้น GitHub ข้อใดเรียงได้ถูกต้องที่สุด?',
        opts: ['Deploy → Code → Test → Build', 'Commit/Push → Build → Automated Test → Deploy', 'Test → Deploy → Commit → Build', 'Delete → Build → Commit'],
        ans: 1,
        exp: 'เป๊ะเลย! CI/CD ที่ปลอดภัยต้องเริ่มจาก Commit/Push → Build → Automated Test ให้ผ่านก่อน แล้วจึง Deploy'
      },
      en: {
        badge: '🎮 Ch.7 Game: CI/CD Pipeline Builder',
        prompt: 'What is the correct standard sequence of a CI/CD Pipeline triggered on a GitHub push?',
        opts: ['Deploy → Code → Test → Build', 'Commit/Push → Build → Automated Test → Deploy', 'Test → Deploy → Commit → Build', 'Delete → Build → Commit'],
        ans: 1,
        exp: 'Spot on! Code is pushed, built, verified by automated tests, and only then deployed.'
      }
    },
    worksheet: {
      th: {
        title: '📋 ใบงานที่ 7: สร้าง GitHub Actions CI/CD Workflow จริง + AI Debug',
        steps: [
          'ออกแบบแผนภาพ CI/CD Pipeline สำหรับโปรเจกต์ของกลุ่ม',
          'ให้ AI ช่วยสร้างไฟล์ YAML Workflow (.github/workflows/ci.yml) สำหรับ GitHub Actions',
          'ทดลอง Push และรัน Workflow จริงบน GitHub หากเกิด Error ให้วิเคราะห์และแก้ร่วมกับ AI',
          'บันทึกตาราง "สิ่งที่ AI สร้างถูก / ผิด และสิ่งที่ต้องแก้เอง" ส่งใน Google Classroom'
        ],
        prompt: 'ช่วยสร้างไฟล์ GitHub Actions YAML Workflow ที่ทำงานอัตโนมัติเมื่อมีการ push ไปยัง branch main โดยรันขั้นตอน checkout, ตรวจสอบ syntax ของโค้ด และรายงานสถานะ'
      },
      en: {
        title: '📋 Worksheet 7: Live GitHub Actions CI/CD Pipeline & AI Debugging',
        steps: [
          'Design a CI/CD Pipeline diagram for your team repository.',
          'Prompt AI to generate a GitHub Actions YAML workflow (.github/workflows/ci.yml).',
          'Push and run the live workflow on GitHub; debug any failures with AI assistance.',
          'Log what AI generated accurately vs. what required manual fixes, and submit on Google Classroom.'
        ],
        prompt: 'Create a GitHub Actions YAML workflow triggered on push to the main branch that runs checkout, validates code syntax/tests, and reports build status.'
      }
    },
    quiz: {
      th: [
        { q: 'เป้าหมายหลักของ Continuous Integration (CI) คือข้อใด?', opts: ['รวมโค้ดของทีมบ่อย ๆ พร้อม Build และทดสอบอัตโนมัติเพื่อเจอบั๊กทันที', 'รวมโค้ดปีละ 1 ครั้ง', 'ไม่ต้องใช้ Git', 'Deploy โค้ดโดยไม่ทดสอบ'], ans: 0, exp: 'CI ช่วยให้ทีมตรวจพบ Integration Conflict และบั๊กได้เร็วตั้งแต่วันแรก' },
        { q: 'วัฒนธรรม DevOps เน้นความร่วมมือระหว่างฝ่ายใด?', opts: ['ฝ่ายบัญชีกับฝ่ายบุคคล', 'ฝ่ายพัฒนา (Development) กับฝ่ายปฏิบัติการ (Operations)', 'ฝ่ายขายกับลูกค้าเท่านั้น', 'ไม่เน้นการทำงานร่วมกัน'], ans: 1, exp: 'DevOps ผสานการทำงานระหว่าง Dev และ Ops เพื่อส่งมอบซอฟต์แวร์ได้เร็วและเสถียรขึ้น' }
      ],
      en: [
        { q: 'What is the primary goal of Continuous Integration (CI)?', opts: ['Frequently merge code with automated builds & tests to catch bugs early', 'Merge code once a year', 'Avoid version control', 'Deploy without testing'], ans: 0, exp: 'CI detects integration conflicts and regressions immediately on every commit.' },
        { q: 'Which two teams does DevOps culture unify?', opts: ['Accounting & HR', 'Development & Operations', 'Sales & Marketing', 'None'], ans: 1, exp: 'DevOps bridges Development and Operations for faster, more reliable software delivery.' }
      ]
    }
  },

  'w15': {
    videos: [
      {
        tool: 'Refactoring • Tech Debt',
        vid: 'nXMYHrERh80',
        th: { title: 'เข้าใจและจัดการ Technical Debt อย่างมืออาชีพ (Web Dev Simplified)', desc: 'อธิบายหนี้ทางเทคนิค ผลกระทบระยะยาว และกลยุทธ์การ Refactoring โค้ดอย่างปลอดภัย' },
        en: { title: 'How To Manage Technical Debt (Web Dev Simplified)', desc: 'Explains technical debt interest, trade-offs, and safe incremental refactoring strategies.' }
      }
    ],
    game: {
      th: {
        badge: '🎮 เกมบทที่ 8: Refactoring Strategist',
        prompt: 'ก่อนลงมือ Refactoring โค้ดเก่าที่มี Technical Debt สูง สิ่งใดสำคัญที่สุดที่ควรมีก่อนแก้โค้ด?',
        opts: ['ลบโค้ดเก่าทิ้งแล้วเขียนใหม่หมดในคืนเดียว', 'มี Automated Tests ครอบคลุม เพื่อยืนยันว่าพฤติกรรมเดิมไม่พัง', 'ปิดระบบแจ้งเตือน Error ทั้งหมด', 'เปลี่ยนชื่อไฟล์อย่างเดียว'],
        ans: 1,
        exp: 'ยอดเยี่ยม! Automated Tests คือตาข่ายนิรภัยที่ยืนยันว่าการ Refactoring ไม่ได้ทำให้ฟังก์ชันเดิมเสียหาย'
      },
      en: {
        badge: '🎮 Ch.8 Game: Refactoring Strategist',
        prompt: 'Before refactoring legacy code with high Technical Debt, what is the most critical safety net to have?',
        opts: ['Delete everything and rewrite overnight', 'Automated Tests confirming external behavior stays intact', 'Disable all error alerts', 'Only rename files'],
        ans: 1,
        exp: 'Spot on! Automated tests act as a safety net ensuring refactoring preserves existing behavior.'
      }
    },
    worksheet: {
      th: {
        title: '📋 ใบงานที่ 8: วิเคราะห์ Technical Debt & ประเมินแผน Refactoring จาก AI',
        steps: [
          'ศึกษากรณีศึกษาโค้ดเก่าและระบุจุดที่เกิด Technical Debt (เช่น โค้ดซ้ำซ้อน, ฟังก์ชันยาวเกินไป)',
          'ให้ AI เสนอแผนการปรับปรุงโครงสร้างโค้ด (Refactoring Plan) พร้อมจัดลำดับความสำคัญ',
          'นักศึกษาประเมินแผนของ AI ว่ามีความเสี่ยง ปลอดภัย และคุ้มค่าต่อการทำจริงหรือไม่',
          'ส่งใบงานวิเคราะห์และแผน Refactoring ฉบับปรับปรุงใน Google Classroom'
        ],
        prompt: 'ช่วยวิเคราะห์ Technical Debt ในโค้ดต่อไปนี้ และเสนอแผน Refactoring แบบค่อยเป็นค่อยไป (Incremental Refactoring) พร้อมระบุความเสี่ยงและวิธีทดสอบหลังแก้ไข'
      },
      en: {
        title: '📋 Worksheet 8: Technical Debt Audit & Evaluating AI Refactoring Plans',
        steps: [
          'Inspect the legacy code case study and catalog Technical Debt items (duplication, long methods, etc.).',
          'Ask AI to propose a prioritized Refactoring Plan.',
          'Critically evaluate whether the AI plan is safe, practical, and low-risk.',
          'Submit your evaluation worksheet on Google Classroom.'
        ],
        prompt: 'Analyze the Technical Debt in the following code and propose a safe Incremental Refactoring Plan, including risks and regression testing steps.'
      }
    },
    quiz: {
      th: [
        { q: 'การแก้ไขซอฟต์แวร์เพื่อปรับให้รองรับระบบปฏิบัติการเวอร์ชันใหม่จัดเป็นการบำรุงรักษาประเภทใด?', opts: ['Corrective Maintenance', 'Adaptive Maintenance', 'Preventive Maintenance', 'Emergency Delete'], ans: 1, exp: 'Adaptive Maintenance คือการปรับซอฟต์แวร์ให้เข้ากับสภาพแวดล้อมหรือแพลตฟอร์มที่เปลี่ยนไป' },
        { q: 'ข้อใดกล่าวถูกต้องเกี่ยวกับ Technical Debt?', opts: ['คือต้นทุนงานแก้ในอนาคตที่เกิดจากการเลือกทางลัดในการเขียนโค้ด', 'คือค่าไฟของเซิร์ฟเวอร์', 'คือราคาซอฟต์แวร์', 'ไม่มีผลต่อความเร็วในการพัฒนาฟีเจอร์ใหม่'], ans: 0, exp: 'หนี้ทางเทคนิคสะสมดอกเบี้ยในรูปของเวลาที่ต้องเสียเพิ่มเมื่อแก้หรือเพิ่มฟีเจอร์ในอนาคต' }
      ],
      en: [
        { q: 'Updating software to remain compatible with a new OS version is which type of maintenance?', opts: ['Corrective Maintenance', 'Adaptive Maintenance', 'Preventive Maintenance', 'None'], ans: 1, exp: 'Adaptive Maintenance modifies software to keep it usable in a changed environment.' },
        { q: 'Which statement accurately defines Technical Debt?', opts: ['Implied future rework cost caused by choosing quick shortcuts today', 'Server electricity bill', 'Software license fee', 'Has no impact on future velocity'], ans: 0, exp: 'Unaddressed Technical Debt compounds like interest, slowing down future changes.' }
      ]
    }
  },

  'w16': {
    videos: [
      {
        tool: 'SE Career Paths',
        vid: 'xuxTJUIi7nQ',
        th: { title: 'เส้นทางอาชีพด้านวิศวกรรมซอฟต์แวร์ (Frontend, Backend, DevOps, QA)', desc: 'สำรวจบทบาทและเส้นทางเติบโตในสายอาชีพ Software Engineering หลังเรียนจบ' },
        en: { title: 'The Career Paths in Software Engineering (Tiff In Tech)', desc: 'Explore Frontend, Backend, Full-Stack, QA, DevOps, and Engineering leadership tracks.' }
      }
    ],
    game: {
      th: {
        badge: '🎮 เกมบทที่ 9: SE Career Matcher',
        prompt: 'หากนักศึกษาชอบออกแบบ Pipeline อัตโนมัติ, Docker, GitHub Actions และดูแลความเสถียรบน Cloud สายอาชีพใดเหมาะที่สุด?',
        opts: ['DevOps / Cloud Engineer', 'UI Illustrator', 'Copywriter', 'Data Entry'],
        ans: 0,
        exp: 'ใช่เลย! DevOps / Cloud Engineer เชี่ยวชาญด้าน CI/CD, Infrastructure as Code และความเสถียรของระบบ'
      },
      en: {
        badge: '🎮 Ch.9 Game: SE Career Matcher',
        prompt: 'If you enjoy building CI/CD pipelines, GitHub Actions, Docker, and cloud reliability, which SE role fits best?',
        opts: ['DevOps / Cloud Engineer', 'UI Illustrator', 'Copywriter', 'Data Entry'],
        ans: 0,
        exp: 'Correct! DevOps and Cloud Engineers specialize in automated delivery pipelines and resilient infrastructure.'
      }
    },
    worksheet: {
      th: {
        title: '📋 ใบงานที่ 9: นำเสนอโครงงานกลุ่ม (Group Project Presentation) & Peer Review',
        steps: [
          'เตรียมสไลด์นำเสนอโครงงานกลุ่ม (ภาพรวมระบบ, แผน Sprint, สถาปัตยกรรม/Design Patterns, ผลทดสอบ Postman/SonarQube และ CI/CD)',
          'สาธิตการทำงานจริงของซอฟต์แวร์ (Live Demo) และตอบคำถามในชั้นเรียน',
          'ร่วมประเมินผลงานเพื่อนต่างกลุ่ม (Peer Evaluation) อย่างสร้างสรรค์',
          'ส่งสไลด์ ลิงก์ Repository และแบบประเมินใน Google Classroom'
        ],
        prompt: ''
      },
      en: {
        title: '📋 Worksheet 9: Group Project Presentation & Peer Evaluation',
        steps: [
          'Prepare your team presentation (Overview, Sprint Plan, Design Patterns, Testing/SonarQube results, and CI/CD).',
          'Deliver a live software demo and participate in Q&A.',
          'Complete constructive Peer Evaluations for classmate teams.',
          'Submit final slides and repository link on Google Classroom.'
        ],
        prompt: ''
      }
    },
    quiz: {
      th: [
        { q: 'ในการนำเสนอโครงงานกลุ่มบทที่ 9 ใครเป็นผู้ร่วมประเมินผล?', opts: ['ประเมินร่วมกันโดยเพื่อนร่วมชั้น (Peer) และอาจารย์ผู้สอน', 'ไม่ต้องมีการประเมิน', 'คอมพิวเตอร์สุ่มคะแนน', 'ประเมินเฉพาะหน้าปกสไลด์'], ans: 0, exp: 'ตาม มคอ.3 บทที่ 9 ใช้การประเมินร่วมกันโดย Peer (เพื่อนร่วมชั้น) และอาจารย์ผู้สอน' },
        { q: 'ทักษะสำคัญที่สุดของวิศวกรซอฟต์แวร์ยุค AI คือข้อใด?', opts: ['ก๊อปปี้โค้ด AI โดยไม่อ่าน', 'คิดวิเคราะห์เชิงวิพากษ์ ออกแบบระบบ ทดสอบ และตรวจสอบความถูกต้องของ AI ได้', 'เลิกเรียนรู้เทคโนโลยีใหม่', 'ทำงานคนเดียวไม่สื่อสารกับทีม'], ans: 1, exp: 'AI เป็นผู้ช่วยที่ทรงพลัง แต่วิศวกรซอฟต์แวร์ต้องเข้าใจหลักการ ออกแบบ ทดสอบ และตัดสินใจอย่างมีวิจารณญาณ' }
      ],
      en: [
        { q: 'Who evaluates the Group Project Presentations in Chapter 9?', opts: ['Both Peers and the Instructor', 'No evaluation', 'Random score', 'Slide cover only'], ans: 0, exp: 'Per TQF3, Chapter 9 presentations are assessed by both Peers and the Instructor.' },
        { q: 'What is the most vital skill for a Software Engineer in the AI era?', opts: ['Blindly copy-pasting AI output', 'Critical thinking, system design, testing, and verifying AI outputs', 'Stopping continuous learning', 'Avoiding teamwork'], ans: 1, exp: 'Engineers leverage AI effectively by applying strong design, testing, and critical evaluation skills.' }
      ]
    }
  }
};

function loadGamify() {
  try {
    const raw = localStorage.getItem('se4613240_gamify');
    if (raw) {
      const parsed = JSON.parse(raw);
      return { completedChapters: [], quizBest: 0, flashFlips: 0, pokerReveals: 0, attendanceCheckins: 0, ...parsed };
    }
  } catch (e) {}
  return { completedChapters: [], quizBest: 0, flashFlips: 0, pokerReveals: 0, attendanceCheckins: 0 };
}

function saveGamify() {
  try {
    localStorage.setItem('se4613240_gamify', JSON.stringify(state.gamify));
  } catch (e) {}
}

function loadCurrentStudent() {
  try {
    return JSON.parse(localStorage.getItem('se4613240_current_student') || 'null');
  } catch {
    return null;
  }
}

async function hashStudentPass(text) {
  if (window.crypto && window.crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  return text;
}

function getRegisteredStudents() {
  try {
    return JSON.parse(localStorage.getItem('se4613240_students') || '[]');
  } catch {
    return [];
  }
}

function saveRegisteredStudents(list) {
  localStorage.setItem('se4613240_students', JSON.stringify(list));
}

function syncStudentProgressToDirectory() {
  const stu = state.currentStudent;
  if (!stu) return;
  const g = state.gamify;
  const xp =
    g.completedChapters.length * 80 +
    Math.min(g.quizBest, 8) * 25 +
    Math.min(g.flashFlips, 10) * 10 +
    Math.min(g.pokerReveals, 5) * 20 +
    Math.min(g.attendanceCheckins || 0, 15) * 25;
  const list = getRegisteredStudents();
  const idx = list.findIndex((s) => s.studentCode === stu.studentCode);
  if (idx >= 0) {
    list[idx].xp = xp;
    list[idx].completedCount = g.completedChapters.length;
    list[idx].quizBest = g.quizBest;
    list[idx].updatedAt = new Date().toISOString();
    saveRegisteredStudents(list);
  }
}

function recordStudentQuizScore(score, total) {
  const stu = state.currentStudent;
  const scores = JSON.parse(localStorage.getItem('se4613240_scores') || '[]');
  scores.unshift({
    id: 'sc-' + Date.now(),
    studentCode: stu ? stu.studentCode : 'Guest',
    studentName: stu ? stu.fullName : (state.lang === 'th' ? 'ผู้เยี่ยมชม (ยังไม่ได้ล็อกอิน)' : 'Guest Student'),
    studentEmail: stu ? stu.email : '-',
    score,
    total,
    submittedAt: new Date().toISOString()
  });
  localStorage.setItem('se4613240_scores', JSON.stringify(scores));
  logActivity('quiz', 'quiz_submit', `ส่งแบบทดสอบได้คะแนน ${score}/${total}`);
}

/* ==========================================================================
   Activity Audit Logfile Engine (Captures all user selections & events)
   Stores in localStorage (max 2,000 entries) & syncs to Backend /api/logs
   ========================================================================== */
const ACT_LOG_KEY = 'se4613240_activity_logs';
let apiBackendOnline = false;

function getActivityLogs() {
  try {
    return JSON.parse(localStorage.getItem(ACT_LOG_KEY) || '[]');
  } catch {
    return [];
  }
}

function logActivity(category, action, detail = '') {
  try {
    const stu = typeof state !== 'undefined' ? state.currentStudent : null;
    const lastCode = localStorage.getItem('se4613240_last_att_code') || '';
    const actor = stu
      ? `${stu.studentCode} ${stu.fullName}`
      : lastCode
        ? `Guest (${lastCode})`
        : 'Guest';
    const entry = {
      id: 'log-' + Date.now() + '-' + Math.floor(Math.random() * 10000),
      timestamp: new Date().toISOString(),
      source: 'front-office',
      category: String(category || 'interaction'),
      action: String(action || 'select'),
      detail: String(detail || '').replace(/\s+/g, ' ').trim().slice(0, 320),
      actor,
      actorCode: stu ? stu.studentCode : lastCode,
      page: 'index.html' + (window.location.hash || '')
    };
    const logs = getActivityLogs();
    logs.unshift(entry);
    if (logs.length > 2000) logs.length = 2000;
    localStorage.setItem(ACT_LOG_KEY, JSON.stringify(logs));

    if (apiBackendOnline) {
      const apiUrl = localStorage.getItem('se4613240_api_url') || 'http://localhost:3000/api';
      fetch(`${apiUrl}/logs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry)
      }).catch(() => {});
    }
  } catch {}
}

function initActivityTracker() {
  logActivity('navigation', 'page_view', `เปิดเว็บไซต์รายวิชา 4613240 (ภาษา: ${state.lang.toUpperCase()}, ธีม: ${state.template}, โหมด: ${state.theme})`);

  // Global delegated click listener for every button, link, tab, card, or option
  document.addEventListener(
    'click',
    (e) => {
      const el = e.target.closest('button, a, [role="menuitem"], [role="tab"], .flashcard, .poker-card, .quiz-opt, .chapter-pick-btn');
      if (!el) return;
      const rawText = (el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent || '').replace(/\s+/g, ' ').trim();
      const label = rawText.slice(0, 120) || el.id || el.tagName;

      // Classify selection cleanly
      let category = 'interaction';
      let action = 'click';
      const href = el.tagName === 'A' ? el.getAttribute('href') || '' : '';

      if (el.closest('#sidebar') || el.closest('.hero-actions') || el.id === 'backToTop') {
        category = 'navigation';
        action = href.startsWith('#') ? 'nav_section' : 'nav_click';
      } else if (el.closest('#attendance')) {
        category = 'attendance';
        action = el.getAttribute('data-atttab') ? 'attendance_tab' : 'attendance_click';
      } else if (el.closest('#chapters') || el.closest('#syllabus')) {
        category = 'chapter';
        if (el.classList.contains('chapter-pick-btn')) action = 'chapter_select';
        else if (el.classList.contains('step-tab')) action = 'chapter_step_tab';
        else if (el.classList.contains('js-complete-quest')) action = 'quest_complete';
        else action = 'chapter_action';
      } else if (el.closest('#interactive')) {
        category = el.closest('#quizArea') ? 'quiz' : 'lab';
        action = el.classList.contains('flashcard')
          ? 'flashcard_flip'
          : el.classList.contains('poker-card')
            ? 'poker_vote'
            : 'lab_select';
      } else if (el.closest('#chatWindow') || el.id === 'chatFab') {
        category = 'chatbot';
        action = el.id === 'chatFab' ? 'chatbot_toggle' : 'chatbot_action';
      } else if (
        el.id === 'themeToggle' ||
        el.id === 'langToggle' ||
        el.id === 'fontIncrease' ||
        el.id === 'fontDecrease' ||
        el.id === 'fontReset' ||
        el.hasAttribute('data-template-choice') ||
        el.classList.contains('js-open-qr')
      ) {
        category = 'ui';
        action = el.hasAttribute('data-template-choice')
          ? 'template_change'
          : el.id === 'themeToggle'
            ? 'theme_toggle'
            : el.id === 'langToggle'
              ? 'lang_toggle'
              : el.classList.contains('js-open-qr')
                ? 'qr_modal_open'
                : 'font_size_change';
      } else if (el.closest('#studentAuthModal') || el.id === 'studentAuthBtn') {
        category = 'auth';
        action = 'student_auth_action';
      } else if (el.closest('#assessment')) {
        category = 'assessment';
        action = 'assessment_click';
      } else if (href && /^https?:\/\//i.test(href)) {
        category = 'navigation';
        action = 'external_link';
      }

      const detail = href && !href.startsWith('#') ? `${label} (${href})` : label;
      logActivity(category, action, detail);
    },
    true
  );

  // Track select dropdowns & Grade Simulator sliders (debounced for range)
  let rangeTimer = null;
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (!el) return;
    if (el.tagName === 'SELECT') {
      const optText = el.options && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : el.value;
      const cat = el.closest('#attendance') ? 'attendance' : el.closest('#syllabus') ? 'chapter' : 'interaction';
      logActivity(cat, 'select_change', `${el.id || 'select'}: ${optText}`);
    } else if (el.tagName === 'INPUT' && el.type === 'range') {
      clearTimeout(rangeTimer);
      rangeTimer = setTimeout(() => {
        logActivity('assessment', 'grade_slider_change', `${el.id || 'slider'} = ${el.value}`);
      }, 300);
    }
  });
}

const state = {
  lang: localStorage.getItem('se4613240_lang') || 'th',
  theme:
    localStorage.getItem('se4613240_theme') ||
    (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  template: localStorage.getItem('se4613240_template_v3') || 'sky',
  fontSize: localStorage.getItem('se4613240_fontSize') || 'md',
  gamify: loadGamify(),
  currentStudent: loadCurrentStudent(),
  attTab: 'checkin',
  attLookupCode: localStorage.getItem('se4613240_last_att_code') || '',
  attFeedback: null,
  deadlineFilter: 'all',
  tutorModel: localStorage.getItem('se4613240_tutor_model') || 'gemini-3.5-flash-lite',
  tutorHistory: [],
  tutorBusy: false,
  tutorShowKeyBar: false,
  activeDomain: 0,
  activeChapterId: 'w1-2',
  chapterTabs: {},
  chapterGameAns: {},
  chapterQuizAns: {},
  videoScene: 0,
  videoPlaying: false,
  videoVoice: true,
  videoTimer: null,
  activeLabTab: 'quiz',
  quizIdx: 0,
  quizScore: 0,
  quizSelected: null,
  quizDone: false,
  fcIdx: 0,
  fcFlipped: false,
  fcOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  pokerCard: null,
  pokerRevealed: false,
  syllabusFilter: 'all',
  searchQuery: '',
  openWeeks: new Set(['w1-2']),
  allExpanded: false,
  scores: {
    quiz: 8,
    lab: 16,
    midterm: 15,
    final: 15,
    assign: 9,
    group: 8,
    attend: 9
  }
};

/* ==========================================================================
   Theme Management (Light / Dark Mode)
   ========================================================================== */
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('se4613240_theme', theme);
  const icon = document.getElementById('themeIcon');
  const btn = document.getElementById('themeToggle');
  if (icon) {
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
  if (btn) {
    btn.title =
      state.lang === 'th'
        ? theme === 'dark'
          ? 'เปลี่ยนเป็นโหมดกลางวัน'
          : 'เปลี่ยนเป็นโหมดกลางคืน'
        : theme === 'dark'
          ? 'Switch to Light Mode'
          : 'Switch to Dark Mode';
  }
}

/* ==========================================================================
   Render Functions
   ========================================================================== */
function renderStaticTexts() {
  const t = CONTENT[state.lang];
  document.documentElement.lang = state.lang;
  document.title = t.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      el.textContent = t[key];
    }
  });

  // Update language toggle pills
  document.querySelectorAll('[data-lang-pill]').forEach((pill) => {
    pill.classList.toggle('active', pill.getAttribute('data-lang-pill') === state.lang);
  });

  // Update search placeholder
  const searchInput = document.getElementById('syllabusSearch');
  if (searchInput) searchInput.placeholder = t.searchPlaceholder;
  const chatInput = document.getElementById('chatInput');
  if (chatInput) chatInput.placeholder = t.chatPlaceholder;

  // Overview lists
  document.getElementById('courseDescText').textContent = t.courseDesc;
  document.getElementById('courseAimsList').innerHTML = t.courseAims.map((item) => `<li>${item}</li>`).join('');
  document.getElementById('devObjectivesList').innerHTML = t.devObjectives.map((item) => `<li>${item}</li>`).join('');

  // Expand/collapse button text
  const expandBtn = document.getElementById('expandAllBtn');
  if (expandBtn) expandBtn.textContent = state.allExpanded ? t.collapseAll : t.expandAll;
}

function renderDomains() {
  const t = CONTENT[state.lang];
  const tabsEl = document.getElementById('domainTabs');
  const panelEl = document.getElementById('domainPanel');

  tabsEl.innerHTML = t.domains
    .map(
      (d, i) => `
      <button type="button" class="tab-btn ${i === state.activeDomain ? 'active' : ''}" role="tab" aria-selected="${i === state.activeDomain}" data-domain-idx="${i}">
        ${d.tab}
      </button>`
    )
    .join('');

  const active = t.domains[state.activeDomain];
  panelEl.innerHTML = `
    <div class="domain-header">
      <h3 style="font-size: 1.2rem;">${active.title}</h3>
      <div class="domain-codes">
        ${active.codes.map((c) => `<span class="code-chip">${c}</span>`).join('')}
      </div>
    </div>
    <div class="domain-cols">
      <div class="domain-col">
        <h4>${t.colResponsibility}</h4>
        <ul class="check-list">${active.outcomes.map((o) => `<li>${o}</li>`).join('')}</ul>
      </div>
      <div class="domain-col">
        <h4>${t.colTeaching}</h4>
        <ul class="check-list">${active.teaching.map((m) => `<li>${m}</li>`).join('')}</ul>
      </div>
      <div class="domain-col">
        <h4>${t.colEvaluation}</h4>
        <ul class="check-list">${active.evaluation.map((e) => `<li>${e}</li>`).join('')}</ul>
      </div>
    </div>
  `;

  tabsEl.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeDomain = Number(btn.getAttribute('data-domain-idx'));
      renderDomains();
    });
  });
}

function renderSyllabus() {
  const t = CONTENT[state.lang];
  const listEl = document.getElementById('syllabusList');
  const q = state.searchQuery.trim().toLowerCase();
  const isTh = state.lang === 'th';

  const filtered = t.syllabus.filter((item) => {
    if (state.syllabusFilter === 'ai' && !item.hasAI) return false;
    if (state.syllabusFilter === 'exam' && !item.isExam) return false;
    if (!q) return true;
    const haystack = [item.week, item.title, ...item.topics, item.lab, item.aiActivity, ...item.media].join(' ').toLowerCase();
    return haystack.includes(q);
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="empty-state">${t.emptySearch}</div>`;
    return;
  }

  listEl.innerHTML = `
    <div class="schedule-table-wrap">
      <table class="schedule-table">
        <thead>
          <tr>
            <th>${isTh ? 'สัปดาห์' : 'Week'}</th>
            <th>${isTh ? 'หัวข้อ / บทเรียน' : 'Chapter / Topic'}</th>
            <th>${isTh ? 'ชม.' : 'Hrs'}</th>
            <th>${isTh ? 'กิจกรรม / เครื่องมือ' : 'Activities & Tools'}</th>
            <th style="text-align: right;">${isTh ? 'เข้าเรียน' : 'Action'}</th>
          </tr>
        </thead>
        <tbody>
          ${filtered
            .map((item) => {
              const isDone = state.gamify.completedChapters.includes(item.id);
              return `
                <tr class="${item.isExam ? 'exam-row' : ''}">
                  <td><span class="week-pill" style="min-width: 78px; display: inline-block;">${item.week}</span></td>
                  <td>
                    <div style="font-weight: 700; color: var(--text);">${item.title}</div>
                    <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 2px;">${item.lab}</div>
                  </td>
                  <td style="white-space: nowrap; font-weight: 600;">${item.hours ? `${item.hours} ${t.hoursUnit}` : '—'}</td>
                  <td>
                    <div class="week-meta-row" style="margin-top: 0;">
                      ${item.hasAI ? `<span class="tag tag-ai">✨ AI Lab</span>` : ''}
                      ${item.isExam ? `<span class="tag tag-exam">📝 20%</span>` : ''}
                      ${isDone ? `<span class="tag" style="background: var(--success-soft); color: var(--success);">✅ ${isTh ? 'ผ่านแล้ว' : 'Done'}</span>` : ''}
                      ${item.media.slice(0, 2).map((m) => `<span class="media-chip" style="font-size: 0.72rem; padding: 2px 7px;">${m}</span>`).join('')}
                    </div>
                  </td>
                  <td style="text-align: right; white-space: nowrap;">
                    ${
                      !item.isExam
                        ? `<button type="button" class="btn btn-secondary btn-xs js-jump-chapter" data-ch-id="${item.id}">${isTh ? 'เปิดบทเรียน →' : 'Open →'}</button>`
                        : `<span style="font-size: 0.8rem; font-weight: 700; color: var(--exam-color);">${isTh ? 'สอบวัดผล' : 'Exam'}</span>`
                    }
                  </td>
                </tr>`;
            })
            .join('')}
        </tbody>
      </table>
    </div>
  `;

  listEl.querySelectorAll('.js-jump-chapter').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeChapterId = btn.getAttribute('data-ch-id');
      renderChaptersHub();
      const target = document.getElementById('chapters');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

const MEDIA_LINKS = {
  'Slides': { url: 'https://classroom.google.com/', icon: '📑' },
  'Video Clip': { tab: 'video', icon: '🎬' },
  'ChatGPT / Claude': { url: 'https://claude.ai/', icon: '✨' },
  'GitHub Copilot / ChatGPT': { url: 'https://chatgpt.com/', icon: '✨' },
  'AI Assistant': { url: 'https://claude.ai/', icon: '✨' },
  'Google Classroom': { url: 'https://classroom.google.com/', icon: '📚' },
  'Jira': { url: 'https://www.atlassian.com/software/jira', icon: '📋' },
  'Trello': { url: 'https://trello.com/', icon: '📌' },
  'draw.io': { url: 'https://app.diagrams.net/', icon: '📐' },
  'VS Code': { url: 'https://code.visualstudio.com/', icon: '💻' },
  'Postman': { url: 'https://www.postman.com/', icon: '🚀' },
  'Playwright': { url: 'https://playwright.dev/', icon: '🎭' },
  'SonarQube': { url: 'https://www.sonarsource.com/products/sonarqube/', icon: '🛡️' },
  'ISO/IEC 25010 Checklist': { tab: 'worksheet', icon: '✅' },
  'GitHub Actions': { url: 'https://github.com/features/actions', icon: '⚙️' },
  'GitLab CI': { url: 'https://docs.gitlab.com/ee/ci/', icon: '🦊' },
  'Case Study / Worksheet': { tab: 'worksheet', icon: '📋' },
  'Group Presentation': { tab: 'worksheet', icon: '🎤' },
  'Peer & Instructor Rubric': { tab: 'worksheet', icon: '⭐' }
};

function renderMediaChip(label, chId) {
  const cfg = MEDIA_LINKS[label];
  if (!cfg) return `<span class="media-chip">${label}</span>`;
  if (cfg.tab) {
    return `<button type="button" class="media-chip js-chip-tab" data-ch-id="${chId}" data-ch-tab="${cfg.tab}">${cfg.icon} ${label}</button>`;
  }
  return `<a class="media-chip" href="${cfg.url}" target="_blank" rel="noopener noreferrer">${cfg.icon} ${label} ↗</a>`;
}

function renderChaptersHub() {
  const t = CONTENT[state.lang];
  const pickerEl = document.getElementById('chapterPicker');
  const hubEl = document.getElementById('chapterHub');
  if (!pickerEl || !hubEl) return;

  const isTh = state.lang === 'th';
  const chapters = t.syllabus.filter((s) => !s.isExam);

  pickerEl.innerHTML = chapters
    .map((ch, idx) => {
      const isActive = ch.id === state.activeChapterId;
      const isDone = state.gamify.completedChapters.includes(ch.id);
      const shortTitle = ch.title.replace(/^บทที่ \d+\s*/, '').replace(/^Ch\. \d+:\s*/, '').split('(')[0].trim();
      return `
        <button type="button" class="chapter-pick-btn ${isActive ? 'active' : ''}" data-pick-ch="${ch.id}" role="tab" aria-selected="${isActive}">
          <span class="chapter-pick-top">
            <span>${isTh ? `บทที่ ${idx + 1}` : `Ch. ${idx + 1}`} • ${ch.week}</span>
            <span>${isDone ? '✅' : ch.hasAI ? '✨' : ''}</span>
          </span>
          <span class="chapter-pick-name">${shortTitle}</span>
        </button>`;
    })
    .join('');

  pickerEl.querySelectorAll('.chapter-pick-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopVideoPlayback();
      state.videoScene = 0;
      state.activeChapterId = btn.getAttribute('data-pick-ch');
      renderChaptersHub();
    });
  });

  const item = chapters.find((c) => c.id === state.activeChapterId) || chapters[0];
  const mod = CHAPTER_MODULES[item.id];
  const chapterImg = CHAPTER_IMAGES[item.id] || '';
  const isDone = state.gamify.completedChapters.includes(item.id);
  const activeTab = state.chapterTabs[item.id] || 'content';

  const videos =
    item.videos && item.videos.length
      ? item.videos
      : mod && mod.videos
        ? mod.videos.map((v) => ({ tool: v.tool, vid: v.vid, title: v[state.lang].title, desc: v[state.lang].desc }))
        : [];

  let tabContent = '';
  if (activeTab === 'content') {
    tabContent = `
      <div class="week-body-grid">
        <div>
          <div class="week-subhead">${t.topicsLabel}</div>
          <ul class="topic-list">${item.topics.map((topic) => `<li>${topic}</li>`).join('')}</ul>
          <div class="week-subhead">${t.mediaLabel}</div>
          <div class="media-chips">${item.media.map((m) => renderMediaChip(m, item.id)).join('')}</div>
        </div>
        <div>
          ${chapterImg ? `<figure class="chapter-figure"><img src="${chapterImg}" alt="${item.title}" loading="lazy" /></figure>` : ''}
          <div class="callout callout-lab"><strong>${t.labLabel}</strong><span>${item.lab}</span></div>
        </div>
      </div>`;
  } else if (activeTab === 'video') {
    const scenes = (CHAPTER_VIDEOS[item.id] && CHAPTER_VIDEOS[item.id][state.lang]) || [];
    const safeIdx = Math.min(state.videoScene, Math.max(0, scenes.length - 1));
    const sc = scenes[safeIdx];
    tabContent = sc
      ? `
        <div class="week-subhead">🎬 ${isTh ? 'วิดีโอบทเรียนจำลองเฉพาะรายวิชา (4 ฉาก • พร้อมเสียงบรรยายอัตโนมัติ)' : 'Built-in Animated Teaching Lesson (4 Scenes • Auto Voice Narration)'}</div>
        <div class="se-player">
          <div class="se-screen">
            <span class="se-scene-badge">${sc.badge}</span>
            <div class="se-scene-grid">
              <div>
                <div class="se-scene-title">${sc.title}</div>
                <ul class="se-scene-points">
                  ${sc.points.map((pt) => `<li>${pt}</li>`).join('')}
                </ul>
              </div>
              <div class="se-scene-visual">
                ${
                  sc.visualType === 'code'
                    ? `<pre class="se-code-demo">${sc.code}</pre>`
                    : `<img src="${chapterImg}" alt="${sc.title}" />`
                }
              </div>
            </div>
            <div class="se-subtitle-bar">💬 ${sc.narration}</div>
          </div>

          <div class="se-controls">
            <div class="se-timeline" role="group" aria-label="Video Timeline">
              ${scenes
                .map(
                  (_, idx) =>
                    `<button type="button" class="se-seg ${idx < safeIdx ? 'passed' : idx === safeIdx ? 'active' : ''}" data-seg-idx="${idx}" title="${isTh ? `ฉากที่ ${idx + 1}` : `Scene ${idx + 1}`}"></button>`
                )
                .join('')}
            </div>
            <div class="se-ctrl-row">
              <div class="se-ctrl-group">
                <button type="button" id="sePlayBtn" class="se-ctrl-btn primary">
                  ${state.videoPlaying ? (isTh ? '⏸ หยุดชั่วคราว' : '⏸ Pause') : (isTh ? '▶ เล่นวิดีโอบทเรียน' : '▶ Play Lesson')}
                </button>
                <button type="button" id="sePrevBtn" class="se-ctrl-btn" ${safeIdx === 0 ? 'disabled' : ''}>⏮</button>
                <button type="button" id="seNextBtn" class="se-ctrl-btn" ${safeIdx >= scenes.length - 1 ? 'disabled' : ''}>⏭</button>
              </div>
              <div class="se-ctrl-group">
                <span class="se-ctrl-meta">${isTh ? `ฉาก ${safeIdx + 1} / ${scenes.length}` : `Scene ${safeIdx + 1} / ${scenes.length}`}</span>
                <button type="button" id="seVoiceBtn" class="se-ctrl-btn">
                  ${state.videoVoice ? (isTh ? '🔊 เสียงบรรยาย: เปิด' : '🔊 Voice: ON') : (isTh ? '🔇 เสียงบรรยาย: ปิด' : '🔇 Voice: OFF')}
                </button>
              </div>
            </div>
          </div>
        </div>`
      : '';
  } else if (activeTab === 'game') {
    const g = mod.game[state.lang];
    const picked = state.chapterGameAns[item.id];
    const answered = picked !== undefined;
    const ok = picked === g.ans;
    tabContent = `
      <div class="ch-activity-box">
        <span class="ch-activity-badge">${g.badge}</span>
        <div class="ch-game-prompt">${g.prompt}</div>
        <div class="quiz-options">
          ${g.opts
            .map((o, i) => {
              let cls = 'quiz-opt';
              if (answered) {
                if (i === g.ans) cls += ' correct';
                else if (i === picked) cls += ' wrong';
              }
              return `<button type="button" class="${cls} js-ch-game-opt" data-ch-id="${item.id}" data-opt-i="${i}" ${answered ? 'disabled' : ''}>${String.fromCharCode(65 + i)}. ${o}</button>`;
            })
            .join('')}
        </div>
        ${answered ? `<div class="quiz-feedback"><strong>${ok ? t.quizCorrectPrefix : t.quizWrongPrefix}</strong>${g.exp}</div>` : ''}
        ${answered ? `<button type="button" class="btn btn-secondary btn-xs js-ch-game-reset" data-ch-id="${item.id}">${isTh ? 'เล่นเกมนี้อีกครั้ง' : 'Play Again'}</button>` : ''}
      </div>`;
  } else if (activeTab === 'worksheet') {
    const ws = mod.worksheet[state.lang];
    tabContent = `
      <div class="worksheet-card">
        <h4 style="font-size: 1rem; margin-bottom: 8px; color: var(--text);">${ws.title}</h4>
        <ol class="worksheet-steps">${ws.steps.map((st) => `<li>${st}</li>`).join('')}</ol>
        ${
          item.aiActivity
            ? `<div class="callout callout-ai">
                <strong>${t.aiLabel}</strong>
                <span>${item.aiActivity}</span>
                ${
                  ws.prompt
                    ? `<div class="prompt-box">
                        <div class="prompt-box-top">
                          <span>✨ ${isTh ? 'ตัวอย่าง Prompt สำหรับลองใช้กับ AI' : 'Sample AI Prompt'}</span>
                          <button type="button" class="btn btn-secondary btn-xs js-copy-prompt" data-prompt="${ws.prompt.replace(/"/g, '&quot;')}">${isTh ? '📋 คัดลอก Prompt' : '📋 Copy Prompt'}</button>
                        </div>
                        <div>${ws.prompt}</div>
                      </div>`
                    : ''
                }
              </div>`
            : ''
        }
        <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 12px;">
          <button type="button" class="quest-complete-btn ${isDone ? 'done' : ''}" style="margin-top: 0;" data-quest-id="${item.id}">
            ${isDone ? t.questBtnDone : t.questBtnTodo}
          </button>
          <a href="https://classroom.google.com/" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-xs">${t.btnClassroom} ↗</a>
        </div>
      </div>`;
  } else if (activeTab === 'quiz') {
    const qs = mod.quiz[state.lang];
    tabContent = `
      <div class="ch-activity-box">
        <span class="ch-activity-badge">📝 ${isTh ? 'แบบทดสอบสั้นเช็กความเข้าใจประจำบท (2 ข้อ)' : 'Chapter Mini-Quiz (2 Questions)'}</span>
        ${qs
          .map((qObj, qIdx) => {
            const key = `${item.id}_${qIdx}`;
            const picked = state.chapterQuizAns[key];
            const answered = picked !== undefined;
            const ok = picked === qObj.ans;
            return `
              <div class="ch-mini-q-card">
                <div style="font-weight: 700; margin-bottom: 10px;">${qIdx + 1}. ${qObj.q}</div>
                <div class="quiz-options" style="margin-bottom: ${answered ? '10px' : '0'};">
                  ${qObj.opts
                    .map((opt, oi) => {
                      let cls = 'quiz-opt';
                      if (answered) {
                        if (oi === qObj.ans) cls += ' correct';
                        else if (oi === picked) cls += ' wrong';
                      }
                      return `<button type="button" class="${cls} js-ch-quiz-opt" data-qkey="${key}" data-oi="${oi}" ${answered ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}. ${opt}</button>`;
                    })
                    .join('')}
                </div>
                ${answered ? `<div class="quiz-feedback" style="margin-bottom: 0;"><strong>${ok ? t.quizCorrectPrefix : t.quizWrongPrefix}</strong>${qObj.exp}</div>` : ''}
              </div>`;
          })
          .join('')}
        <button type="button" class="btn btn-secondary btn-xs js-ch-quiz-reset" data-ch-id="${item.id}">${isTh ? 'ทำแบบทดสอบบทนี้ใหม่' : 'Retry Chapter Quiz'}</button>
      </div>`;
  }

  hubEl.innerHTML = `
    <div class="chapter-hub-header">
      <div>
        <div class="week-meta-row" style="margin-top: 0; margin-bottom: 6px;">
          <span class="week-pill">${item.week}</span>
          <span class="tag tag-hours">⏱ ${item.hours} ${t.hoursUnit}</span>
          ${item.hasAI ? `<span class="tag tag-ai">✨ AI Lab</span>` : ''}
          ${isDone ? `<span class="tag" style="background: var(--success-soft); color: var(--success);">✅ +80 XP</span>` : ''}
        </div>
        <h3 style="font-size: 1.25rem; line-height: 1.35;">${item.title}</h3>
      </div>
    </div>

    <div class="chapter-stepper" role="tablist" aria-label="Chapter Learning Steps">
      <button type="button" class="step-tab ${activeTab === 'content' ? 'active' : ''}" data-ch-id="${item.id}" data-ch-tab="content"><span class="step-num">1</span> 📖 ${isTh ? 'เนื้อหา' : 'Content'}</button>
      <button type="button" class="step-tab ${activeTab === 'video' ? 'active' : ''}" data-ch-id="${item.id}" data-ch-tab="video"><span class="step-num">2</span> 🎬 ${isTh ? 'วิดีโอ' : 'Video'}</button>
      <button type="button" class="step-tab ${activeTab === 'game' ? 'active' : ''}" data-ch-id="${item.id}" data-ch-tab="game"><span class="step-num">3</span> 🎮 ${isTh ? 'เกมประจำบท' : 'Mini-Game'}</button>
      <button type="button" class="step-tab ${activeTab === 'worksheet' ? 'active' : ''}" data-ch-id="${item.id}" data-ch-tab="worksheet"><span class="step-num">4</span> 📋 ${isTh ? 'ใบงาน' : 'Worksheet'}</button>
      <button type="button" class="step-tab ${activeTab === 'quiz' ? 'active' : ''}" data-ch-id="${item.id}" data-ch-tab="quiz"><span class="step-num">5</span> 📝 ${isTh ? 'แบบทดสอบ' : 'Mini-Quiz'}</button>
    </div>

    ${tabContent}
  `;

  hubEl.querySelectorAll('.step-tab, .js-chip-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      stopVideoPlayback();
      state.videoScene = 0;
      state.chapterTabs[tab.getAttribute('data-ch-id')] = tab.getAttribute('data-ch-tab');
      renderChaptersHub();
    });
  });

  // Built-in Animated Video Player Controls
  const playBtn = document.getElementById('sePlayBtn');
  if (playBtn) {
    const scenes = (CHAPTER_VIDEOS[item.id] && CHAPTER_VIDEOS[item.id][state.lang]) || [];
    const advanceScene = () => {
      if (!state.videoPlaying) return;
      if (state.videoScene + 1 < scenes.length) {
        state.videoScene += 1;
        renderChaptersHub();
        speakScene(scenes[state.videoScene].narration, advanceScene);
      } else {
        stopVideoPlayback();
        renderChaptersHub();
      }
    };

    playBtn.addEventListener('click', () => {
      if (state.videoPlaying) {
        stopVideoPlayback();
        renderChaptersHub();
      } else {
        if (state.videoScene >= scenes.length - 1) state.videoScene = 0;
        state.videoPlaying = true;
        renderChaptersHub();
        speakScene(scenes[state.videoScene].narration, advanceScene);
      }
    });

    const prevBtn = document.getElementById('sePrevBtn');
    const nextBtn = document.getElementById('seNextBtn');
    const voiceBtn = document.getElementById('seVoiceBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        stopVideoPlayback();
        if (state.videoScene > 0) state.videoScene -= 1;
        renderChaptersHub();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        stopVideoPlayback();
        if (state.videoScene + 1 < scenes.length) state.videoScene += 1;
        renderChaptersHub();
      });
    }
    if (voiceBtn) {
      voiceBtn.addEventListener('click', () => {
        state.videoVoice = !state.videoVoice;
        if (!state.videoVoice && window.speechSynthesis) {
          try { window.speechSynthesis.cancel(); } catch (e) {}
        }
        renderChaptersHub();
      });
    }
    hubEl.querySelectorAll('.se-seg').forEach((seg) => {
      seg.addEventListener('click', () => {
        stopVideoPlayback();
        state.videoScene = Number(seg.getAttribute('data-seg-idx'));
        renderChaptersHub();
      });
    });
  }

  hubEl.querySelectorAll('.js-ch-game-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.chapterGameAns[btn.getAttribute('data-ch-id')] = Number(btn.getAttribute('data-opt-i'));
      renderChaptersHub();
    });
  });
  hubEl.querySelectorAll('.js-ch-game-reset').forEach((btn) => {
    btn.addEventListener('click', () => {
      delete state.chapterGameAns[btn.getAttribute('data-ch-id')];
      renderChaptersHub();
    });
  });

  hubEl.querySelectorAll('.js-copy-prompt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const promptText = btn.getAttribute('data-prompt');
      if (navigator.clipboard && promptText) {
        navigator.clipboard.writeText(promptText).then(() => {
          btn.textContent = isTh ? '✅ คัดลอกแล้ว!' : '✅ Copied!';
          setTimeout(() => {
            btn.textContent = isTh ? '📋 คัดลอก Prompt' : '📋 Copy Prompt';
          }, 1800);
        });
      }
    });
  });

  hubEl.querySelectorAll('.js-ch-quiz-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.chapterQuizAns[btn.getAttribute('data-qkey')] = Number(btn.getAttribute('data-oi'));
      renderChaptersHub();
    });
  });
  hubEl.querySelectorAll('.js-ch-quiz-reset').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chId = btn.getAttribute('data-ch-id');
      delete state.chapterQuizAns[`${chId}_0`];
      delete state.chapterQuizAns[`${chId}_1`];
      renderChaptersHub();
    });
  });

  hubEl.querySelectorAll('.quest-complete-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.getAttribute('data-quest-id');
      const idx = state.gamify.completedChapters.indexOf(qid);
      if (idx >= 0) state.gamify.completedChapters.splice(idx, 1);
      else state.gamify.completedChapters.push(qid);
      saveGamify();
      renderQuestHud();
      renderSyllabus();
      renderChaptersHub();
    });
  });

  hubEl.querySelectorAll('.video-player-box').forEach((box) => {
    const play = () => {
      const vid = box.getAttribute('data-yt-id');
      if (!vid || box.querySelector('iframe')) return;
      box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    };
    box.addEventListener('click', play);
    box.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        play();
      }
    });
  });
}

function renderAssessment() {
  const t = CONTENT[state.lang];

  // Weights progress bars
  document.getElementById('weightList').innerHTML = t.weights
    .map(
      (w) => `
      <div>
        <div class="weight-item-top">
          <div>
            <span class="weight-name">${w.name}</span>
            <span class="weight-when">• ${w.when}</span>
          </div>
          <span class="weight-pct">${w.max}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${w.max * 4}%"></div>
        </div>
      </div>`
    )
    .join('');

  // Grading table
  document.getElementById('gradeTableBody').innerHTML = t.grades
    .map(
      (g) => `
      <tr>
        <td>${g.range}</td>
        <td><span class="grade-badge">${g.letter}</span></td>
        <td>${g.meaning}</td>
        <td><strong>${g.gpa}</strong></td>
      </tr>`
    )
    .join('');

  // Grade Calculator inputs
  const calcGrid = document.getElementById('calcGrid');
  calcGrid.innerHTML = t.weights
    .map(
      (w) => `
      <div class="calc-field">
        <label for="calc-${w.id}">${w.name} (/${w.max})</label>
        <input type="number" id="calc-${w.id}" data-weight-id="${w.id}" min="0" max="${w.max}" step="0.5" value="${state.scores[w.id]}" />
      </div>`
    )
    .join('');

  calcGrid.querySelectorAll('input').forEach((input) => {
    input.addEventListener('input', () => {
      const id = input.getAttribute('data-weight-id');
      const max = Number(input.max);
      let val = parseFloat(input.value);
      if (Number.isNaN(val) || val < 0) val = 0;
      if (val > max) val = max;
      state.scores[id] = val;
      updateCalcSummary();
    });
  });

  updateCalcSummary();
}

function updateCalcSummary() {
  const t = CONTENT[state.lang];
  const total = Object.values(state.scores).reduce((sum, v) => sum + (Number(v) || 0), 0);
  const grade = t.grades.find((g) => total >= g.min) || t.grades[t.grades.length - 1];
  document.getElementById('calcSummary').textContent = `${total.toFixed(1)} / 100 — ${grade.letter} (${grade.gpa} • ${grade.meaning})`;
}

function renderResources() {
  const t = CONTENT[state.lang];
  document.getElementById('toolsGrid').innerHTML = t.tools
    .map(
      (tool) => `
      <div class="tool-card">
        <div class="tool-cat">${tool.cat}</div>
        <div class="tool-name">${tool.name}</div>
        <div class="tool-desc">${tool.desc}</div>
      </div>`
    )
    .join('');

  document.getElementById('thaiRefsList').innerHTML = t.thaiRefs.map((r) => `<li>${r}</li>`).join('');
  document.getElementById('engRefsList').innerHTML = t.engRefs.map((r) => `<li>${r}</li>`).join('');
}

function applyTemplate(template) {
  state.template = template;
  document.documentElement.setAttribute('data-template', template);
  localStorage.setItem('se4613240_template_v3', template);
  document.querySelectorAll('.template-option').forEach((opt) => {
    opt.classList.toggle('active', opt.getAttribute('data-template-choice') === template);
  });
}

function renderQuestHud() {
  const hud = document.getElementById('questHud');
  if (!hud) return;
  const t = CONTENT[state.lang];
  const g = state.gamify;
  const completedCount = g.completedChapters.length;
  const xp =
    completedCount * 80 +
    Math.min(g.quizBest, 8) * 25 +
    Math.min(g.flashFlips, 10) * 10 +
    Math.min(g.pokerReveals, 5) * 20 +
    Math.min(g.attendanceCheckins || 0, 15) * 25;
  const maxXp = 1000;
  const pct = Math.min(100, Math.round((xp / maxXp) * 100));
  const level = Math.min(5, Math.floor(xp / 200) + 1);
  const rank = t.questRanks[level - 1];

  const aiChapters = ['w1-2', 'w5-6', 'w7-8', 'w10-11', 'w14', 'w15'];
  const unlocked = {
    first: completedCount >= 1,
    ai: g.completedChapters.some((id) => aiChapters.includes(id)),
    quiz: g.quizBest >= 4,
    flash: g.flashFlips >= 3,
    poker: g.pokerReveals >= 1
  };

  hud.innerHTML = `
    <div class="quest-level-badge">
      <div class="quest-level-circle">
        <small>LV</small>
        <span>${level}</span>
      </div>
      <div>
        <div class="quest-rank-title">${rank}</div>
        <div class="quest-xp-sub">${xp} / ${maxXp} XP • ${completedCount}/9 Quests</div>
      </div>
    </div>

    <div class="quest-bar-wrap">
      <div class="quest-bar-top">
        <span>🎮 ${t.questProgressLabel}</span>
        <strong>${pct}%</strong>
      </div>
      <div class="quest-xp-track">
        <div class="quest-xp-fill" style="width: ${pct}%"></div>
      </div>
    </div>

    <div class="quest-badges-row">
      ${Object.keys(t.questBadges)
        .map((k) => `<span class="q-badge ${unlocked[k] ? 'unlocked' : ''}">${t.questBadges[k]}</span>`)
        .join('')}
    </div>
  `;

  // Sync EduCore Right Panel Donut Chart
  const donut = document.getElementById('rpDonut');
  const donutPct = document.getElementById('rpDonutPct');
  const xpText = document.getElementById('rpXpText');
  if (donut && donutPct && xpText) {
    const chPct = Math.round(((completedCount * 80) / maxXp) * 100);
    const qzPct = Math.round(((Math.min(g.quizBest, 8) * 25) / maxXp) * 100);
    const lbPct = Math.round((((Math.min(g.flashFlips, 10) * 10) + (Math.min(g.pokerReveals, 5) * 20)) / maxXp) * 100);
    const s1 = chPct;
    const s2 = Math.min(100, s1 + qzPct);
    const s3 = Math.min(100, s2 + lbPct);
    donut.style.background = `conic-gradient(#0284c7 0% ${s1}%, #10b981 ${s1}% ${s2}%, #f59e0b ${s2}% ${s3}%, var(--border) ${s3}% 100%)`;
    donutPct.textContent = `${pct}%`;
    xpText.textContent = `${xp} XP`;
  }
}

function applyFontSize(size) {
  if (!FONT_SIZES.includes(size)) size = 'md';
  state.fontSize = size;
  document.documentElement.setAttribute('data-font-size', size);
  localStorage.setItem('se4613240_fontSize', size);

  const decBtn = document.getElementById('fontDecrease');
  const resetBtn = document.getElementById('fontReset');
  const incBtn = document.getElementById('fontIncrease');
  const idx = FONT_SIZES.indexOf(size);

  if (decBtn) decBtn.classList.toggle('active', idx === 0);
  if (resetBtn) resetBtn.classList.toggle('active', idx === 1);
  if (incBtn) incBtn.classList.toggle('active', idx >= 2);
}

function renderInteractiveLab() {
  const t = CONTENT[state.lang];
  const panel = document.getElementById('labPanel');
  if (!panel) return;

  document.querySelectorAll('#labTabs .tab-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-lab-tab') === state.activeLabTab;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });

  if (state.activeLabTab === 'quiz') {
    if (state.quizDone) {
      const total = t.quiz.length;
      const pct = Math.round((state.quizScore / total) * 100);
      panel.innerHTML = `
        <div style="text-align: center; padding: 20px 10px;">
          <div style="font-size: 2.6rem; margin-bottom: 10px;">${pct >= 75 ? '🎉' : '💪'}</div>
          <h3 style="font-size: 1.4rem; margin-bottom: 8px;">${t.quizFinishTitle}</h3>
          <p style="font-size: 1.2rem; font-weight: 700; color: var(--primary); margin-bottom: 18px;">
            ${t.quizScoreLabel}: ${state.quizScore} / ${total} (${pct}%)
          </p>
          <button type="button" id="quizRestartBtn" class="btn btn-primary">${t.quizRestart}</button>
        </div>
      `;
      document.getElementById('quizRestartBtn').addEventListener('click', () => {
        state.quizIdx = 0;
        state.quizScore = 0;
        state.quizSelected = null;
        state.quizDone = false;
        renderInteractiveLab();
      });
      return;
    }

    const q = t.quiz[state.quizIdx];
    const answered = state.quizSelected !== null;
    const isCorrect = state.quizSelected === q.ans;

    panel.innerHTML = `
      <div class="quiz-header-row">
        <span class="quiz-progress-pill">${q.ch} • ${state.quizIdx + 1} / ${t.quiz.length}</span>
        <span class="quiz-progress-pill">${t.quizScoreLabel}: ${state.quizScore}</span>
      </div>
      <div class="quiz-question">${q.q}</div>
      <div class="quiz-options">
        ${q.opts
          .map((opt, idx) => {
            let cls = 'quiz-opt';
            if (answered) {
              if (idx === q.ans) cls += ' correct';
              else if (idx === state.quizSelected) cls += ' wrong';
            }
            return `<button type="button" class="${cls}" data-opt-idx="${idx}" ${answered ? 'disabled' : ''}>${String.fromCharCode(65 + idx)}. ${opt}</button>`;
          })
          .join('')}
      </div>
      ${
        answered
          ? `<div class="quiz-feedback"><strong>${isCorrect ? t.quizCorrectPrefix : t.quizWrongPrefix}</strong>${q.exp}</div>`
          : ''
      }
      <div class="quiz-actions">
        <button type="button" id="quizRestartBtn" class="btn btn-secondary">${t.quizRestart}</button>
        ${answered ? `<button type="button" id="quizNextBtn" class="btn btn-primary">${t.quizNext}</button>` : ''}
      </div>
    `;

    panel.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-opt-idx'));
        state.quizSelected = idx;
        if (idx === q.ans) {
          state.quizScore += 1;
          if (state.quizScore > state.gamify.quizBest) {
            state.gamify.quizBest = state.quizScore;
            saveGamify();
            renderQuestHud();
          }
        }
        renderInteractiveLab();
      });
    });

    document.getElementById('quizRestartBtn').addEventListener('click', () => {
      state.quizIdx = 0;
      state.quizScore = 0;
      state.quizSelected = null;
      state.quizDone = false;
      renderInteractiveLab();
    });

    const nextBtn = document.getElementById('quizNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (state.quizIdx + 1 < t.quiz.length) {
          state.quizIdx += 1;
          state.quizSelected = null;
        } else {
          state.quizDone = true;
          recordStudentQuizScore(state.quizScore, t.quiz.length);
          syncStudentProgressToDirectory();
        }
        renderInteractiveLab();
      });
    }
  } else if (state.activeLabTab === 'flashcards') {
    const card = t.flashcards[state.fcOrder[state.fcIdx]];
    panel.innerHTML = `
      <div class="flashcard-stage">
        <div id="flashcardEl" class="flashcard ${state.fcFlipped ? 'flipped' : ''}" role="button" tabindex="0" aria-label="Flip flashcard">
          <div class="flashcard-face flashcard-front">
            <div class="flashcard-tag">${card.tag} • ${state.fcIdx + 1}/${t.flashcards.length}</div>
            <div class="flashcard-term">${card.term}</div>
            <div class="flashcard-hint">👆 ${t.fcClickFlip}</div>
          </div>
          <div class="flashcard-face flashcard-back">
            <div class="flashcard-tag">${t.fcBackTag}</div>
            <div class="flashcard-def">${card.def}</div>
            <div class="flashcard-hint">👆 ${t.fcClickFlip}</div>
          </div>
        </div>
      </div>
      <div class="flashcard-controls">
        <button type="button" id="fcPrevBtn" class="btn btn-secondary">${t.fcPrev}</button>
        <button type="button" id="fcShuffleBtn" class="btn btn-secondary">${t.fcShuffle}</button>
        <button type="button" id="fcNextBtn" class="btn btn-primary">${t.fcNext}</button>
      </div>
    `;

    const flipCard = () => {
      state.fcFlipped = !state.fcFlipped;
      document.getElementById('flashcardEl').classList.toggle('flipped', state.fcFlipped);
      if (state.fcFlipped) {
        state.gamify.flashFlips += 1;
        saveGamify();
        renderQuestHud();
      }
    };
    const fcEl = document.getElementById('flashcardEl');
    fcEl.addEventListener('click', flipCard);
    fcEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flipCard();
      }
    });

    document.getElementById('fcPrevBtn').addEventListener('click', () => {
      state.fcIdx = (state.fcIdx - 1 + t.flashcards.length) % t.flashcards.length;
      state.fcFlipped = false;
      renderInteractiveLab();
    });
    document.getElementById('fcNextBtn').addEventListener('click', () => {
      state.fcIdx = (state.fcIdx + 1) % t.flashcards.length;
      state.fcFlipped = false;
      renderInteractiveLab();
    });
    document.getElementById('fcShuffleBtn').addEventListener('click', () => {
      state.fcOrder = [...state.fcOrder].sort(() => Math.random() - 0.5);
      state.fcIdx = 0;
      state.fcFlipped = false;
      renderInteractiveLab();
    });
  } else if (state.activeLabTab === 'poker') {
    const deck = ['1', '2', '3', '5', '8', '13', '21', '?'];
    const displayVal = state.pokerCard === null ? '🃏' : state.pokerRevealed ? state.pokerCard : '🔒';
    const displaySub =
      state.pokerCard === null
        ? t.pokerPickPrompt
        : state.pokerRevealed
          ? 'Story Points'
          : t.pokerHidden;

    panel.innerHTML = `
      <div class="poker-stage">
        <div style="text-align: center; max-width: 560px;">
          <h3 style="font-size: 1.15rem; margin-bottom: 6px;">${t.pokerTitle}</h3>
          <p style="font-size: 0.9rem; color: var(--text-muted);">${t.pokerDesc}</p>
        </div>

        <div class="poker-display ${state.pokerRevealed && state.pokerCard !== null ? 'revealed' : ''}">
          <div class="poker-big-val">${displayVal}</div>
          <div class="poker-sub-val">${displaySub}</div>
        </div>

        <div class="poker-deck">
          ${deck
            .map(
              (val) =>
                `<button type="button" class="poker-card-btn ${state.pokerCard === val ? 'selected' : ''}" data-poker-val="${val}">${val}</button>`
            )
            .join('')}
        </div>

        <div class="flashcard-controls">
          <button type="button" id="pokerRevealBtn" class="btn btn-primary" ${state.pokerCard === null ? 'disabled' : ''}>
            ${state.pokerRevealed ? t.pokerHide : t.pokerReveal}
          </button>
          <button type="button" id="pokerResetBtn" class="btn btn-secondary">${t.pokerReset}</button>
        </div>
      </div>
    `;

    panel.querySelectorAll('.poker-card-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.pokerCard = btn.getAttribute('data-poker-val');
        state.pokerRevealed = false;
        renderInteractiveLab();
      });
    });

    document.getElementById('pokerRevealBtn').addEventListener('click', () => {
      if (state.pokerCard !== null) {
        state.pokerRevealed = !state.pokerRevealed;
        if (state.pokerRevealed) {
          state.gamify.pokerReveals += 1;
          saveGamify();
          renderQuestHud();
        }
        renderInteractiveLab();
      }
    });

    document.getElementById('pokerResetBtn').addEventListener('click', () => {
      state.pokerCard = null;
      state.pokerRevealed = false;
      renderInteractiveLab();
    });
  }
}

function escapeHtmlSafe(str) {
  return String(str || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

async function renderAnnouncementsBanner() {
  const bar = document.getElementById('announcementsBar');
  if (!bar) return;
  const isTh = state.lang === 'th';
  let list = [];
  const apiUrl = localStorage.getItem('se4613240_api_url') || 'http://localhost:3000/api';

  try {
    const ctrl = new AbortController();
    setTimeout(() => ctrl.abort(), 1200);
    const res = await fetch(`${apiUrl}/announcements`, { signal: ctrl.signal });
    if (res.ok) {
      apiBackendOnline = true;
      const data = await res.json();
      list = data.announcements || [];
    }
  } catch {}

  if (!list.length) {
    list = JSON.parse(localStorage.getItem('se4613240_announcements') || 'null') || [
      {
        id: 'ann-default',
        title: isTh
          ? 'ยินดีต้อนรับสู่รายวิชา 4613240 วิศวกรรมซอฟต์แวร์ (ภาคเรียนที่ 1/2569)'
          : 'Welcome to 4613240 Software Engineering (Semester 1/2026)',
        body: isTh
          ? 'ติดตามแผนการสอน 17 สัปดาห์, วิดีโอบทเรียน, เกม, ใบงาน และประกาศจากอาจารย์ได้ที่นี่'
          : 'Explore the 17-week schedule, animated lessons, mini-games, worksheets, and announcements here.',
        pinned: true
      }
    ];
  }

  const topAnn = list.find((a) => a.pinned) || list[0];
  if (!topAnn) {
    bar.innerHTML = '';
    return;
  }

  bar.innerHTML = `
    <div class="card" style="padding: 14px 20px; border-left: 4px solid var(--primary); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;">
      <div>
        <div style="font-size: 0.76rem; font-weight: 700; color: var(--primary); text-transform: uppercase;">📢 ${isTh ? 'ประกาศจากอาจารย์ผู้สอน' : 'Instructor Announcement'}</div>
        <div style="font-weight: 700; color: var(--text); margin-top: 2px;">${escapeHtmlSafe(topAnn.title)}</div>
        <div style="font-size: 0.86rem; color: var(--text-secondary); margin-top: 2px;">${escapeHtmlSafe(topAnn.body)}</div>
      </div>
      <a href="admin.html" class="btn btn-secondary btn-xs">${isTh ? '🔐 จัดการประกาศ' : '🔐 Manage'}</a>
    </div>
  `;
}

function updateStudentAuthUI() {
  const btn = document.getElementById('studentAuthBtn');
  const t = CONTENT[state.lang];
  if (btn) {
    btn.textContent = state.currentStudent
      ? `🎓 ${state.currentStudent.fullName.split(' ')[0]} (${state.currentStudent.studentCode})`
      : t.studentAuthBtn;
  }
}

/* ==========================================================================
   Classroom Attendance System (Student Front-Office)
   Syncs with Live Backend API if connected, otherwise uses localStorage
   ========================================================================== */
const ATT_WEEK_TOPICS = [
  { w: 1, th: 'สัปดาห์ที่ 1: บทที่ 1 แนวคิดพื้นฐานวิศวกรรมซอฟต์แวร์', en: 'Week 1: Ch.1 SE Principles & Process' },
  { w: 2, th: 'สัปดาห์ที่ 2: บทที่ 1 SDLC, Agile & AI-Assisted SE', en: 'Week 2: Ch.1 SDLC, Agile & AI-Assisted SE' },
  { w: 3, th: 'สัปดาห์ที่ 3: บทที่ 2 การบริหารโครงการและ Agile/Scrum', en: 'Week 3: Ch.2 Software Project Management' },
  { w: 4, th: 'สัปดาห์ที่ 4: บทที่ 2 Planning Poker & Jira/Trello Lab', en: 'Week 4: Ch.2 Planning Poker & Jira/Trello Lab' },
  { w: 5, th: 'สัปดาห์ที่ 5: บทที่ 3 การออกแบบซอฟต์แวร์และสถาปัตยกรรม', en: 'Week 5: Ch.3 Software Design & Architecture' },
  { w: 6, th: 'สัปดาห์ที่ 6: บทที่ 3 หลักการ SOLID & Clean Code Lab', en: 'Week 6: Ch.3 SOLID Principles & Clean Code' },
  { w: 7, th: 'สัปดาห์ที่ 7: บทที่ 4 Design Patterns (Creational/Structural)', en: 'Week 7: Ch.4 Design Patterns (Part 1)' },
  { w: 8, th: 'สัปดาห์ที่ 8: บทที่ 4 Design Patterns & UML Diagram Lab', en: 'Week 8: Ch.4 Design Patterns & UML Lab' },
  { w: 9, th: 'สัปดาห์ที่ 9: สอบกลางภาค (Midterm Exam)', en: 'Week 9: Midterm Examination' },
  { w: 10, th: 'สัปดาห์ที่ 10: บทที่ 5 การทดสอบซอฟต์แวร์ (Unit & Integration)', en: 'Week 10: Ch.5 Software Testing (Unit/Integration)' },
  { w: 11, th: 'สัปดาห์ที่ 11: บทที่ 5 API & E2E Testing (Postman/Playwright)', en: 'Week 11: Ch.5 API & E2E Testing Lab' },
  { w: 12, th: 'สัปดาห์ที่ 12: บทที่ 6 การประกันคุณภาพ (SQA) & ISO/IEC 25010', en: 'Week 12: Ch.6 SQA & ISO/IEC 25010' },
  { w: 13, th: 'สัปดาห์ที่ 13: บทที่ 6 Code Quality Audit & SonarQube Lab', en: 'Week 13: Ch.6 Code Quality & SonarQube Lab' },
  { w: 14, th: 'สัปดาห์ที่ 14: บทที่ 7 CI/CD & DevOps (GitHub Actions)', en: 'Week 14: Ch.7 CI/CD & DevOps' },
  { w: 15, th: 'สัปดาห์ที่ 15: บทที่ 8 การบำรุงรักษาซอฟต์แวร์ & Refactoring', en: 'Week 15: Ch.8 Maintenance & Refactoring' },
  { w: 16, th: 'สัปดาห์ที่ 16: บทที่ 9 นำเสนอโครงงานกลุ่ม (Project Presentation)', en: 'Week 16: Ch.9 Group Project Presentations' },
  { w: 17, th: 'สัปดาห์ที่ 17: สอบปลายภาค (Final Exam)', en: 'Week 17: Final Examination' }
];

function getLocalAttSessions() {
  const raw = localStorage.getItem('se4613240_att_sessions');
  if (raw !== null) {
    try {
      return JSON.parse(raw);
    } catch {}
  }
  const seed = [
    {
      id: 'att-sess-demo-w1',
      week: 1,
      topic: ATT_WEEK_TOPICS[0].th,
      date: new Date().toISOString().slice(0, 10),
      section: 'ทุกหมู่เรียน',
      pin: '461324',
      durationMin: 0,
      lateAfterMin: 15,
      isOpen: true,
      isDemoSeed: true,
      openedAt: new Date().toISOString(),
      closesAt: null
    }
  ];
  localStorage.setItem('se4613240_att_sessions', JSON.stringify(seed));
  return seed;
}

function getLocalAttRecords() {
  try {
    return JSON.parse(localStorage.getItem('se4613240_att_records') || '[]');
  } catch {
    return [];
  }
}

function saveLocalAttRecords(records) {
  localStorage.setItem('se4613240_att_records', JSON.stringify(records));
}

function getAttStatusLabel(status, isTh) {
  const map = {
    present: isTh ? '✅ มาเรียน' : '✅ Present',
    late: isTh ? '⏰ มาสาย' : '⏰ Late',
    leave: isTh ? '📝 ลาเรียน' : '📝 Leave',
    absent: isTh ? '❌ ขาดเรียน' : '❌ Absent'
  };
  return map[status] || status;
}

async function fetchAttendanceState(lookupCode) {
  const apiUrl = localStorage.getItem('se4613240_api_url') || 'http://localhost:3000/api';
  try {
    const ctrl = new AbortController();
    setTimeout(() => ctrl.abort(), 1200);
    const res = await fetch(`${apiUrl}/attendance/sessions`, { signal: ctrl.signal });
    if (res.ok) {
      apiBackendOnline = true;
      const data = await res.json();
      let records = [];
      if (lookupCode) {
        const r2 = await fetch(`${apiUrl}/attendance/records?studentCode=${encodeURIComponent(lookupCode)}`);
        if (r2.ok) {
          const d2 = await r2.json();
          records = d2.records || [];
        }
      }
      return { mode: 'live', apiUrl, sessions: data.sessions || [], records };
    }
  } catch {}
  const sessions = getLocalAttSessions();
  const allRecords = getLocalAttRecords();
  const records = lookupCode
    ? allRecords.filter((r) => r.studentCode.toLowerCase() === lookupCode.toLowerCase())
    : [];
  return { mode: 'demo', apiUrl, sessions, records };
}

async function renderAttendanceSection() {
  const container = document.getElementById('attendanceStudentApp');
  if (!container) return;

  const isTh = state.lang === 'th';
  const stu = state.currentStudent;
  const activeCode = stu ? stu.studentCode : state.attLookupCode;
  const { mode, apiUrl, sessions, records } = await fetchAttendanceState(activeCode);

  const now = Date.now();
  const openSessions = sessions.filter((s) => s.isOpen && (!s.closesAt || new Date(s.closesAt).getTime() > now));

  // Attendance stats for the active student
  const counts = { present: 0, late: 0, leave: 0, absent: 0 };
  records.forEach((r) => {
    if (counts[r.status] !== undefined) counts[r.status] += 1;
  });
  const totalSessionsForRate = Math.max(sessions.length, records.length, 1);
  const attendedEquivalent = counts.present + counts.late * 0.75 + counts.leave * 0.5;
  const ratePct = records.length ? Math.min(100, Math.round(((counts.present + counts.late) / totalSessionsForRate) * 100)) : 0;
  const estScore = records.length ? Math.min(10, Number(((attendedEquivalent / totalSessionsForRate) * 10).toFixed(1))) : 0;
  const isAtRisk = totalSessionsForRate >= 2 && records.length > 0 && ratePct < 80;

  const fbHtml = state.attFeedback
    ? `<div class="att-msg ${state.attFeedback.ok ? 'ok' : 'err'}">${escapeHtmlSafe(state.attFeedback.msg)}</div>`
    : '';

  const openBannerHtml = openSessions.length
    ? `
      <div class="att-live-banner">
        <div>
          <div style="font-size: 0.78rem; font-weight: 700; color: var(--success);">
            <span class="att-live-dot"></span>${isTh ? 'กำลังเปิดรับเช็คชื่อ' : 'Check-in Open Now'}
          </div>
          <div style="font-weight: 700; font-size: 0.95rem; margin-top: 2px;">${escapeHtmlSafe(openSessions[0].topic)}</div>
          <div style="font-size: 0.8rem; color: var(--text-secondary);">
            📅 ${escapeHtmlSafe(openSessions[0].date)} • ${isTh ? 'หมู่เรียน' : 'Section'}: ${escapeHtmlSafe(openSessions[0].section || 'ทุกหมู่เรียน')}
            ${openSessions[0].closesAt ? ` • ⏱️ ${isTh ? 'ปิดรับ' : 'Closes'} ${new Date(openSessions[0].closesAt).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}` : ''}
          </div>
        </div>
        ${
          openSessions[0].isDemoSeed && mode === 'demo'
            ? `<span class="att-badge present" title="Demo PIN">Demo PIN: 461324</span>`
            : `<span class="att-badge present">${isTh ? 'พร้อมเช็คชื่อ' : 'Active'}</span>`
        }
      </div>
    `
    : `
      <div class="att-live-banner closed">
        <div>
          <div style="font-weight: 700; font-size: 0.92rem;">⏸️ ${isTh ? 'ยังไม่มีรอบเช็คชื่อที่เปิดอยู่ในขณะนี้' : 'No open check-in session right now'}</div>
          <div style="font-size: 0.82rem; color: var(--text-muted); margin-top: 2px;">
            ${isTh ? 'กรุณารออาจารย์เปิดรอบเช็คชื่อหน้าห้องเรียน หรือสามารถแจ้งลาเรียนในแท็บด้านข้างได้' : 'Please wait for the instructor to open a session, or submit a leave request.'}
          </div>
        </div>
        <a href="admin.html" class="btn btn-secondary btn-xs">${isTh ? '🔐 อาจารย์เปิดรอบ' : '🔐 Instructor'}</a>
      </div>
    `;

  const studentIdentityHtml = stu
    ? `
      <div class="att-stu-pill">
        <div>
          <strong>🎓 ${escapeHtmlSafe(stu.fullName)}</strong>
          <span style="color: var(--text-muted); margin-left: 6px;">${escapeHtmlSafe(stu.studentCode)} (${isTh ? 'หมู่' : 'Sec'} ${escapeHtmlSafe(stu.section || '01')})</span>
        </div>
        <button type="button" class="btn btn-secondary btn-xs js-open-stu-auth">${isTh ? 'เปลี่ยนบัญชี' : 'Switch'}</button>
      </div>
    `
    : `
      <div class="att-form-row">
        <div class="att-field">
          <label for="attStuCode">${isTh ? 'รหัสนักศึกษา *' : 'Student ID *'}</label>
          <input type="text" id="attStuCode" value="${escapeHtmlSafe(state.attLookupCode)}" placeholder="เช่น 664123456" required />
        </div>
        <div class="att-field">
          <label for="attStuSec">${isTh ? 'หมู่เรียน' : 'Section'}</label>
          <input type="text" id="attStuSec" value="01" placeholder="01" />
        </div>
      </div>
      <div class="att-field">
        <label for="attStuName">${isTh ? 'ชื่อ-นามสกุล *' : 'Full Name *'}</label>
        <input type="text" id="attStuName" placeholder="${isTh ? 'เช่น นายสมชาย ใจดี' : 'e.g. Somchai Jaidee'}" required />
      </div>
    `;

  const leftBodyHtml =
    state.attTab === 'checkin'
      ? `
        ${openBannerHtml}
        ${fbHtml}
        <form id="attCheckinForm">
          ${
            openSessions.length > 1
              ? `<div class="att-field">
                  <label for="attSessionSelect">${isTh ? 'เลือกรอบเช็คชื่อ' : 'Select Session'}</label>
                  <select id="attSessionSelect">
                    ${openSessions.map((s) => `<option value="${escapeHtmlSafe(s.id)}">${escapeHtmlSafe(s.topic)} (${escapeHtmlSafe(s.date)})</option>`).join('')}
                  </select>
                </div>`
              : `<input type="hidden" id="attSessionSelect" value="${openSessions[0] ? escapeHtmlSafe(openSessions[0].id) : ''}" />`
          }
          ${studentIdentityHtml}
          <div class="att-field">
            <label for="attPinInput">${isTh ? 'รหัสเช็คชื่อ 6 หลัก (PIN จากอาจารย์หน้าห้อง) *' : '6-Digit Classroom PIN *'}</label>
            <input type="text" id="attPinInput" class="att-pin-input" inputmode="numeric" maxlength="6" placeholder="• • • • • •" required ${openSessions.length ? '' : 'disabled'} />
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;" ${openSessions.length ? '' : 'disabled'}>
            ✅ ${isTh ? 'ยืนยันเช็คชื่อเข้าเรียน (+25 XP)' : 'Submit Attendance Check-in (+25 XP)'}
          </button>
        </form>
      `
      : `
        ${fbHtml}
        <form id="attLeaveForm">
          ${studentIdentityHtml}
          <div class="att-form-row">
            <div class="att-field">
              <label for="attLeaveWeek">${isTh ? 'สัปดาห์ที่ขอลา *' : 'Week *'}</label>
              <select id="attLeaveWeek">
                ${ATT_WEEK_TOPICS.map((w) => `<option value="${w.w}">${escapeHtmlSafe(isTh ? w.th : w.en)}</option>`).join('')}
              </select>
            </div>
            <div class="att-field">
              <label for="attLeaveType">${isTh ? 'ประเภทการลา' : 'Leave Type'}</label>
              <select id="attLeaveType">
                <option value="ลาป่วย">${isTh ? '🤒 ลาป่วย (Sick Leave)' : '🤒 Sick Leave'}</option>
                <option value="ลากิจ">${isTh ? '📋 ลากิจ (Personal Leave)' : '📋 Personal Leave'}</option>
                <option value="ติดภารกิจมหาวิทยาลัย">${isTh ? '🏛️ กิจกรรมมหาวิทยาลัย (University Activity)' : '🏛️ University Activity'}</option>
              </select>
            </div>
          </div>
          <div class="att-field">
            <label for="attLeaveReason">${isTh ? 'เหตุผลการลา / หมายเหตุ *' : 'Reason / Details *'}</label>
            <textarea id="attLeaveReason" rows="3" placeholder="${isTh ? 'ระบุอาการหรือเหตุผลความจำเป็นในการลาเรียน...' : 'Provide reason for leave...'}" required></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">
            📩 ${isTh ? 'ส่งใบแจ้งลาเรียนให้อาจารย์' : 'Submit Leave Request'}
          </button>
        </form>
      `;

  container.innerHTML = `
    <div class="att-grid">
      <!-- Left: Check-in & Leave Request -->
      <div class="card">
        <div class="tabs-bar" style="margin-bottom: 16px;">
          <button type="button" class="tab-btn ${state.attTab === 'checkin' ? 'active' : ''}" data-atttab="checkin" style="flex: 1;">
            🔑 ${isTh ? 'เช็คชื่อด้วย PIN' : 'PIN Check-in'}
          </button>
          <button type="button" class="tab-btn ${state.attTab === 'leave' ? 'active' : ''}" data-atttab="leave" style="flex: 1;">
            📝 ${isTh ? 'แจ้งลาเรียน' : 'Leave Request'}
          </button>
        </div>
        ${leftBodyHtml}
      </div>

      <!-- Right: My Attendance History & 80% Eligibility -->
      <div class="card">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px;">
          <h3 class="card-title" style="margin-bottom: 0;">📊 ${isTh ? 'สถิติและประวัติการเข้าเรียนของฉัน' : 'My Attendance Summary'}</h3>
          <span class="att-badge ${mode === 'live' ? 'present' : 'leave'}">${mode === 'live' ? '🟢 Live API' : '🟡 Local Sync'}</span>
        </div>

        ${
          !stu
            ? `<form id="attLookupForm" style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px;">
                <input type="text" id="attLookupInput" value="${escapeHtmlSafe(activeCode)}" placeholder="${isTh ? 'ค้นหาด้วยรหัสนักศึกษา เช่น 664123456' : 'Look up by Student ID'}" style="flex: 1; min-width: 160px; padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-strong); background: var(--bg); color: var(--text); font-family: inherit;" />
                <button type="submit" class="btn btn-secondary btn-xs">🔍 ${isTh ? 'ดูประวัติ' : 'Lookup'}</button>
              </form>`
            : ''
        }

        <div class="att-kpi-grid">
          <div class="att-kpi"><div class="att-kpi-val" style="color: var(--success);">${counts.present}</div><div class="att-kpi-lbl">${isTh ? 'มาเรียน' : 'Present'}</div></div>
          <div class="att-kpi"><div class="att-kpi-val" style="color: #d97706;">${counts.late}</div><div class="att-kpi-lbl">${isTh ? 'มาสาย' : 'Late'}</div></div>
          <div class="att-kpi"><div class="att-kpi-val" style="color: #2563eb;">${counts.leave}</div><div class="att-kpi-lbl">${isTh ? 'ลาเรียน' : 'Leave'}</div></div>
          <div class="att-kpi"><div class="att-kpi-val" style="color: #dc2626;">${counts.absent}</div><div class="att-kpi-lbl">${isTh ? 'ขาดเรียน' : 'Absent'}</div></div>
        </div>

        <div class="att-progress-wrap">
          <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.84rem; font-weight: 700;">
            <span>${isTh ? 'อัตราการเข้าเรียน (เกณฑ์ ≥ 80%)' : 'Attendance Rate (≥ 80% Required)'}</span>
            <span style="color: ${isAtRisk ? '#dc2626' : 'var(--success)'};">${ratePct}% • ${isTh ? 'จิตพิสัยคาดการณ์' : 'Est.'} ${estScore}/10</span>
          </div>
          <div class="att-progress-track">
            <div class="att-progress-fill ${isAtRisk ? 'warn' : ''}" style="width: ${ratePct}%;"></div>
          </div>
          <div style="font-size: 0.78rem; color: ${isAtRisk ? '#dc2626' : 'var(--text-muted)'};">
            ${
              !activeCode
                ? isTh
                  ? 'กรุณาเข้าสู่ระบบหรือเช็คชื่อครั้งแรกเพื่อดูสถิติส่วนตัว'
                  : 'Sign in or check in once to track your personal stats.'
                : isAtRisk
                  ? isTh
                    ? '⚠️ อัตราการเข้าเรียนต่ำกว่า 80% โปรดเข้าเรียนสม่ำเสมอหรือติดต่ออาจารย์ผู้สอน'
                    : '⚠️ Below 80% threshold. Please contact your instructor.'
                  : isTh
                    ? '✅ สถานะการเข้าเรียนอยู่ในเกณฑ์ปกติ'
                    : '✅ Attendance standing is on track.'
            }
          </div>
        </div>

        ${
          records.length
            ? `<div class="schedule-table-wrap" style="max-height: 270px; overflow-y: auto;">
                <table class="schedule-table">
                  <thead><tr><th>${isTh ? 'สัปดาห์/หัวข้อ' : 'Week / Topic'}</th><th>${isTh ? 'สถานะ' : 'Status'}</th><th>${isTh ? 'เวลาบันทึก' : 'Recorded'}</th></tr></thead>
                  <tbody>
                    ${records
                      .map(
                        (r) => `
                        <tr>
                          <td>
                            <div style="font-weight: 600; font-size: 0.84rem;">${escapeHtmlSafe(r.topic || `สัปดาห์ที่ ${r.week}`)}</div>
                            ${r.note ? `<div style="font-size: 0.76rem; color: var(--text-muted);">${escapeHtmlSafe(r.note)}</div>` : ''}
                          </td>
                          <td><span class="att-badge ${escapeHtmlSafe(r.status)}">${getAttStatusLabel(r.status, isTh)}</span></td>
                          <td style="font-size: 0.78rem; white-space: nowrap;">${r.checkedInAt ? new Date(r.checkedInAt).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' }) : escapeHtmlSafe(r.date || '-')}</td>
                        </tr>`
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>`
            : `<p style="font-size: 0.85rem; color: var(--text-muted); text-align: center; padding: 14px 0;">
                ${isTh ? 'ยังไม่มีประวัติการเช็คชื่อสำหรับรหัสนี้' : 'No attendance records found yet.'}
              </p>`
        }
      </div>
    </div>
  `;

  // Tab switchers
  container.querySelectorAll('[data-atttab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.attTab = btn.getAttribute('data-atttab');
      state.attFeedback = null;
      renderAttendanceSection();
    });
  });

  // Switch student account button
  container.querySelectorAll('.js-open-stu-auth').forEach((btn) => {
    btn.addEventListener('click', () => {
      const stuBtn = document.getElementById('studentAuthBtn');
      if (stuBtn) stuBtn.click();
    });
  });

  // Lookup form
  const lookupForm = document.getElementById('attLookupForm');
  if (lookupForm) {
    lookupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.attLookupCode = document.getElementById('attLookupInput').value.trim();
      localStorage.setItem('se4613240_last_att_code', state.attLookupCode);
      renderAttendanceSection();
    });
  }

  // Helper to ensure student appears in local directory if not registered
  function ensureStudentInDirectory(studentCode, fullName, section) {
    const dir = getRegisteredStudents();
    if (!dir.some((s) => s.studentCode.toLowerCase() === studentCode.toLowerCase())) {
      dir.unshift({
        id: 'stu-' + Date.now(),
        studentCode,
        fullName,
        section: section || '01',
        email: '-',
        xp: 25,
        completedCount: 0,
        registeredAt: new Date().toISOString()
      });
      saveRegisteredStudents(dir);
    }
  }

  // PIN Check-in Form
  const checkinForm = document.getElementById('attCheckinForm');
  if (checkinForm) {
    checkinForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const sessionId = document.getElementById('attSessionSelect').value;
      const pin = document.getElementById('attPinInput').value.trim();
      const studentCode = stu ? stu.studentCode : document.getElementById('attStuCode').value.trim();
      const fullName = stu ? stu.fullName : document.getElementById('attStuName').value.trim();
      const section = stu ? stu.section || '01' : (document.getElementById('attStuSec')?.value.trim() || '01');
      const email = stu ? stu.email || '' : '';

      if (!sessionId || !pin || !studentCode || !fullName) {
        state.attFeedback = { ok: false, msg: isTh ? 'กรุณากรอกข้อมูลและรหัส PIN ให้ครบถ้วน' : 'Please fill in all required fields and PIN.' };
        return renderAttendanceSection();
      }

      if (mode === 'live') {
        try {
          const res = await fetch(`${apiUrl}/attendance/checkin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sessionId, pin, studentCode, fullName, section, email })
          });
          const data = await res.json();
          if (!res.ok) {
            state.attFeedback = { ok: false, msg: data.error || 'Check-in failed' };
            return renderAttendanceSection();
          }
          state.attLookupCode = studentCode;
          localStorage.setItem('se4613240_last_att_code', studentCode);
          state.gamify.attendanceCheckins = (state.gamify.attendanceCheckins || 0) + 1;
          saveGamify();
          renderQuestHud();
          syncStudentProgressToDirectory();
          state.attFeedback = {
            ok: true,
            msg: isTh
              ? `✅ เช็คชื่อสำเร็จ! สถานะ: ${getAttStatusLabel(data.record.status, true)} (+25 XP)`
              : `✅ Checked in! Status: ${getAttStatusLabel(data.record.status, false)} (+25 XP)`
          };
          logActivity('attendance', 'attendance_checkin', `${studentCode} ${fullName} เช็คชื่อสำเร็จ (${data.record.status})`);
          return renderAttendanceSection();
        } catch {
          state.attFeedback = { ok: false, msg: isTh ? 'ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้' : 'Server connection failed.' };
          return renderAttendanceSection();
        }
      }

      // Local Static Demo Mode
      const allSessions = getLocalAttSessions();
      const target = allSessions.find((s) => s.id === sessionId);
      if (!target || !target.isOpen) {
        state.attFeedback = { ok: false, msg: isTh ? 'รอบเช็คชื่อนี้ปิดรับแล้ว' : 'This session is closed.' };
        return renderAttendanceSection();
      }
      if (target.closesAt && Date.now() > new Date(target.closesAt).getTime()) {
        state.attFeedback = { ok: false, msg: isTh ? 'หมดเวลาเช็คชื่อสำหรับรอบนี้แล้ว' : 'Check-in window has expired.' };
        return renderAttendanceSection();
      }
      if (String(pin) !== String(target.pin)) {
        state.attFeedback = { ok: false, msg: isTh ? '❌ รหัสเช็คชื่อ (PIN) ไม่ถูกต้อง กรุณาตรวจสอบกับอาจารย์หน้าห้อง' : '❌ Invalid PIN code.' };
        return renderAttendanceSection();
      }
      const allRecs = getLocalAttRecords();
      if (allRecs.some((r) => r.sessionId === sessionId && r.studentCode.toLowerCase() === studentCode.toLowerCase())) {
        state.attFeedback = { ok: false, msg: isTh ? '⚠️ รหัสนักศึกษานี้ได้เช็คชื่อในรอบนี้ไปแล้ว' : '⚠️ You have already checked in for this session.' };
        return renderAttendanceSection();
      }
      const elapsedMin = (Date.now() - new Date(target.openedAt).getTime()) / 60000;
      const status = target.lateAfterMin > 0 && elapsedMin > target.lateAfterMin ? 'late' : 'present';
      allRecs.unshift({
        id: 'att-rec-' + Date.now(),
        sessionId: target.id,
        week: target.week,
        topic: target.topic,
        date: target.date,
        studentCode,
        fullName,
        section,
        email,
        status,
        method: 'pin',
        note: '',
        checkedInAt: new Date().toISOString()
      });
      saveLocalAttRecords(allRecs);
      ensureStudentInDirectory(studentCode, fullName, section);
      state.attLookupCode = studentCode;
      localStorage.setItem('se4613240_last_att_code', studentCode);
      state.gamify.attendanceCheckins = (state.gamify.attendanceCheckins || 0) + 1;
      saveGamify();
      renderQuestHud();
      syncStudentProgressToDirectory();
      state.attFeedback = {
        ok: true,
        msg: isTh
          ? `✅ เช็คชื่อสำเร็จ! สถานะ: ${getAttStatusLabel(status, true)} (+25 XP)`
          : `✅ Checked in! Status: ${getAttStatusLabel(status, false)} (+25 XP)`
      };
      logActivity('attendance', 'attendance_checkin', `${studentCode} ${fullName} เช็คชื่อ ${target.topic} (${status})`);
      renderAttendanceSection();
    });
  }

  // Leave Request Form
  const leaveForm = document.getElementById('attLeaveForm');
  if (leaveForm) {
    leaveForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const week = Number(document.getElementById('attLeaveWeek').value) || 1;
      const leaveType = document.getElementById('attLeaveType').value;
      const reason = document.getElementById('attLeaveReason').value.trim();
      const studentCode = stu ? stu.studentCode : document.getElementById('attStuCode').value.trim();
      const fullName = stu ? stu.fullName : document.getElementById('attStuName').value.trim();
      const section = stu ? stu.section || '01' : (document.getElementById('attStuSec')?.value.trim() || '01');
      const wkObj = ATT_WEEK_TOPICS.find((x) => x.w === week);
      const topic = wkObj ? wkObj.th : `สัปดาห์ที่ ${week}`;
      const date = new Date().toISOString().slice(0, 10);

      if (!studentCode || !fullName || !reason) {
        state.attFeedback = { ok: false, msg: isTh ? 'กรุณากรอกข้อมูลและเหตุผลการลาให้ครบถ้วน' : 'Please fill in all fields.' };
        return renderAttendanceSection();
      }

      if (mode === 'live') {
        try {
          const res = await fetch(`${apiUrl}/attendance/leave`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ week, topic, date, studentCode, fullName, section, leaveType, reason })
          });
          const data = await res.json();
          if (!res.ok) {
            state.attFeedback = { ok: false, msg: data.error || 'Leave request failed' };
            return renderAttendanceSection();
          }
          state.attLookupCode = studentCode;
          localStorage.setItem('se4613240_last_att_code', studentCode);
          state.attFeedback = { ok: true, msg: isTh ? '📩 ส่งใบแจ้งลาเรียนเรียบร้อยแล้ว อาจารย์จะเห็นบันทึกในระบบหลังบ้าน' : '📩 Leave request submitted.' };
          logActivity('attendance', 'attendance_leave', `${studentCode} ${fullName} แจ้ง${leaveType} สัปดาห์ที่ ${week}`);
          return renderAttendanceSection();
        } catch {}
      }

      const allSessions = getLocalAttSessions();
      const matched = allSessions.find((s) => s.week === week);
      const allRecs = getLocalAttRecords();
      allRecs.unshift({
        id: 'att-leave-' + Date.now(),
        sessionId: matched ? matched.id : `leave-w${week}`,
        week,
        topic,
        date,
        studentCode,
        fullName,
        section,
        status: 'leave',
        method: 'leave-form',
        note: `[${leaveType}] ${reason}`,
        checkedInAt: new Date().toISOString()
      });
      saveLocalAttRecords(allRecs);
      ensureStudentInDirectory(studentCode, fullName, section);
      state.attLookupCode = studentCode;
      localStorage.setItem('se4613240_last_att_code', studentCode);
      state.attFeedback = { ok: true, msg: isTh ? '📩 ส่งใบแจ้งลาเรียนเรียบร้อยแล้ว อาจารย์จะเห็นบันทึกในระบบหลังบ้าน' : '📩 Leave request submitted.' };
      logActivity('attendance', 'attendance_leave', `${studentCode} ${fullName} แจ้ง${leaveType} สัปดาห์ที่ ${week}`);
      renderAttendanceSection();
    });
  }
}

/* ==========================================================================
   Assignment & Exam Countdown Cards (Live 1-second Ticker)
   ========================================================================== */
function buildDefaultDeadlines() {
  const daysFromNow = (d, hour = 23, min = 59) => {
    const dt = new Date(Date.now() + d * 86400000);
    dt.setHours(hour, min, 0, 0);
    return dt.toISOString();
  };
  return [
    {
      id: 'dl-w2-lab1',
      title: 'ใบงานที่ 1: เปรียบเทียบ SDLC & ทดลอง AI Prompt วิศวกรรมซอฟต์แวร์',
      titleEn: 'Lab 1: SDLC Comparison & AI Prompt Engineering',
      chapter: 'บทที่ 1 • สัปดาห์ที่ 2',
      type: 'lab',
      weight: '5%',
      dueAt: daysFromNow(1, 23, 59),
      submitUrl: 'https://classroom.google.com/',
      desc: 'วิเคราะห์กรณีศึกษาระบบจองหอพักและเปรียบเทียบ Waterfall vs Agile พร้อมแนบผลลัพธ์จาก AI และข้อวิจารณ์'
    },
    {
      id: 'dl-w4-lab2',
      title: 'ใบงานที่ 2: Sprint Planning, Backlog & Jira/Trello Board',
      titleEn: 'Lab 2: Sprint Planning & Jira/Trello Board',
      chapter: 'บทที่ 2 • สัปดาห์ที่ 4',
      type: 'assignment',
      weight: '10%',
      dueAt: daysFromNow(5, 23, 59),
      submitUrl: 'https://classroom.google.com/',
      desc: 'สร้าง Product Backlog อย่างน้อย 8 User Stories ประเมิน Story Points ด้วย Planning Poker และจัดบอร์ด Sprint 1'
    },
    {
      id: 'dl-w8-design',
      title: 'ใบงานที่ 3: ออกแบบ SOLID Architecture & UML Class Diagram',
      titleEn: 'Lab 3: SOLID Architecture & UML Class Diagram',
      chapter: 'บทที่ 3–4 • สัปดาห์ที่ 8',
      type: 'lab',
      weight: '10%',
      dueAt: daysFromNow(14, 23, 59),
      submitUrl: 'https://classroom.google.com/',
      desc: 'ออกแบบ Class Diagram ด้วย draw.io โดยประยุกต์หลักการ SOLID และ Design Patterns อย่างน้อย 2 รูปแบบ'
    },
    {
      id: 'dl-w9-midterm',
      title: 'สอบกลางภาค (Midterm Examination)',
      titleEn: 'Midterm Examination (Chapters 1–4)',
      chapter: 'บทที่ 1–4 • สัปดาห์ที่ 9',
      type: 'exam',
      weight: '20%',
      dueAt: daysFromNow(21, 9, 0),
      submitUrl: '#assessment',
      desc: 'ข้อสอบปรนัยและอัตนัยประยุกต์ ครอบคลุมบทที่ 1–4 (SDLC, Agile, SOLID, Design Patterns & UML)'
    },
    {
      id: 'dl-w13-qa',
      title: 'ใบงานที่ 4: Automated Testing (Postman/Playwright) & SonarQube',
      titleEn: 'Lab 4: API/E2E Testing & SonarQube Quality Audit',
      chapter: 'บทที่ 5–6 • สัปดาห์ที่ 13',
      type: 'lab',
      weight: '10%',
      dueAt: daysFromNow(35, 23, 59),
      submitUrl: 'https://classroom.google.com/',
      desc: 'เขียน Test Case ตรวจสอบ API ด้วย Postman/Playwright และสรุปผลตรวจคุณภาพโค้ดตามมาตรฐาน ISO/IEC 25010'
    },
    {
      id: 'dl-w16-project',
      title: 'นำเสนอโครงงานกลุ่มฉบับสมบูรณ์ (Final Project Presentation)',
      titleEn: 'Final Group Project Presentation & Demo',
      chapter: 'บทที่ 9 • สัปดาห์ที่ 16',
      type: 'project',
      weight: '25%',
      dueAt: daysFromNow(56, 13, 0),
      submitUrl: 'https://classroom.google.com/',
      desc: 'สาธิตซอฟต์แวร์จริงพร้อม CI/CD Pipeline, รายงานโครงงาน และประเมินร่วมกันโดยเพื่อนร่วมชั้น (Peer) และอาจารย์'
    }
  ];
}

function getLocalDeadlines() {
  const raw = localStorage.getItem('se4613240_deadlines');
  if (raw !== null) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    } catch {}
  }
  const seed = buildDefaultDeadlines();
  localStorage.setItem('se4613240_deadlines', JSON.stringify(seed));
  return seed;
}

function getDoneDeadlineIds() {
  try {
    return JSON.parse(localStorage.getItem('se4613240_done_deadlines') || '[]');
  } catch {
    return [];
  }
}

function saveDoneDeadlineIds(ids) {
  localStorage.setItem('se4613240_done_deadlines', JSON.stringify(ids));
}

let deadlineTickerHandle = null;

function computeRemainingParts(dueIso) {
  const diff = new Date(dueIso).getTime() - Date.now();
  if (diff <= 0) return { diff: 0, d: 0, h: 0, m: 0, s: 0, expired: true };
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { diff, d, h, m, s, expired: false };
}

function tickDeadlineTimers() {
  document.querySelectorAll('.js-cd-timer[data-due]').forEach((el) => {
    const parts = computeRemainingParts(el.getAttribute('data-due'));
    const pad = (n) => String(n).padStart(2, '0');
    const nums = el.querySelectorAll('.cd-num');
    if (nums.length === 4) {
      nums[0].textContent = String(parts.d);
      nums[1].textContent = pad(parts.h);
      nums[2].textContent = pad(parts.m);
      nums[3].textContent = pad(parts.s);
    }
  });
}

async function renderDeadlinesSection() {
  const container = document.getElementById('deadlinesApp');
  if (!container) return;
  const isTh = state.lang === 'th';

  let list = [];
  const apiUrl = localStorage.getItem('se4613240_api_url') || 'http://localhost:3000/api';
  if (apiBackendOnline) {
    try {
      const r = await fetch(`${apiUrl}/deadlines`);
      if (r.ok) {
        const d = await r.json();
        if (Array.isArray(d.deadlines) && d.deadlines.length) list = d.deadlines;
      }
    } catch {}
  }
  if (!list.length) list = getLocalDeadlines();
  list = [...list].sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));

  const doneIds = getDoneDeadlineIds();
  const typeMeta = {
    lab: { icon: '🧪', th: 'ใบงาน Lab', en: 'Lab' },
    assignment: { icon: '📋', th: 'งานมอบหมาย', en: 'Assignment' },
    exam: { icon: '📝', th: 'การสอบ', en: 'Exam' },
    project: { icon: '🎤', th: 'โครงงานกลุ่ม', en: 'Project' }
  };

  const enriched = list.map((item) => {
    const isDone = doneIds.includes(item.id);
    const rem = computeRemainingParts(item.dueAt);
    let urgency = 'normal';
    if (isDone) urgency = 'done';
    else if (rem.expired) urgency = 'expired';
    else if (rem.diff <= 48 * 3600000) urgency = 'urgent';
    else if (rem.diff <= 7 * 86400000) urgency = 'soon';
    return { ...item, isDone, rem, urgency };
  });

  const filter = state.deadlineFilter || 'all';
  const filtered = enriched.filter((x) => {
    if (filter === 'pending') return !x.isDone && !x.rem.expired;
    if (filter === 'soon') return !x.isDone && (x.urgency === 'urgent' || x.urgency === 'soon');
    if (filter === 'done') return x.isDone;
    return true;
  });

  const pendingCnt = enriched.filter((x) => !x.isDone && !x.rem.expired).length;
  const doneCnt = enriched.filter((x) => x.isDone).length;
  const soonCnt = enriched.filter((x) => !x.isDone && (x.urgency === 'urgent' || x.urgency === 'soon')).length;

  const statusBadgeHtml = (x) => {
    if (x.isDone) return `<span class="att-badge present">✅ ${isTh ? 'ส่งงานแล้ว' : 'Submitted'}</span>`;
    if (x.rem.expired) return `<span class="att-badge absent">⌛ ${isTh ? 'หมดเขตแล้ว' : 'Overdue'}</span>`;
    if (x.urgency === 'urgent') return `<span class="att-badge absent">🔥 ${isTh ? 'ด่วนมาก (<48 ชม.)' : 'Urgent (<48h)'}</span>`;
    if (x.urgency === 'soon') return `<span class="att-badge late">⏰ ${isTh ? 'ใกล้กำหนด' : 'Due Soon'}</span>`;
    return `<span class="att-badge leave">🟢 ${isTh ? 'กำลังดำเนินการ' : 'Upcoming'}</span>`;
  };

  const pad = (n) => String(n).padStart(2, '0');

  container.innerHTML = `
    <div class="cd-toolbar">
      <div class="cd-filters">
        <button type="button" class="cd-filter-btn ${filter === 'all' ? 'active' : ''}" data-cdfilter="all">${isTh ? 'ทั้งหมด' : 'All'} (${enriched.length})</button>
        <button type="button" class="cd-filter-btn ${filter === 'pending' ? 'active' : ''}" data-cdfilter="pending">${isTh ? 'ยังไม่ส่ง' : 'Pending'} (${pendingCnt})</button>
        <button type="button" class="cd-filter-btn ${filter === 'soon' ? 'active' : ''}" data-cdfilter="soon">🔥 ${isTh ? 'ใกล้กำหนด' : 'Due Soon'} (${soonCnt})</button>
        <button type="button" class="cd-filter-btn ${filter === 'done' ? 'active' : ''}" data-cdfilter="done">✅ ${isTh ? 'ส่งแล้ว' : 'Completed'} (${doneCnt})</button>
      </div>
      <a href="admin.html" class="btn btn-secondary btn-xs">${isTh ? '⚙️ จัดการกำหนดส่งงาน (อาจารย์)' : '⚙️ Manage Deadlines'}</a>
    </div>

    ${
      filtered.length
        ? `<div class="cd-grid">
            ${filtered
              .map((x) => {
                const tm = typeMeta[x.type] || typeMeta.assignment;
                const titleTxt = !isTh && x.titleEn ? x.titleEn : x.title;
                const isExternal = x.submitUrl && /^https?:\/\//i.test(x.submitUrl);
                return `
                  <article class="cd-card ${x.urgency}">
                    <div class="cd-card-top">
                      <span style="font-size: 0.76rem; font-weight: 700; color: var(--primary);">
                        ${tm.icon} ${escapeHtmlSafe(x.chapter || (isTh ? tm.th : tm.en))}${x.weight ? ` • ${escapeHtmlSafe(x.weight)}` : ''}
                      </span>
                      ${statusBadgeHtml(x)}
                    </div>

                    <h3 class="cd-title">${escapeHtmlSafe(titleTxt)}</h3>
                    <p class="cd-desc">${escapeHtmlSafe(x.desc || '')}</p>

                    <div class="cd-timer js-cd-timer" data-due="${escapeHtmlSafe(x.dueAt)}">
                      <div class="cd-unit"><div class="cd-num">${x.rem.d}</div><div class="cd-lbl">${isTh ? 'วัน' : 'Days'}</div></div>
                      <div class="cd-unit"><div class="cd-num">${pad(x.rem.h)}</div><div class="cd-lbl">${isTh ? 'ชม.' : 'Hrs'}</div></div>
                      <div class="cd-unit"><div class="cd-num">${pad(x.rem.m)}</div><div class="cd-lbl">${isTh ? 'นาที' : 'Min'}</div></div>
                      <div class="cd-unit"><div class="cd-num">${pad(x.rem.s)}</div><div class="cd-lbl">${isTh ? 'วินาที' : 'Sec'}</div></div>
                    </div>

                    <div class="cd-meta">
                      <span>📅 ${isTh ? 'กำหนดส่ง' : 'Due'}: <strong>${new Date(x.dueAt).toLocaleString(isTh ? 'th-TH' : 'en-US', { dateStyle: 'medium', timeStyle: 'short' })}</strong></span>
                    </div>

                    <div class="cd-actions">
                      ${
                        x.submitUrl
                          ? `<a href="${escapeHtmlSafe(x.submitUrl)}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn btn-primary btn-xs">📤 ${isTh ? 'ส่งงาน / รายละเอียด' : 'Open / Submit'}</a>`
                          : ''
                      }
                      <button type="button" class="btn ${x.isDone ? 'btn-secondary' : 'btn-secondary'} btn-xs js-toggle-done" data-id="${escapeHtmlSafe(x.id)}">
                        ${x.isDone ? (isTh ? '✅ ส่งแล้ว (ยกเลิก)' : '✅ Done (Undo)') : isTh ? '☐ ติ๊กว่าส่งงานแล้ว' : '☐ Mark Done'}
                      </button>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>`
        : `<div class="card" style="text-align: center; color: var(--text-muted); padding: 28px;">
            ${isTh ? 'ไม่มีรายการงานในหมวดหมู่นี้' : 'No tasks in this filter.'}
          </div>`
    }
  `;

  container.querySelectorAll('[data-cdfilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.deadlineFilter = btn.getAttribute('data-cdfilter');
      renderDeadlinesSection();
    });
  });

  container.querySelectorAll('.js-toggle-done').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const cur = getDoneDeadlineIds();
      const idx = cur.indexOf(id);
      const task = list.find((d) => d.id === id);
      if (idx >= 0) {
        cur.splice(idx, 1);
        logActivity('chapter', 'deadline_unmark_done', `ยกเลิกสถานะส่งงาน: ${task ? task.title : id}`);
      } else {
        cur.push(id);
        logActivity('chapter', 'deadline_mark_done', `ทำเครื่องหมายส่งงานแล้ว: ${task ? task.title : id}`);
      }
      saveDoneDeadlineIds(cur);
      renderDeadlinesSection();
    });
  });

  if (deadlineTickerHandle) clearInterval(deadlineTickerHandle);
  deadlineTickerHandle = setInterval(tickDeadlineTimers, 1000);
}

/* ==========================================================================
   AI Tutor Q&A Engine (Google Gemini 3.5 Flash Lite / 3 Flash Preview)
   Uses Backend Proxy (/api/tutor/chat) when online, or browser localStorage API key
   ========================================================================== */
function formatTutorMarkdown(raw) {
  let s = escapeHtmlSafe(raw);
  // Fenced code blocks
  s = s.replace(/```(\w*)\n([\s\S]*?)```/g, (_, _lang, code) => `<pre><code>${code}</code></pre>`);
  // Inline code
  s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>');
  // Bold
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Line breaks outside pre
  s = s.replace(/\n/g, '<br />');
  return s;
}

async function sendTutorMessage(question) {
  const q = String(question || '').trim();
  if (!q || state.tutorBusy) return;
  const isTh = state.lang === 'th';

  state.tutorHistory.push({ role: 'user', text: q });
  state.tutorBusy = true;
  logActivity('chatbot', 'tutor_ask', q.slice(0, 200));
  renderTutorSection();

  const apiUrl = localStorage.getItem('se4613240_api_url') || 'http://localhost:3000/api';
  const localKey = (localStorage.getItem('se4613240_gemini_key') || '').trim();
  const model = state.tutorModel || 'gemini-3.5-flash-lite';

  try {
    let reply = '';
    if (apiBackendOnline) {
      const res = await fetch(`${apiUrl}/tutor/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: q,
          history: state.tutorHistory.slice(0, -1).slice(-10),
          model,
          lang: state.lang
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Tutor API error');
      reply = data.reply;
    } else {
      if (!localKey) {
        state.tutorShowKeyBar = true;
        throw new Error(
          isTh
            ? 'กรุณาใส่ Google Gemini API Key ในแถบ "🔑 ตั้งค่า API Key" ด้านบนก่อนเริ่มถามตอบ (คีย์จะถูกเก็บเฉพาะในเบราว์เซอร์เครื่องนี้เท่านั้น เพื่อความปลอดภัย)'
            : 'Please enter your Google Gemini API Key in the "🔑 API Key" bar above first (stored locally in your browser only).'
        );
      }

      const systemPrompt = isTh
        ? 'คุณคือ "AI Tutor" ผู้ช่วยสอนอัจฉริยะประจำรายวิชา 4613240 วิศวกรรมซอฟต์แวร์ (มหาวิทยาลัยราชภัฏสงขลา) ที่สามารถตอบคำถามได้ทุกเรื่อง ทั้งเนื้อหาวิศวกรรมซอฟต์แวร์ การเขียนโปรแกรม ไอที และความรู้ทั่วไป ตอบอย่างชัดเจน สุภาพ กระชับ เข้าใจง่าย และยกตัวอย่างประกอบเมื่อเหมาะสม'
        : 'You are an expert, friendly AI Tutor for Course 4613240 Software Engineering (Songkhla Rajabhat University) and general academic/programming topics. Answer clearly, accurately, and concisely with practical examples.';

      const contents = state.tutorHistory.slice(-10).map((h) => ({
        role: h.role === 'model' ? 'model' : 'user',
        parts: [{ text: h.text }]
      }));

      const tryModels = [model, model === 'gemini-3.5-flash-lite' ? 'gemini-3-flash-preview' : 'gemini-3.5-flash-lite'];
      let lastErr = '';
      for (const m of tryModels) {
        const gRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent?key=${encodeURIComponent(localKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemPrompt }] },
              contents,
              generationConfig: { temperature: 0.7, maxOutputTokens: 1536 }
            })
          }
        );
        const gData = await gRes.json();
        if (gRes.ok) {
          reply = (gData?.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('').trim();
          break;
        }
        lastErr = gData?.error?.message || `HTTP ${gRes.status}`;
      }
      if (!reply) throw new Error(lastErr || 'ไม่สามารถเชื่อมต่อ Google Gemini ได้');
    }

    state.tutorHistory.push({ role: 'model', text: reply });
  } catch (err) {
    state.tutorHistory.push({
      role: 'model',
      text: `⚠️ ${err.message || (isTh ? 'เกิดข้อผิดพลาดในการเชื่อมต่อ AI Tutor' : 'Failed to reach AI Tutor.')}`
    });
  } finally {
    state.tutorBusy = false;
    renderTutorSection();
  }
}

function renderTutorSection() {
  const container = document.getElementById('tutorApp');
  if (!container) return;
  const isTh = state.lang === 'th';
  const savedKey = (localStorage.getItem('se4613240_gemini_key') || '').trim();
  const isReady = apiBackendOnline || Boolean(savedKey);
  const showKeyBar = state.tutorShowKeyBar || (!apiBackendOnline && !savedKey);

  const quickPrompts = isTh
    ? [
        'อธิบายหลักการ SOLID 5 ข้อแบบเข้าใจง่ายพร้อมตัวอย่าง',
        'เปรียบเทียบ Waterfall กับ Agile Scrum ต่างกันอย่างไร?',
        'ช่วยเขียน Test Case สำหรับระบบเช็คชื่อเข้าเรียน',
        'Design Pattern ตัวไหนที่ใช้บ่อยที่สุดในการพัฒนาเว็บ?',
        'อธิบาย CI/CD และ GitHub Actions สำหรับมือใหม่',
        'สอนเขียน SQL JOIN แบบเข้าใจง่ายใน 3 นาที'
      ]
    : [
        'Explain the 5 SOLID principles simply with examples',
        'Compare Waterfall vs Agile Scrum',
        'Write test cases for a classroom attendance system',
        'Which Design Patterns are most common in web dev?',
        'Explain CI/CD and GitHub Actions for beginners',
        'Explain SQL JOIN types in 3 minutes'
      ];

  const welcomeMsg = isTh
    ? 'สวัสดีครับ! ผมคือ **AI Tutor (Google Gemini 3.5 Flash Lite)** 🤖\nถามผมได้ **ทุกเรื่อง** เลยครับ ไม่ว่าจะเป็นเนื้อหารายวิชา 4613240 วิศวกรรมซอฟต์แวร์ (Agile, SOLID, UML, Design Patterns, Testing, CI/CD) การเขียนโปรแกรม หรือคำถามความรู้ทั่วไปครับ'
    : 'Hello! I am your **AI Tutor (Google Gemini 3.5 Flash Lite)** 🤖\nAsk me **anything**—from Software Engineering concepts (Agile, SOLID, UML, Design Patterns, Testing, CI/CD) to coding and general topics!';

  const msgs = state.tutorHistory.length
    ? state.tutorHistory
    : [{ role: 'model', text: welcomeMsg }];

  container.innerHTML = `
    <div class="tutor-shell">
      <div class="tutor-topbar">
        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
          <span class="att-badge ${isReady ? 'present' : 'late'}">
            ${
              apiBackendOnline
                ? '🟢 Backend Proxy Ready'
                : savedKey
                  ? '🟢 Google API Connected'
                  : '🔑 รอตั้งค่า API Key'
            }
          </span>
          <select id="tutorModelSelect" aria-label="Select Gemini Model" style="padding: 5px 10px; border-radius: 8px; border: 1px solid var(--border-strong); background: var(--bg); color: var(--text); font-size: 0.8rem; font-weight: 600;">
            <option value="gemini-3.5-flash-lite" ${state.tutorModel === 'gemini-3.5-flash-lite' ? 'selected' : ''}>✨ Gemini 3.5 Flash Lite (ฟรีล่าสุด)</option>
            <option value="gemini-3-flash-preview" ${state.tutorModel === 'gemini-3-flash-preview' ? 'selected' : ''}>⚡ Gemini 3 Flash Preview</option>
          </select>
        </div>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          ${
            !apiBackendOnline
              ? `<button type="button" id="tutorToggleKeyBtn" class="btn btn-secondary btn-xs">🔑 ${savedKey ? (isTh ? 'เปลี่ยน API Key' : 'Change Key') : isTh ? 'ตั้งค่า API Key' : 'Set API Key'}</button>`
              : ''
          }
          <button type="button" id="tutorClearBtn" class="btn btn-secondary btn-xs">🗑️ ${isTh ? 'เริ่มคุยใหม่' : 'Clear Chat'}</button>
        </div>
      </div>

      ${
        showKeyBar && !apiBackendOnline
          ? `
            <form id="tutorKeyForm" class="tutor-key-bar">
              <span style="font-weight: 700;">🔑 Google API Key:</span>
              <input type="password" id="tutorKeyInput" value="${escapeHtmlSafe(savedKey)}" placeholder="วาง Google Gemini API Key (เก็บเฉพาะในเบราว์เซอร์เครื่องนี้)" autocomplete="off" />
              <button type="submit" class="btn btn-primary btn-xs">💾 ${isTh ? 'บันทึกคีย์' : 'Save Key'}</button>
              ${savedKey ? `<button type="button" id="tutorRemoveKeyBtn" class="btn btn-secondary btn-xs">ลบคีย์</button>` : ''}
            </form>
          `
          : ''
      }

      <div id="tutorMessagesBox" class="tutor-messages" aria-live="polite">
        ${msgs
          .map(
            (m) => `
            <div class="tutor-msg ${m.role}">
              <div class="tutor-avatar" aria-hidden="true">${m.role === 'user' ? '🎓' : '🤖'}</div>
              <div class="tutor-bubble">${formatTutorMarkdown(m.text)}</div>
            </div>`
          )
          .join('')}
        ${
          state.tutorBusy
            ? `<div class="tutor-msg model">
                <div class="tutor-avatar" aria-hidden="true">🤖</div>
                <div class="tutor-bubble" style="color: var(--text-muted);">⏳ ${isTh ? 'กำลังคิดคำตอบด้วย Gemini...' : 'Thinking with Gemini...'}</div>
              </div>`
            : ''
        }
      </div>

      <div class="tutor-chips">
        ${quickPrompts
          .map((p) => `<button type="button" class="tutor-chip js-tutor-chip" data-q="${escapeHtmlSafe(p)}">💡 ${escapeHtmlSafe(p)}</button>`)
          .join('')}
      </div>

      <form id="tutorForm" class="tutor-form" autocomplete="off">
        <input type="text" id="tutorInput" placeholder="${isTh ? 'พิมพ์คำถามที่อยากรู้ได้ทุกเรื่อง เช่น อธิบาย MVC, ช่วยแก้โค้ด Python...' : 'Ask anything about SE, coding, or general topics...'}" ${state.tutorBusy ? 'disabled' : ''} required />
        <button type="submit" class="btn btn-primary" ${state.tutorBusy ? 'disabled' : ''}>
          ${state.tutorBusy ? '⏳...' : isTh ? 'ส่งคำถาม ➤' : 'Ask ➤'}
        </button>
      </form>
    </div>
  `;

  const box = document.getElementById('tutorMessagesBox');
  if (box) box.scrollTop = box.scrollHeight;

  const modelSel = document.getElementById('tutorModelSelect');
  if (modelSel) {
    modelSel.addEventListener('change', (e) => {
      state.tutorModel = e.target.value;
      localStorage.setItem('se4613240_tutor_model', state.tutorModel);
    });
  }

  const toggleKeyBtn = document.getElementById('tutorToggleKeyBtn');
  if (toggleKeyBtn) {
    toggleKeyBtn.addEventListener('click', () => {
      state.tutorShowKeyBar = !state.tutorShowKeyBar;
      renderTutorSection();
    });
  }

  const keyForm = document.getElementById('tutorKeyForm');
  if (keyForm) {
    keyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const k = document.getElementById('tutorKeyInput').value.trim();
      if (k) {
        localStorage.setItem('se4613240_gemini_key', k);
        state.tutorShowKeyBar = false;
        renderTutorSection();
      }
    });
  }

  const removeKeyBtn = document.getElementById('tutorRemoveKeyBtn');
  if (removeKeyBtn) {
    removeKeyBtn.addEventListener('click', () => {
      localStorage.removeItem('se4613240_gemini_key');
      state.tutorShowKeyBar = true;
      renderTutorSection();
    });
  }

  const clearBtn = document.getElementById('tutorClearBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.tutorHistory = [];
      renderTutorSection();
    });
  }

  container.querySelectorAll('.js-tutor-chip').forEach((btn) => {
    btn.addEventListener('click', () => sendTutorMessage(btn.getAttribute('data-q')));
  });

  const form = document.getElementById('tutorForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('tutorInput');
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      sendTutorMessage(val);
    });
  }
}

/* ==========================================================================
   Teaching Evaluation Form (Official SKRU 34-Item Standard + Student Logfile)
   ========================================================================== */
const EVAL_SECTIONS = [
  {
    key: 'self',
    titleTh: 'ส่วนที่ 1: เกณฑ์การประเมินตนเองของนักศึกษา (12 ข้อ)',
    titleEn: 'Part 1: Student Self-Evaluation (12 Items)',
    items: [
      'นักศึกษาตั้งใจและเข้าเรียนตามเวลาที่กำหนดอยู่ในระดับใด',
      'นักศึกษาเข้าใจวัตถุประสงค์ของการศึกษารายวิชานี้ในระดับใด',
      'นักศึกษามีความรู้ "ก่อน" เรียนรายวิชานี้ระดับใด',
      'นักศึกษามีการวางแผนการดำเนินการศึกษาของนักศึกษาอย่างมีระบบตลอดภาคการศึกษาอยู่ในระดับใด',
      'นักศึกษามีความสามารถประยุกต์ใช้สื่อประกอบการเรียนอย่างมีประสิทธิภาพและประสิทธิผลในระดับใด',
      'หลังจากเรียนรายวิชานี้แล้ว นักศึกษาสามารถนำความรู้ไปประยุกต์ใช้เพื่อประกอบอาชีพในอนาคตได้ในระดับใด',
      'นักศึกษามีความพร้อมของอุปกรณ์เทคโนโลยีสารสนเทศเพื่อการเรียนส่วนตัวของนักศึกษาระดับใด',
      'ระดับความพร้อมของการเข้าถึงสัญญาณอินเตอร์เน็ตของนักศึกษา',
      'นักศึกษามีความสามารถในการใช้โปรแกรมการเรียนการสอนออนไลน์ได้ในระดับใด',
      'สภาพแวดล้อมในการเรียนออนไลน์ในที่พักของนักศึกษา',
      'นักศึกษามีความรู้ "หลัง" เรียนรายวิชานี้ระดับใด',
      'นักศึกษามีความสุขในการเรียนรายวิชานี้ระดับใด'
    ]
  },
  {
    key: 'instructor',
    titleTh: 'ส่วนที่ 2: เกณฑ์การประเมินผู้สอน (14 ข้อ)',
    titleEn: 'Part 2: Instructor Evaluation (14 Items)',
    items: [
      'อาจารย์มีการเข้าสอนตรงเวลา',
      'อาจารย์มีการแจ้งแนวการสอน แนะนำแหล่งค้นคว้า และสื่อต่าง ๆ เพื่อประกอบการเรียนการสอน',
      'กระบวนการสอนมีเนื้อหาที่เหมาะสม ครอบคลุมเนื้อหาครบตามแนวการเรียน',
      'นักศึกษามีความเข้าใจเนื้อหาที่อาจารย์สอนระดับใด',
      'อาจารย์มีการสอดแทรกคุณธรรมและจริยธรรมในเนื้อหาระหว่างสอน',
      'อาจารย์มีเทคนิคการจัดการเรียนการสอน สื่อประกอบการสอน หรือวิธีการสอนที่น่าสนใจทั้งภาคทฤษฎี/ปฏิบัติ',
      'อาจารย์มีการสอนให้คิดวิเคราะห์และแก้ปัญหา พร้อมทั้งมีการเชื่อมโยงกับวิชาอื่นที่เกี่ยวข้อง',
      'อาจารย์มีการเปิดโอกาสให้นักศึกษามีส่วนร่วมในการแลกเปลี่ยน ซักถาม แสดงความคิดเห็น หรือสะท้อนกลับ',
      'ระดับการประยุกต์ใช้สื่อ/เทคโนโลยีในการสอนทั้งในรูปแบบเรียนตามปกติและออนไลน์ของอาจารย์',
      'อาจารย์มีความใส่ใจในการประเมินผลความรู้ความเข้าใจของผู้เรียนอย่างต่อเนื่อง',
      'อาจารย์มีการประเมินผลระหว่างเรียนด้วยวิธีการที่หลากหลาย มากกว่า 1 วิธี',
      'อาจารย์มีการแจ้งผลการประเมินระหว่างเรียนให้ทราบก่อนการเพิ่มถอนรายวิชา',
      'อาจารย์มีการจัดกิจกรรมการเรียนรู้ประกอบการจัดการเรียนการสอนที่เหมาะสมกับรายวิชาในระดับใด',
      'อาจารย์มีความเสมอภาคและยุติธรรมกับนักศึกษาทุกคนเท่าเทียมกัน'
    ]
  },
  {
    key: 'support',
    titleTh: 'ส่วนที่ 3: สิ่งสนับสนุนการเรียนการสอน (8 ข้อ)',
    titleEn: 'Part 3: Learning Support & Facilities (8 Items)',
    items: [
      'คุณภาพของสัญญาณอินเตอร์เน็ตภายในมหาวิทยาลัยที่ให้บริการ',
      'ความพอเพียงของแหล่งสืบค้นข้อมูลทางวิชาการที่มหาวิทยาลัยจัดสรรให้ (หนังสือ ตำรา สิ่งพิมพ์ สื่ออิเล็กทรอนิกส์ และฐานข้อมูลออนไลน์ของมหาวิทยาลัย)',
      'ความเหมาะสมของโปรแกรมคอมพิวเตอร์/สิ่งสนับสนุนการเรียนในห้องปฏิบัติการ/ภาคสนาม สำหรับการจัดการเรียนการสอนที่อาจารย์/มหาวิทยาลัยให้บริการ (Google Meet, Zoom, MS Teams)',
      'ระดับคุณภาพห้องเรียน/ห้องปฏิบัติการของรายวิชานี้ เช่น ความสะอาด การถ่ายเทของอากาศภายในห้อง และความสมบูรณ์พร้อมใช้งาน เป็นต้น',
      'ระดับคุณภาพโต๊ะ เก้าอี้ ที่ใช้ภายในห้องเรียน/ห้องปฏิบัติการของรายวิชานี้',
      'ระดับคุณภาพของเครื่องปรับอากาศภายในห้องเรียน',
      'ระดับคุณภาพกระดาน และเครื่องฉายภาพโปรเจคเตอร์',
      'ระดับคุณภาพความปลอดภัยของชีวิตและทรัพย์สินภายในมหาวิทยาลัยของนักศึกษา'
    ]
  }
];

const EVAL_TOTAL_ITEMS = EVAL_SECTIONS.reduce((sum, s) => sum + s.items.length, 0); // 34
const evalDraft = {
  answers: {},
  comment: '',
  gpax: '',
  section: '01',
  studentCode: '',
  studentName: '',
  submitted: false,
  visitLogged: false
};

function getEvalSatisfaction(mean) {
  if (mean >= 4.51) return { level: 'มากที่สุด', status: 'รับรองมาตรฐาน', ok: true };
  if (mean >= 3.51) return { level: 'มาก', status: 'รับรองมาตรฐาน', ok: true };
  if (mean >= 2.51) return { level: 'ปานกลาง', status: 'รับรองมาตรฐาน', ok: true };
  if (mean >= 1.51) return { level: 'น้อย', status: 'ไม่ได้มาตรฐาน', ok: false };
  return { level: 'น้อยที่สุด', status: 'ไม่ได้มาตรฐาน', ok: false };
}

function appendEvalLog(action, detailObj = {}) {
  const stu = state.currentStudent;
  const entry = {
    id: 'evlog-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
    timestamp: new Date().toISOString(),
    action, // 'open_form' | 'submit_evaluation'
    studentCode: detailObj.studentCode || (stu ? stu.studentCode : evalDraft.studentCode || 'Guest'),
    studentName: detailObj.studentName || (stu ? stu.fullName : evalDraft.studentName || 'ผู้เยี่ยมชม'),
    section: detailObj.section || (stu ? stu.section : evalDraft.section || '01'),
    overallMean: detailObj.overallMean ?? null,
    status: detailObj.status || (action === 'submit_evaluation' ? 'ประเมินสำเร็จ' : 'เข้าดูแบบประเมิน')
  };
  try {
    const logs = JSON.parse(localStorage.getItem('se4613240_eval_logs') || '[]');
    logs.unshift(entry);
    localStorage.setItem('se4613240_eval_logs', JSON.stringify(logs.slice(0, 1000)));
  } catch {}

  if (typeof logActivity === 'function') {
    logActivity('evaluation', action, `${entry.studentCode} (${entry.studentName}) Sec.${entry.section} ${entry.overallMean ? `Mean=${entry.overallMean}` : ''}`);
  }
  return entry;
}

function renderEvaluationSection() {
  const app = document.getElementById('evaluationApp');
  if (!app) return;
  const isTh = state.lang === 'th';
  const stu = state.currentStudent;

  const curCode = stu ? stu.studentCode : evalDraft.studentCode;
  const curName = stu ? stu.fullName : evalDraft.studentName;
  const curSec = stu ? stu.section || '01' : evalDraft.section;

  const savedList = JSON.parse(localStorage.getItem('se4613240_evaluations') || '[]');
  const alreadySubmitted = curCode && savedList.find((e) => e.studentCode === curCode);

  if (alreadySubmitted || evalDraft.submitted) {
    const rec = alreadySubmitted || savedList[0];
    const sat = getEvalSatisfaction(rec ? rec.overallMean : 5);
    app.innerHTML = `
      <div class="eval-card" style="text-align: center; padding: 36px 24px;">
        <div style="font-size: 3rem; margin-bottom: 10px;">🎉</div>
        <h3 style="font-size: 1.35rem; margin-bottom: 8px;">${isTh ? 'บันทึกผลการประเมินการสอนเรียบร้อยแล้ว!' : 'Teaching Evaluation Submitted!'}</h3>
        <p style="color: var(--text-secondary); margin-bottom: 14px;">
          ${isTh ? `ผู้ประเมิน: <strong>${escapeHtmlSafe(rec?.studentName || curName)}</strong> (${escapeHtmlSafe(rec?.studentCode || curCode)}) • Sec. ${escapeHtmlSafe(rec?.section || curSec)}` : `Submitted by: <strong>${escapeHtmlSafe(rec?.studentName || curName)}</strong> (${escapeHtmlSafe(rec?.studentCode || curCode)})`}
        </p>
        <div style="display: inline-flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-bottom: 18px;">
          <span class="tag tag-hours">Mean รวม: <strong>${rec ? Number(rec.overallMean).toFixed(2) : '-'}</strong> / 5.00</span>
          <span class="tag" style="background: var(--success-soft); color: var(--success);">ระดับ: ${sat.level} (${sat.status})</span>
          <span class="tag tag-ai">📜 บันทึก Logfile แล้ว</span>
        </div>
        <div>
          <button type="button" id="evalNewBtn" class="btn btn-secondary btn-xs">${isTh ? 'ประเมินในนามนักศึกษาคนอื่น / ทำใหม่' : 'Submit Another Response'}</button>
        </div>
      </div>
    `;
    document.getElementById('evalNewBtn').addEventListener('click', () => {
      evalDraft.submitted = false;
      evalDraft.answers = {};
      evalDraft.comment = '';
      if (!stu) {
        evalDraft.studentCode = '';
        evalDraft.studentName = '';
      }
      renderEvaluationSection();
    });
    return;
  }

  const answeredCount = Object.keys(evalDraft.answers).length;

  app.innerHTML = `
    <div class="eval-card">
      <div class="eval-meta-bar">
        <div>
          <strong>${isTh ? 'รายวิชา:' : 'Course:'}</strong> 4613240 วิศวกรรมซอฟต์แวร์ (Software Engineering) • <strong>${isTh ? 'ภาคเรียน:' : 'Term:'}</strong> 1/2569 • <strong>${isTh ? 'ประเภทผู้เรียน:' : 'Type:'}</strong> ปกติ
        </div>
        <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
          <span class="quiz-progress-pill">${isTh ? 'ตอบแล้ว' : 'Answered'}: ${answeredCount} / ${EVAL_TOTAL_ITEMS}</span>
          <button type="button" id="evalFillAll5" class="btn btn-secondary btn-xs" title="กรอกคะแนน 5 ทุกข้อเพื่อทดสอบรวดเร็ว">⚡ ${isTh ? 'ให้ 5 ทุกข้อ' : 'Quick Fill 5'}</button>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-bottom: 16px;">
        <div>
          <label style="display: block; font-size: 0.8rem; font-weight: 600; margin-bottom: 4px;">${isTh ? 'รหัสนักศึกษา *' : 'Student ID *'}</label>
          <input type="text" id="evalCode" value="${escapeHtmlSafe(curCode)}" placeholder="เช่น 664123456" ${stu ? 'readonly' : ''} style="width: 100%; height: 38px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--border-strong); background: var(--bg); color: var(--text); font-family: inherit;" />
        </div>
        <div>
          <label style="display: block; font-size: 0.8rem; font-weight: 600; margin-bottom: 4px;">${isTh ? 'ชื่อ-นามสกุล *' : 'Full Name *'}</label>
          <input type="text" id="evalName" value="${escapeHtmlSafe(curName)}" placeholder="เช่น นายสมชาย ใจดี" ${stu ? 'readonly' : ''} style="width: 100%; height: 38px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--border-strong); background: var(--bg); color: var(--text); font-family: inherit;" />
        </div>
        <div>
          <label style="display: block; font-size: 0.8rem; font-weight: 600; margin-bottom: 4px;">${isTh ? 'หมู่เรียน (Sec.)' : 'Section'}</label>
          <input type="text" id="evalSec" value="${escapeHtmlSafe(curSec)}" placeholder="01" style="width: 100%; height: 38px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--border-strong); background: var(--bg); color: var(--text); font-family: inherit;" />
        </div>
        <div>
          <label style="display: block; font-size: 0.8rem; font-weight: 600; margin-bottom: 4px;">GPAX (${isTh ? 'ถ้ามี' : 'Optional'})</label>
          <input type="number" id="evalGpax" value="${escapeHtmlSafe(evalDraft.gpax)}" step="0.01" min="0" max="4" placeholder="เช่น 3.25" style="width: 100%; height: 38px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--border-strong); background: var(--bg); color: var(--text); font-family: inherit;" />
        </div>
      </div>

      <div class="eval-legend-bar">
        <strong>${isTh ? 'ระดับความพึงพอใจ:' : 'Scale:'}</strong>
        <span><strong>5</strong> = มากที่สุด (4.51–5.00)</span>
        <span><strong>4</strong> = มาก (3.51–4.50)</span>
        <span><strong>3</strong> = ปานกลาง (2.51–3.50)</span>
        <span><strong>2</strong> = น้อย (1.51–2.50)</span>
        <span><strong>1</strong> = น้อยที่สุด (1.00–1.50)</span>
      </div>

      <form id="evalForm">
        ${EVAL_SECTIONS.map((sec) => {
          const secAnswered = sec.items.filter((_, idx) => evalDraft.answers[`${sec.key}_${idx + 1}`]).length;
          return `
            <div class="eval-section-block">
              <div class="eval-section-head">
                <span>${isTh ? sec.titleTh : sec.titleEn}</span>
                <span style="font-size: 0.78rem;">${secAnswered}/${sec.items.length}</span>
              </div>
              ${sec.items
                .map((txt, idx) => {
                  const qId = `${sec.key}_${idx + 1}`;
                  const chosen = evalDraft.answers[qId];
                  return `
                    <div class="eval-row">
                      <span class="eval-num">${idx + 1}</span>
                      <span class="eval-text">${txt}</span>
                      <div class="eval-scale-group" role="radiogroup" aria-label="${qId}">
                        ${[1, 2, 3, 4, 5]
                          .map(
                            (v) =>
                              `<button type="button" class="eval-score-btn ${chosen === v ? 'selected' : ''}" data-eq="${qId}" data-val="${v}">${v}</button>`
                          )
                          .join('')}
                      </div>
                    </div>`;
                })
                .join('')}
            </div>`;
        }).join('')}

        <div style="margin-bottom: 16px;">
          <label for="evalComment" style="display: block; font-size: 0.88rem; font-weight: 700; margin-bottom: 6px;">💬 ${isTh ? 'ความคิดเห็นเพิ่มเติม / ข้อเสนอแนะต่อการจัดการเรียนการสอน' : 'Additional Comments & Suggestions'}</label>
          <textarea id="evalComment" rows="3" placeholder="${isTh ? 'พิมพ์ข้อเสนอแนะที่เป็นประโยชน์ต่อการพัฒนาการเรียนการสอน...' : 'Share constructive feedback...'}" style="width: 100%; padding: 12px 14px; border-radius: 10px; border: 1px solid var(--border-strong); background: var(--bg); color: var(--text); font-family: inherit; font-size: 0.9rem;">${escapeHtmlSafe(evalDraft.comment)}</textarea>
        </div>

        <div id="evalErr" style="display: none; padding: 10px 14px; border-radius: 8px; background: rgba(239,68,68,0.12); color: #dc2626; font-size: 0.86rem; font-weight: 600; margin-bottom: 12px;"></div>

        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;">
          <span style="font-size: 0.82rem; color: var(--text-muted);">🛡️ ${isTh ? 'ระบบจะบันทึก Log การเข้าประเมินและคะแนนลงฐานข้อมูลอัตโนมัติ (+50 XP)' : 'Evaluation & individual access log are recorded automatically (+50 XP).'}</span>
          <button type="submit" class="btn btn-primary">✅ ${isTh ? 'ส่งแบบประเมินการสอน (34 ข้อ)' : 'Submit Evaluation (34 Items)'}</button>
        </div>
      </form>
    </div>
  `;

  // Sync draft inputs
  const syncInputs = () => {
    if (!stu) {
      evalDraft.studentCode = document.getElementById('evalCode').value.trim();
      evalDraft.studentName = document.getElementById('evalName').value.trim();
    }
    evalDraft.section = document.getElementById('evalSec').value.trim() || '01';
    evalDraft.gpax = document.getElementById('evalGpax').value.trim();
    evalDraft.comment = document.getElementById('evalComment').value;
  };

  app.querySelectorAll('.eval-score-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      syncInputs();
      if (!evalDraft.visitLogged) {
        evalDraft.visitLogged = true;
        appendEvalLog('open_form');
      }
      evalDraft.answers[btn.getAttribute('data-eq')] = Number(btn.getAttribute('data-val'));
      renderEvaluationSection();
    });
  });

  document.getElementById('evalFillAll5').addEventListener('click', () => {
    syncInputs();
    EVAL_SECTIONS.forEach((sec) => {
      sec.items.forEach((_, idx) => {
        evalDraft.answers[`${sec.key}_${idx + 1}`] = 5;
      });
    });
    renderEvaluationSection();
  });

  document.getElementById('evalForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    syncInputs();
    const errEl = document.getElementById('evalErr');
    errEl.style.display = 'none';

    const code = stu ? stu.studentCode : evalDraft.studentCode;
    const name = stu ? stu.fullName : evalDraft.studentName;
    if (!code || !name) {
      errEl.textContent = isTh ? 'กรุณากรอกรหัสนักศึกษาและชื่อ-นามสกุลก่อนส่งแบบประเมิน' : 'Please enter Student ID and Full Name.';
      errEl.style.display = 'block';
      return;
    }
    if (Object.keys(evalDraft.answers).length < EVAL_TOTAL_ITEMS) {
      errEl.textContent = isTh
        ? `กรุณาประเมินให้ครบทั้ง ${EVAL_TOTAL_ITEMS} ข้อ (ตอนนี้ตอบแล้ว ${Object.keys(evalDraft.answers).length}/${EVAL_TOTAL_ITEMS} ข้อ)`
        : `Please answer all ${EVAL_TOTAL_ITEMS} items (${Object.keys(evalDraft.answers).length}/${EVAL_TOTAL_ITEMS} answered).`;
      errEl.style.display = 'block';
      return;
    }

    const vals = Object.values(evalDraft.answers);
    const overallMean = Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2));
    const secMeans = {};
    EVAL_SECTIONS.forEach((sec) => {
      const sv = sec.items.map((_, idx) => evalDraft.answers[`${sec.key}_${idx + 1}`]);
      secMeans[sec.key] = Number((sv.reduce((a, b) => a + b, 0) / sv.length).toFixed(2));
    });

    const record = {
      id: 'eval-' + Date.now(),
      studentCode: code,
      studentName: name,
      section: evalDraft.section || '01',
      gpax: evalDraft.gpax ? Number(evalDraft.gpax) : null,
      answers: { ...evalDraft.answers },
      sectionMeans: secMeans,
      overallMean,
      comment: evalDraft.comment.trim(),
      submittedAt: new Date().toISOString()
    };

    // Save locally
    const list = JSON.parse(localStorage.getItem('se4613240_evaluations') || '[]');
    list.unshift(record);
    localStorage.setItem('se4613240_evaluations', JSON.stringify(list));

    // Write dedicated Evaluation Logfile entry
    appendEvalLog('submit_evaluation', {
      studentCode: code,
      studentName: name,
      section: record.section,
      overallMean,
      status: 'ส่งแบบประเมินสำเร็จ'
    });

    // Sync to Backend API if online
    const apiUrl = localStorage.getItem('se4613240_api_url') || 'http://localhost:3000/api';
    try {
      await fetch(`${apiUrl}/evaluations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record)
      });
    } catch {}

    evalDraft.submitted = true;
    renderEvaluationSection();
  });
}

function renderAll() {
  renderStaticTexts();
  updateStudentAuthUI();
  renderQuestHud();
  syncStudentProgressToDirectory();
  renderAnnouncementsBanner();
  renderAttendanceSection();
  renderDeadlinesSection();
  renderTutorSection();
  renderDomains();
  renderSyllabus();
  renderChaptersHub();
  renderInteractiveLab();
  renderEvaluationSection();
  renderAssessment();
  renderResources();
  renderChatQuickChips();
  applyTheme(state.theme);
  applyTemplate(state.template);
  applyFontSize(state.fontSize);
}

/* ==========================================================================
   Offline Course-Only Chatbot Engine
   Strictly answers using ONLY data from CONTENT (this website)
   ========================================================================== */
const CHAPTER_ID_MAP = {
  1: 'w1-2',
  2: 'w3-4',
  3: 'w5-6',
  4: 'w7-8',
  5: 'w10-11',
  6: 'w12-13',
  7: 'w14',
  8: 'w15',
  9: 'w16'
};

function formatChapterReply(item, lang) {
  const isTh = lang === 'th';
  const lines = [
    `📘 ${item.title} (${item.week}${item.hours ? ` • ${item.hours} ${isTh ? 'ชม.' : 'hrs'}` : ''})`,
    isTh ? '• หัวข้อเนื้อหา:' : '• Key Topics:',
    ...item.topics.map((tp) => `  - ${tp}`),
    `${isTh ? '• ปฏิบัติ (Lab):' : '• Lab:'} ${item.lab}`
  ];
  if (item.aiActivity) {
    lines.push(`${isTh ? '• กิจกรรม AI:' : '• AI Activity:'} ${item.aiActivity}`);
  }
  lines.push(`${isTh ? '• สื่อ/เครื่องมือ:' : '• Tools/Media:'} ${item.media.join(', ')}`);
  return lines.join('\n');
}

function getOfflineBotReply(rawText) {
  const lang = state.lang;
  const t = CONTENT[lang];
  const isTh = lang === 'th';
  const q = rawText.trim().toLowerCase();
  if (!q) return t.chatOutOfScope;

  const hasAny = (keywords) => keywords.some((k) => q.includes(k));

  // Greetings / Thanks
  if (/^(สวัสดี|หวัดดี|ดีครับ|ดีค่ะ|hello|hi|hey)\b/.test(q)) {
    return t.chatWelcome;
  }
  if (hasAny(['ขอบคุณ', 'thank', 'thanks'])) {
    return isTh
      ? 'ยินดีครับ! หากมีคำถามเพิ่มเติมเกี่ยวกับรายวิชา 4613240 วิศวกรรมซอฟต์แวร์ ถามได้ตลอดเลยครับ 😊'
      : 'You are welcome! Feel free to ask anything else about 4613240 Software Engineering 😊';
  }

  // 1. Specific Chapter lookup (บทที่ 1-9 / chapter 1-9 / ch 1-9)
  const chMatch = q.match(/(?:บทที่|บท|chapter|ch\.?)\s*([1-9])/i);
  if (chMatch) {
    const chNum = Number(chMatch[1]);
    const item = t.syllabus.find((s) => s.id === CHAPTER_ID_MAP[chNum]);
    if (item) return formatChapterReply(item, lang);
  }

  // 2. Specific Week lookup (สัปดาห์ 1-17 / week 1-17)
  const wkMatch = q.match(/(?:สัปดาห์ที่|สัปดาห์|week|wk\.?)\s*(\d{1,2})/i);
  if (wkMatch) {
    const wk = Number(wkMatch[1]);
    const weekMap = {
      1: 'w1-2', 2: 'w1-2', 3: 'w3-4', 4: 'w3-4', 5: 'w5-6', 6: 'w5-6',
      7: 'w7-8', 8: 'w7-8', 9: 'w9', 10: 'w10-11', 11: 'w10-11',
      12: 'w12-13', 13: 'w12-13', 14: 'w14', 15: 'w15', 16: 'w16', 17: 'w17'
    };
    const item = t.syllabus.find((s) => s.id === weekMap[wk]);
    if (item) return formatChapterReply(item, lang);
  }

  // 3. Instructor / Contact / Email / Consultation / Location
  if (hasAny(['อาจารย์', 'ผู้สอน', 'สารภี', 'อีเมล', 'email', 'mail', 'ติดต่อ', 'ปรึกษา', 'office hour', 'อาคาร', 'สถานที่', 'ห้องเรียน', 'instructor', 'contact', 'sarapee'])) {
    return isTh
      ? `👩‍🏫 อาจารย์ผู้รับผิดชอบและผู้สอน: ${t.instructorName}\n🏛️ สถานที่เรียน: ${t.roomValue}\n📧 อีเมล: sarapee.ch@skru.ac.th\n🕒 เวลาให้คำปรึกษา: ${t.officeHoursValue}\n📚 ช่องทางส่งงาน: Google Classroom`
      : `👩‍🏫 Instructor: ${t.instructorName}\n🏛️ Classroom: ${t.roomValue}\n📧 Email: sarapee.ch@skru.ac.th\n🕒 Consultation: ${t.officeHoursValue}\n📚 Submissions: Google Classroom`;
  }

  // 4. Exams (Midterm / Final)
  if (hasAny(['สอบกลางภาค', 'สอบปลายภาค', 'midterm', 'final', 'สอบสัปดาห์', 'exam'])) {
    return isTh
      ? '📝 ตารางสอบรายวิชา 4613240:\n• สอบกลางภาค: สัปดาห์ที่ 9 (เนื้อหาบทที่ 1–4, สัดส่วน 20%)\n• สอบปลายภาค: สัปดาห์ที่ 17 (ภาพรวมตลอดภาคการศึกษา, สัดส่วน 20%)\n• สอบย่อย: ตลอดภาคการศึกษา (สัดส่วน 10%)'
      : '📝 Exam Schedule for 4613240:\n• Midterm Exam: Week 9 (Chapters 1–4, 20% weight)\n• Final Exam: Week 17 (Comprehensive, 20% weight)\n• Quizzes: Throughout the semester (10% weight)';
  }

  // 5. Assessment / Weights / Grades
  if (hasAny(['คะแนน', 'เกรด', 'grade', 'ประเมิน', 'วัดผล', 'น้ำหนัก', 'เปอร์เซ็นต์', 'สัดส่วน', 'ตัดเกรด', 'weight', 'score', 'gpa'])) {
    const wLines = t.weights.map((w) => `• ${w.name}: ${w.max}% (${w.when})`);
    const gSummary = isTh
      ? 'เกณฑ์เกรด: A (80–100), B+ (75–79), B (70–74), C+ (65–69), C (60–64), D+ (55–59), D (50–54), E (0–49)'
      : 'Grading Scale: A (80–100), B+ (75–79), B (70–74), C+ (65–69), C (60–64), D+ (55–59), D (50–54), E (0–49)';
    return `${isTh ? '📊 สัดส่วนการวัดผล (รวม 100%):' : '📊 Assessment Weights (100%):'}\n${wLines.join('\n')}\n\n${gSummary}`;
  }

  // 6. Course Info / Credits / Hours / Pre-req / Description
  if (hasAny(['รหัส', 'หน่วยกิต', 'credit', 'ภาคเรียน', 'ชั้นปี', 'บังคับก่อน', 'prereq', 'co-req', 'คำอธิบาย', 'จุดมุ่งหมาย', 'ชั่วโมง', 'บรรยาย', 'ศึกษาด้วยตนเอง', 'overview', 'course info', '4613240'])) {
    return isTh
      ? `📚 ข้อมูลรายวิชา:\n• รหัสและชื่อวิชา: 4613240 วิศวกรรมซอฟต์แวร์ (Software Engineering)\n• หน่วยกิต: 3 หน่วยกิต (2-2-5) — บรรยาย 30 ชม., ปฏิบัติ 30 ชม., ศึกษาด้วยตนเอง 75 ชม.\n• ภาคการศึกษา / ชั้นปี: 1/2569 • ชั้นปีที่ 3 (วท.บ. วิทยาการคอมพิวเตอร์ มรภ.สงขลา)\n• วิชาบังคับก่อน: ไม่มี\n• คำอธิบายย่อ: ${t.courseDesc}`
      : `📚 Course Information:\n• Course: 4613240 Software Engineering (B.Sc. Computer Science, SKRU)\n• Credits: 3 (2-2-5) — Lecture 30 hrs, Lab 30 hrs, Self-study 75 hrs\n• Term / Year: Semester 1/2026 (2569) • 3rd Year\n• Pre-requisite: None\n• Description: ${t.courseDesc}`;
  }

  // 7. 5 Learning Outcome Domains
  if (hasAny(['ผลการเรียนรู้', '5 ด้าน', 'คุณธรรม', 'จริยธรรม', 'ทักษะทางปัญญา', 'ความสัมพันธ์', 'outcome', 'domain', 'tqf', 'มคอ'])) {
    const dLines = t.domains.map((d) => `• ${d.title} (${d.codes.join(', ')})`);
    return `${isTh ? '🎯 ผลการเรียนรู้ 5 ด้านตาม มคอ.3:' : '🎯 5 TQF3 Learning Outcome Domains:'}\n${dLines.join('\n')}`;
  }

  // 8. Tools & Software
  if (hasAny(['เครื่องมือ', 'ซอฟต์แวร์ที่ใช้', 'tool', 'software used', 'โปรแกรมอะไร'])) {
    const toolLines = t.tools.map((tl) => `• ${tl.name} (${tl.cat}) — ${tl.desc}`);
    return `${isTh ? '🛠️ เครื่องมือที่ใช้ในรายวิชานี้:' : '🛠️ Tools Used in This Course:'}\n${toolLines.join('\n')}`;
  }

  // 9. Textbooks & References
  if (hasAny(['หนังสือ', 'ตำรา', 'เอกสาร', 'อ้างอิง', 'reference', 'textbook', 'book', 'pressman', 'sommerville', 'fowler', 'martin', 'gamma'])) {
    return isTh
      ? '📖 เอกสารและตำราอ้างอิงหลัก:\n• สไลด์และเอกสารประกอบการสอน 4613240 โดย ผศ.สารภี จุลแก้ว (2569)\n• ภาษาไทย: น้ำฝน อัศวเมฆิน (2558), กิตติ และพนิดา (2551), กิตติพงษ์ กลมกล่อม (2552)\n• ภาษาอังกฤษ: Pressman & Maxim (2019), Sommerville (2015), Fowler (2018), Martin (2017), Gamma et al. (1994)\n• ออนไลน์: Atlassian Agile Coach, GitHub Actions Docs, SonarQube Docs'
      : '📖 Primary Materials & References:\n• Lecture Slides & Handouts (4613240) by Asst. Prof. Sarapee Chulkaew (2026)\n• Textbooks: Pressman & Maxim (2019), Sommerville (2015), Fowler (2018), Martin (2017), Gamma et al. (1994)\n• Thai Texts: Assawamekin (2015), Pakdeewattanakul & Panichkul (2008), Klomklom (2009)\n• Online Docs: Atlassian Agile Coach, GitHub Actions Docs, SonarQube Docs';
  }

  // 10. Interactive Lab / Videos / Syllabus overview
  if (hasAny(['แผนการสอน', 'syllabus', 'กี่บท', 'เรียนอะไรบ้าง', 'หัวข้อทั้งหมด'])) {
    const list = t.syllabus.map((s) => `• ${s.week}: ${s.title}`).join('\n');
    return `${isTh ? '🗓️ ภาพรวมแผนการสอน 17 สัปดาห์:' : '🗓️ 17-Week Syllabus Overview:'}\n${list}`;
  }

  if (hasAny(['quiz', 'แบบทดสอบ', 'flashcard', 'แฟลชการ์ด', 'planning poker', 'interactive', 'วิดีโอ', 'video'])) {
    return isTh
      ? '🎮 บนเว็บไซต์นี้มีเครื่องมือโต้ตอบสำหรับนักศึกษา:\n• Interactive Lab: Quiz ท้ายบท (8 ข้อ), Flashcards 3D ทบทวน (10 ใบ), และการ์ด Planning Poker (บทที่ 2)\n• เครื่องคำนวณเกรดคาดการณ์ (Grade Simulator) ในส่วนการประเมินผล\n• วิดีโอกรณีศึกษาการใช้งานเครื่องมือในบทที่ 1 และบทที่ 2'
      : '🎮 Interactive features available on this website:\n• Interactive Lab: 8-question Chapter Quiz, 10 3D Study Flashcards, and Agile Planning Poker (Ch. 2)\n• Interactive Grade Simulator in the Assessment section\n• Embedded case-study & tool tutorial videos in Chapters 1 and 2';
  }

  // 11. Dynamic search across syllabus chapters (e.g. SOLID, Postman, Jira, CI/CD, ISO, Refactoring, Ariane, AI)
  const matches = t.syllabus.filter((item) => {
    const blob = [item.title, ...item.topics, item.lab, item.aiActivity, ...item.media].join(' ').toLowerCase();
    return blob.includes(q) || q.split(/\s+/).some((tok) => tok.length >= 3 && blob.includes(tok));
  });

  if (matches.length === 1) {
    return formatChapterReply(matches[0], lang);
  }
  if (matches.length > 1) {
    const summary = matches.slice(0, 4).map((m) => `• ${m.week}: ${m.title}`).join('\n');
    return `${isTh ? '🔎 พบหัวข้อที่เกี่ยวข้องในแผนการสอน:' : '🔎 Related topics found in the syllabus:'}\n${summary}\n${isTh ? '(พิมพ์ชื่อบท เช่น "บทที่ 3" เพื่อดูรายละเอียดครบถ้วน)' : '(Type e.g. "Chapter 3" for full details)'}`;
  }

  // 12. Strict Out-of-Scope Guardrail
  return t.chatOutOfScope;
}

function appendChatMessage(role, text) {
  const container = document.getElementById('chatMessages');
  if (!container) return;
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  div.textContent = text;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function renderChatQuickChips() {
  const t = CONTENT[state.lang];
  const bar = document.getElementById('chatQuickBar');
  if (!bar) return;
  bar.innerHTML = t.chatQuickQuestions
    .map((q) => `<button type="button" class="chat-chip">${q}</button>`)
    .join('');

  bar.querySelectorAll('.chat-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      handleUserChat(chip.textContent);
    });
  });
}

function handleUserChat(text) {
  const clean = text.trim();
  if (!clean) return;
  appendChatMessage('user', clean);
  const reply = getOfflineBotReply(clean);
  setTimeout(() => {
    appendChatMessage('bot', reply);
  }, 180);
}

/* ==========================================================================
   Event Listeners & Initialization
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Language Switcher (TH / EN)
  document.getElementById('langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'th' ? 'en' : 'th';
    localStorage.setItem('se4613240_lang', state.lang);
    renderAll();
  });

  // Theme Switcher (Light / Dark)
  document.getElementById('themeToggle').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  // Font Size Switcher (A- / A / A+)
  document.getElementById('fontDecrease').addEventListener('click', () => {
    const idx = FONT_SIZES.indexOf(state.fontSize);
    if (idx > 0) applyFontSize(FONT_SIZES[idx - 1]);
  });
  document.getElementById('fontReset').addEventListener('click', () => {
    applyFontSize('md');
  });
  document.getElementById('fontIncrease').addEventListener('click', () => {
    const idx = FONT_SIZES.indexOf(state.fontSize);
    if (idx < FONT_SIZES.length - 1) applyFontSize(FONT_SIZES[idx + 1]);
  });

  // Template Picker Dropdown
  const templateToggle = document.getElementById('templateToggle');
  const templateMenu = document.getElementById('templateMenu');
  templateToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = templateMenu.classList.toggle('open');
    templateToggle.setAttribute('aria-expanded', String(isOpen));
  });
  document.querySelectorAll('.template-option').forEach((opt) => {
    opt.addEventListener('click', () => {
      applyTemplate(opt.getAttribute('data-template-choice'));
      templateMenu.classList.remove('open');
      templateToggle.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('click', (e) => {
    if (!templateMenu.contains(e.target) && e.target !== templateToggle) {
      templateMenu.classList.remove('open');
      templateToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Left Sidebar Drawer Toggle (Mobile / Tablet)
  const menuBtn = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');
  const closeSidebar = () => {
    if (sidebar) sidebar.classList.remove('open');
    if (sidebarBackdrop) sidebarBackdrop.classList.remove('open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  };
  if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('open');
      if (sidebarBackdrop) sidebarBackdrop.classList.toggle('open', isOpen);
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }
  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener('click', closeSidebar);
  }
  if (sidebar) {
    sidebar.querySelectorAll('a, .js-open-qr').forEach((el) => {
      el.addEventListener('click', closeSidebar);
    });
  }

  // Syllabus Search
  document.getElementById('syllabusSearch').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderSyllabus();
  });

  // Syllabus Filter Buttons
  document.querySelectorAll('.filter-btn[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.syllabusFilter = btn.getAttribute('data-filter');
      document.querySelectorAll('.filter-btn[data-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      renderSyllabus();
    });
  });

  // Expand / Collapse All Weeks (if button exists)
  const expandBtnEl = document.getElementById('expandAllBtn');
  if (expandBtnEl) {
    expandBtnEl.addEventListener('click', () => {
      const t = CONTENT[state.lang];
      state.allExpanded = !state.allExpanded;
      if (state.allExpanded) {
        t.syllabus.forEach((item) => state.openWeeks.add(item.id));
      } else {
        state.openWeeks.clear();
      }
      expandBtnEl.textContent = state.allExpanded ? t.collapseAll : t.expandAll;
      renderSyllabus();
    });
  }

  // Reset Grade Calculator
  document.getElementById('resetCalcBtn').addEventListener('click', () => {
    CONTENT[state.lang].weights.forEach((w) => {
      state.scores[w.id] = w.defaultVal;
    });
    renderAssessment();
  });

  // Interactive Lab Tab Switcher
  document.querySelectorAll('#labTabs .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeLabTab = btn.getAttribute('data-lab-tab');
      renderInteractiveLab();
    });
  });

  // Offline Chatbot Controls
  const chatFab = document.getElementById('chatFab');
  const chatWindow = document.getElementById('chatWindow');
  const chatClose = document.getElementById('chatClose');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  let chatInitialized = false;

  const toggleChat = (forceState) => {
    const isOpen = typeof forceState === 'boolean' ? forceState : !chatWindow.classList.contains('open');
    chatWindow.classList.toggle('open', isOpen);
    chatWindow.setAttribute('aria-hidden', String(!isOpen));
    chatFab.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      if (!chatInitialized) {
        appendChatMessage('bot', CONTENT[state.lang].chatWelcome);
        chatInitialized = true;
      }
      setTimeout(() => chatInput.focus(), 100);
    }
  };

  chatFab.addEventListener('click', () => toggleChat());
  chatClose.addEventListener('click', () => toggleChat(false));
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput.value;
    chatInput.value = '';
    handleUserChat(val);
  });

  // Classroom Projector QR Modal
  const qrModal = document.getElementById('qrModal');
  const qrModalClose = document.getElementById('qrModalClose');
  const toggleQrModal = (open) => {
    qrModal.classList.toggle('open', open);
    qrModal.setAttribute('aria-hidden', String(!open));
  };
  document.querySelectorAll('.js-open-qr').forEach((el) => {
    el.addEventListener('click', () => toggleQrModal(true));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleQrModal(true);
      }
    });
  });
  qrModalClose.addEventListener('click', () => toggleQrModal(false));
  qrModal.addEventListener('click', (e) => {
    if (e.target === qrModal) toggleQrModal(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && qrModal.classList.contains('open')) toggleQrModal(false);
  });

  // Student Registration & Login Modal Logic
  const stuModal = document.getElementById('studentAuthModal');
  const stuBtn = document.getElementById('studentAuthBtn');
  const stuClose = document.getElementById('studentAuthClose');
  const regForm = document.getElementById('studentRegisterForm');
  const loginForm = document.getElementById('studentLoginForm');
  const loggedView = document.getElementById('studentLoggedInView');
  const stuTabs = document.getElementById('studentAuthTabs');
  const stuMsg = document.getElementById('studentAuthMsg');
  let stuActiveTab = 'register';

  const showStuMsg = (text, isOk) => {
    stuMsg.textContent = text;
    stuMsg.style.display = 'block';
    stuMsg.style.background = isOk ? 'var(--success-soft)' : 'rgba(239, 68, 68, 0.12)';
    stuMsg.style.color = isOk ? 'var(--success)' : '#dc2626';
  };

  const renderStuModalView = () => {
    stuMsg.style.display = 'none';
    if (state.currentStudent) {
      stuTabs.style.display = 'none';
      regForm.style.display = 'none';
      loginForm.style.display = 'none';
      loggedView.style.display = 'block';
      document.getElementById('stuLoggedName').textContent = state.currentStudent.fullName;
      document.getElementById('stuLoggedMeta').textContent = `${state.currentStudent.studentCode} • ${state.lang === 'th' ? 'หมู่เรียน' : 'Section'} ${state.currentStudent.section} • ${state.currentStudent.email}`;
    } else {
      stuTabs.style.display = 'flex';
      loggedView.style.display = 'none';
      regForm.style.display = stuActiveTab === 'register' ? 'block' : 'none';
      loginForm.style.display = stuActiveTab === 'login' ? 'block' : 'none';
      stuTabs.querySelectorAll('.tab-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-stutab') === stuActiveTab);
      });
    }
  };

  const toggleStuModal = (open) => {
    stuModal.classList.toggle('open', open);
    stuModal.setAttribute('aria-hidden', String(!open));
    if (open) renderStuModalView();
  };

  if (stuBtn) stuBtn.addEventListener('click', () => toggleStuModal(true));
  if (stuClose) stuClose.addEventListener('click', () => toggleStuModal(false));
  if (stuModal) {
    stuModal.addEventListener('click', (e) => {
      if (e.target === stuModal) toggleStuModal(false);
    });
  }

  stuTabs.querySelectorAll('.tab-btn').forEach((b) => {
    b.addEventListener('click', () => {
      stuActiveTab = b.getAttribute('data-stutab');
      renderStuModalView();
    });
  });

  regForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const studentCode = document.getElementById('regCode').value.trim();
    const fullName = document.getElementById('regName').value.trim();
    const section = document.getElementById('regSection').value.trim() || '01';
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const pass = document.getElementById('regPass').value;

    const list = getRegisteredStudents();
    if (list.some((s) => s.studentCode === studentCode || s.email === email)) {
      showStuMsg(state.lang === 'th' ? 'รหัสนักศึกษาหรืออีเมลนี้ลงทะเบียนแล้ว กรุณาเข้าสู่ระบบ' : 'Student ID or email already registered. Please log in.', false);
      return;
    }

    const passwordHash = await hashStudentPass(pass);
    const newStudent = {
      studentCode,
      fullName,
      section,
      email,
      passwordHash,
      xp: 0,
      completedCount: state.gamify.completedChapters.length,
      quizBest: state.gamify.quizBest,
      registeredAt: new Date().toISOString()
    };
    list.unshift(newStudent);
    saveRegisteredStudents(list);
    state.currentStudent = { studentCode, fullName, section, email };
    localStorage.setItem('se4613240_current_student', JSON.stringify(state.currentStudent));
    syncStudentProgressToDirectory();
    updateStudentAuthUI();
    renderAttendanceSection();
    logActivity('auth', 'student_register', `ลงทะเบียนนักศึกษาใหม่: ${studentCode} ${fullName} (หมู่ ${section})`);
    regForm.reset();
    showStuMsg(state.lang === 'th' ? '✅ ลงทะเบียนสำเร็จ! ยินดีต้อนรับเข้าสู่ห้องเรียน' : '✅ Registration successful! Welcome to SE Classroom.', true);
    setTimeout(() => renderStuModalView(), 900);
  });

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idOrEmail = document.getElementById('loginId').value.trim().toLowerCase();
    const pass = document.getElementById('loginPass').value;
    const passHash = await hashStudentPass(pass);
    const list = getRegisteredStudents();
    const found = list.find(
      (s) => (s.studentCode.toLowerCase() === idOrEmail || s.email.toLowerCase() === idOrEmail) && s.passwordHash === passHash
    );
    if (!found) {
      showStuMsg(state.lang === 'th' ? 'รหัสนักศึกษา/อีเมล หรือรหัสผ่านไม่ถูกต้อง' : 'Invalid Student ID/email or password.', false);
      return;
    }
    state.currentStudent = { studentCode: found.studentCode, fullName: found.fullName, section: found.section, email: found.email };
    localStorage.setItem('se4613240_current_student', JSON.stringify(state.currentStudent));
    updateStudentAuthUI();
    renderAttendanceSection();
    logActivity('auth', 'student_login', `เข้าสู่ระบบนักศึกษา: ${found.studentCode} ${found.fullName}`);
    loginForm.reset();
    renderStuModalView();
  });

  document.getElementById('studentLogoutBtn').addEventListener('click', () => {
    const prev = state.currentStudent;
    logActivity('auth', 'student_logout', prev ? `ออกจากระบบนักศึกษา: ${prev.studentCode} ${prev.fullName}` : 'ออกจากระบบนักศึกษา');
    state.currentStudent = null;
    localStorage.removeItem('se4613240_current_student');
    updateStudentAuthUI();
    renderAttendanceSection();
    renderStuModalView();
  });

  // Show/Hide Password Eye Toggles (Student Register & Login)
  document.querySelectorAll('.js-pw-eye').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.getAttribute('data-target'));
      if (!target) return;
      const isHidden = target.type === 'password';
      target.type = isHidden ? 'text' : 'password';
      btn.textContent = isHidden ? '🙈' : '👁️';
    });
  });

  // Back to Top Button & Active Nav Highlight
  const backToTop = document.getElementById('backToTop');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.sidebar-nav a'));

  window.addEventListener(
    'scroll',
    () => {
      backToTop.classList.toggle('visible', window.scrollY > 400);

      let currentId = '';
      for (const sec of sections) {
        if (window.scrollY >= sec.offsetTop - 130) {
          currentId = sec.id;
        }
      }
      navLinks.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
      });
    },
    { passive: true }
  );

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Initial Render & Start Activity Logfile Tracker
  renderAll();
  initActivityTracker();
});
