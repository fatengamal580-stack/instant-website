/* ============ CONFIG ============ */
const CONFIG = { email: "info@instanteg.com" };  // booking requests open a mail draft to this address

/* ============ PROGRAMS (from the INSTANT proposal) ============ */
// pri = priority tier; d = departments: cs, ece, arch, sci, all
const P = [
  {n:1, pri:1, d:["ece","cs"], custom:true, en:["Embedded Systems","Microcontroller fundamentals, embedded programming, interfacing and a guided prototype."], ar:["النظم المدمجة","أساسيات المتحكمات الدقيقة، البرمجة المدمجة، التوصيل، ومشروع تجريبي موجّه."]},
  {n:2, pri:1, d:["cs","ece"], en:["AI & Data Science","Python, data preparation, exploratory analysis, ML fundamentals and a mini-project."], ar:["الذكاء الاصطناعي وعلوم البيانات","بايثون، تجهيز البيانات، التحليل الاستكشافي، أساسيات تعلم الآلة ومشروع صغير."]},
  {n:3, pri:1, d:["ece","cs"], en:["Network Engineering","Networking foundations, configuration practice and troubleshooting."], ar:["هندسة الشبكات","أساسيات الشبكات، ممارسة الإعداد وحل المشكلات."]},
  {n:4, pri:1, d:["cs","ece"], en:["Cyber Security (SOC)","Security monitoring, alert analysis and introductory incident-response scenarios."], ar:["الأمن السيبراني (SOC)","مراقبة الأمن، تحليل التنبيهات وسيناريوهات مقدمة للاستجابة للحوادث."]},
  {n:5, pri:1, d:["cs"], en:["Full-Stack Development","Front-end, back-end and database integration through a guided web application."], ar:["تطوير الويب Full-Stack","الواجهات والخلفية وقواعد البيانات من خلال تطبيق ويب موجّه."]},
  {n:6, pri:1, d:["all"], en:["Data Analysis","Data cleaning, analysis, visualization and insight communication through a case study."], ar:["تحليل البيانات","تنظيف البيانات وتحليلها وتصويرها وعرض الرؤى عبر دراسة حالة."]},
  {n:7, pri:2, d:["cs"], en:["Advanced AI","Advanced AI concepts and applied problem-solving, matched to student level."], ar:["الذكاء الاصطناعي المتقدم","مفاهيم متقدمة وحل مشكلات تطبيقي حسب مستوى الطلاب."]},
  {n:8, pri:2, d:["cs","ece"], en:["Cyber Security (Pen Testing)","Ethical testing, vulnerability assessment methodology and controlled labs."], ar:["الأمن السيبراني (اختبار الاختراق)","اختبار أخلاقي ومنهجية تقييم الثغرات ومعامل مضبوطة."]},
  {n:9, pri:2, d:["cs"], en:["Data Engineering","Data workflows, database concepts and a practical data-pipeline exercise."], ar:["هندسة البيانات","مسارات البيانات ومفاهيم قواعد البيانات وتمرين عملي على Data Pipeline."]},
  {n:10, pri:2, d:["cs"], en:["DevOps","Development and operations, version-control workflows and deployment basics."], ar:["DevOps","التطوير والعمليات، إدارة الإصدارات وأساسيات النشر."]},
  {n:11, pri:2, d:["cs"], en:["Back-End .NET","Server-side development pathway using .NET."], ar:["Back-End .NET","مسار تطوير الخلفية باستخدام .NET."]},
  {n:12, pri:2, d:["cs"], en:["Back-End Node.js","Server-side development pathway using Node.js."], ar:["Back-End Node.js","مسار تطوير الخلفية باستخدام Node.js."]},
  {n:13, pri:2, d:["cs"], en:["Back-End PHP Laravel","Server-side development pathway using PHP and Laravel."], ar:["Back-End PHP Laravel","مسار تطوير الخلفية باستخدام PHP وLaravel."]},
  {n:14, pri:3, d:["all"], en:["AI Automation","AI-enabled tools and automation applied to practical workflows."], ar:["أتمتة بالذكاء الاصطناعي","أدوات ذكاء اصطناعي وأتمتة لسير عمل عملي."]},
  {n:15, pri:3, d:["cs"], en:["Front-End Development","Web interfaces, responsive layouts and a practical website project."], ar:["تطوير الواجهات Front-End","واجهات الويب والتصميم المتجاوب ومشروع موقع عملي."]},
  {n:16, pri:3, d:["cs"], en:["Flutter","Cross-platform mobile application concepts and a guided app project."], ar:["Flutter","مفاهيم تطبيقات الموبايل متعددة المنصات ومشروع تطبيق موجّه."]},
  {n:17, pri:3, d:["cs"], en:["Software Testing","Quality concepts, test-case design, manual testing and defect reporting."], ar:["اختبار البرمجيات","مفاهيم الجودة، تصميم حالات الاختبار، الاختبار اليدوي وتقارير العيوب."]},
  {n:18, pri:3, d:["cs","arch"], en:["UI/UX Design","User flows, wireframing, interface design and prototyping."], ar:["تصميم UI/UX","مسارات المستخدم، الـ Wireframes، تصميم الواجهات والنماذج الأولية."]},
  {n:19, pri:3, d:["sci"], en:["INSTANT Start","Foundational pathway; scope and target student level to be agreed."], ar:["INSTANT Start","مسار تأسيسي؛ يُتفق على النطاق ومستوى الطلاب."]}
];
const DEPT_TAG = {cs:["Computer","الحاسبات"], ece:["ECE","الإلكترونيات والاتصالات"], arch:["Architecture","العمارة"], sci:["Basic Science","العلوم الأساسية"], all:["All departments","كل الأقسام"]};

/* ============ TEXT (EN / AR) ============ */
const T = {
  en: {
    nav_about:"About", nav_model:"Delivery model", nav_faq:"FAQ", present:"▶ Present",
    ab_title:"More than a course, a journey",
    ab_lead:"INSTANT is a specialized center for training and education in technology and programming, supporting students since 2018. Delivery can be on-site or through live online sessions, subject to agreement.",
    au_title:"Who we work with",
    au:[["Universities & academies","Practical training that complements academic study: 120 hours across two academic-break cycles, matched to departments and student levels."],["Companies","Corporate training experience, with training and learning relationships including WE and Orange Digital Center."],["Students & professionals","20+ diplomas and tracks with clear roadmaps, mentors and job-market skills."]],
    em_title:"Customized option: Embedded Systems",
    em_sub:"Can be added for Electronics & Communications, Computer and related engineering students.",
    em:[["Microcontroller fundamentals","Architecture, digital I/O and the development toolchain."],["Embedded programming","Programming concepts for resource-limited hardware."],["Interfacing","Connecting sensors, actuators and displays."],["Guided prototype","A hands-on project that brings the parts together."]],
    em_note:"Before delivery: INSTANT confirms a qualified trainer, agrees learning outcomes and lab hardware, and approves a detailed syllabus. The topics above are planning areas, not a final syllabus.",
    md_title:"Delivery model & the 120-hour framework",
    md_sub:"The Academy contracts and pays for the training service; students do not pay INSTANT individually.",
    cy:[["60 h","Mid-year break","Selected programs or workshops by cohort size, level and availability."],["60 h","Summer break","Selected programs, advanced follow-on learning or different student groups."],["120 h","Total","Combined hours across both cycles. Not every student attends all 120 hours."]],
    md_method:"Training methodology", md_deliv:"What you receive", md_instant:"INSTANT responsibilities", md_partner:"Partner responsibilities",
    method:["Instructor-led sessions with practical exercises","Tasks, labs and mini-projects for each subject","Mentor guidance and progress follow-up, as agreed","Knowledge checks or practical assessments","A final applied task or project where appropriate"],
    deliv:["Approved plan: programs, departments, cohorts and hours","Course outline per program: modules, prerequisites, outcomes","Trainer assignment and session timetable","Learning materials and practical activities","Attendance and progress tracking","Completion summary: hours, topics and outcomes"],
    inst:["Propose pathways and provide course outlines","Assign qualified trainers and coordinate delivery","Provide learning activities and project guidance","Coordinate schedule and progress with your contact"],
    part:["Nominate a coordinator, departments and cohorts","Share student levels, numbers and priority topics","Confirm venue, timetable and lab equipment","Approve programs and final course outlines","Arrange institutional payment as agreed"],
    md_note:"Delivery format: on-site or live online, subject to agreement on facilities, equipment, internet access, timetable and trainer availability.",
    fq_title:"Frequently asked questions",
    faq:[["Do students pay individually?","No. The partner institution contracts and pays INSTANT for the training service."],["Is every student trained for 120 hours?","No. 120 hours is the combined allocation across two cycles. Cohorts and hours per program are defined in the implementation plan."],["On-site or online?","Both are possible: on-site at your venue or live online, subject to agreement on facilities, equipment, internet access and timetable."],["Can you tailor programs to our departments?","Yes. Priorities are a starting point we adjust together. Customized options outside published diplomas need technical validation."],["What does it cost?","A financial offer follows once programs, cohorts, participants, delivery format, facilities and hours are confirmed."]],
    nav_programs:"Programs", nav_finder:"Build your plan", nav_process:"How it works", nav_trust:"Credentials", cta_book:"Book a consultation",
    hero_eyebrow:"TECH TRAINING PARTNER · SINCE 2018 · CAIRO",
    hero_title:"Practical tech training, <em>built around your students.</em>",
    hero_lead:"INSTANT partners with universities, academies and companies to deliver hands-on programs in AI, cyber security, software, networks and embedded systems. Tell us your needs and see a tailored plan.",
    hero_cta1:"Build your training plan",
    stat1:"Students trained", stat2:"Expert trainers", stat3:"Diplomas & tracks", stat4:"Branches in Cairo",
    pg_title:"19 programs, organised by priority",
    pg_sub:"A starting point we adjust together with your departments.",
    pg_note:"Tools and module sequences are confirmed in the course outlines. Customized options outside published diplomas need technical validation.",
    tabs:{1:"Priority 1 · Core engineering", 2:"Priority 2 · Advanced", 3:"Priority 3 · Applied & foundation"},
    custom:"Customized option",
    fd_title:"Build your training plan in 10 seconds", fd_sub:"Pick a department and a training cycle. We'll show the matching programs.",
    fd_q1:"Which department or group?", fd_q2:"Which training cycle?",
    goals:{ cs:"Computer Eng. & IT", ece:"Electronics & Comms", arch:"Architecture", mfg:"Manufacturing", civ:"Civil", sci:"Basic Science" },
    paces:{ mid:"Mid-year break · 60 h", sum:"Summer break · 60 h", both:"Both cycles · 120 h" },
    r_title:"Suggested pathways", r_hours:"Training hours", r_deliv:"Delivery", r_deliv_v:"On-site or live online, as agreed", r_more:"more programs available", r_cta:"Book this plan →",
    r_custom:"Customized training (CAD / engineering software), subject to needs assessment and trainer validation.",
    r_note:"The 120 hours are the combined allocation; cohorts and hours per program are set in the implementation plan.",
    pr_title:"From first call to launch",
    steps:[["Needs confirmation","Departments, student levels, numbers and desired outcomes."],["Program selection","Mid-year and summer programs, plus customized requests."],["Technical approval","Syllabi, prerequisites, trainer profiles and lab needs."],["Commercial proposal","Financial offer, payment terms and delivery conditions."],["Implementation","Approve timetable, register cohorts, launch cycle one."]],
    tr_title:"Why institutions trust INSTANT", tr_sub:"Certified quality, professional syndicate relationships and years of corporate training experience.",
    tr:[["ISO 9001:2015","Quality Management Systems"],["ISO 21001:2018","Educational Organizations Management"],["Egyptian Engineers Syndicate","Training contract in software solutions"],["Syndicate of Applied Professions","Accredits INSTANT certificates"],["IT & Software Workers Syndicate","Professional training partnership"],["WE & Orange Digital Center","Training and learning relationships"]],
    why:[["Clear roadmaps","An organized roadmap for every diploma."],["Dedicated mentors","Progress follow-up, step by step."],["Hands-on practice","Tasks, projects and labs."],["Job-market skills","Skills that employers ask for."]],
    bk_title:"Book a free consultation", bk_sub:"Tell us about your institution. We'll come back with a proposed plan. No pricing is shared before programs, cohorts and format are confirmed.",
    f_name:"Your name", f_company:"Institution / company", f_email:"Work email", f_topic:"What do you want to discuss?", f_time:"Preferred time",
    t_morning:"Morning", t_afternoon:"Afternoon", t_any:"Anytime", f_submit:"Request consultation",
    f_err:"Please fill in all fields with a valid email.", f_ok:"Couldn't send directly. Opening your email app instead…", f_sending:"Sending…", f_done:"Thank you! We received your request and will get back to you soon.",
    foot:"Let's build practical learning pathways."
  },
  ar: {
    nav_about:"من نحن", nav_model:"نموذج التنفيذ", nav_faq:"الأسئلة الشائعة", present:"▶ عرض تقديمي",
    ab_title:"أكتر من كورس، رحلة كاملة",
    ab_lead:"INSTANT مركز متخصص في التدريب والتعليم في التكنولوجيا والبرمجة، بيدعم الطلاب من 2018. التنفيذ ممكن يكون في مقر الشريك أو أونلاين مباشر، حسب الاتفاق.",
    au_title:"مين بنشتغل معاهم",
    au:[["الجامعات والأكاديميات","تدريب عملي يكمّل الدراسة الأكاديمية: 120 ساعة على دورتين في الإجازات، متوافقة مع الأقسام ومستويات الطلاب."],["الشركات","خبرة في التدريب المؤسسي، وعلاقات تدريب وتعلم تشمل WE وOrange Digital Center."],["الطلاب والمحترفون","أكتر من 20 دبلومة ومسار بخرائط طريق واضحة ومرشدين ومهارات سوق العمل."]],
    em_title:"خيار مخصص: النظم المدمجة",
    em_sub:"ممكن إضافته لطلاب الإلكترونيات والاتصالات والحاسبات والتخصصات الهندسية المرتبطة.",
    em:[["أساسيات المتحكمات الدقيقة","المعمارية، المدخلات والمخرجات الرقمية وبيئة التطوير."],["البرمجة المدمجة","مفاهيم البرمجة للأجهزة محدودة الموارد."],["التوصيل والربط","توصيل الحساسات والمشغلات والشاشات."],["نموذج تجريبي موجّه","مشروع عملي بيجمع كل الأجزاء."]],
    em_note:"قبل التنفيذ: INSTANT تؤكد مدرباً مؤهلاً، وتتفق على مخرجات التعلم ومعدات المعمل، وتعتمد منهجاً تفصيلياً. المحاور أعلاه مجالات تخطيط وليست منهجاً نهائياً.",
    md_title:"نموذج التنفيذ وإطار الـ 120 ساعة",
    md_sub:"الأكاديمية هي اللي بتتعاقد وتدفع مقابل خدمة التدريب؛ الطلاب لا يدفعون لـ INSTANT بشكل فردي.",
    cy:[["60 س","إجازة نصف العام","برامج أو ورش مختارة حسب حجم الدفعة والمستوى والتوافر."],["60 س","الإجازة الصيفية","برامج مختارة أو تعلم متقدم لاحق أو مجموعات طلاب مختلفة."],["120 س","الإجمالي","ساعات مجمّعة على الدورتين. مش كل طالب بيحضر الـ 120 ساعة."]],
    md_method:"منهجية التدريب", md_deliv:"اللي هتستلمه", md_instant:"مسؤوليات INSTANT", md_partner:"مسؤوليات الشريك",
    method:["جلسات بقيادة مدرب مع تمارين عملية","مهام ومعامل ومشاريع صغيرة لكل مادة","إرشاد ومتابعة تقدم حسب الاتفاق","اختبارات معرفة أو تقييمات عملية","مهمة أو مشروع تطبيقي نهائي عند اللزوم"],
    deliv:["خطة معتمدة: البرامج والأقسام والدفعات والساعات","مخطط لكل برنامج: الوحدات والمتطلبات والمخرجات","تعيين المدربين وجدول الجلسات","مواد تعلم وأنشطة عملية","متابعة الحضور والتقدم","ملخص إتمام: الساعات والموضوعات والمخرجات"],
    inst:["اقتراح المسارات وتقديم مخططات الدورات","تعيين مدربين مؤهلين وتنسيق التنفيذ","توفير أنشطة التعلم وإرشاد المشاريع","تنسيق الجدول والتقدم مع جهة الاتصال"],
    part:["ترشيح منسق وأقسام ودفعات","مشاركة مستويات الطلاب وأعدادهم والموضوعات ذات الأولوية","تأكيد المكان والجدول ومعدات المعامل","اعتماد البرامج والمخططات النهائية","ترتيب الدفع المؤسسي حسب الاتفاق"],
    md_note:"طريقة التنفيذ: في المقر أو أونلاين مباشر، حسب الاتفاق على المرافق والمعدات والإنترنت والجدول وتوافر المدربين.",
    fq_title:"الأسئلة الشائعة",
    faq:[["هل الطلاب بيدفعوا بشكل فردي؟","لا. المؤسسة الشريكة هي اللي بتتعاقد وتدفع لـ INSTANT مقابل خدمة التدريب."],["هل كل طالب بيتدرب 120 ساعة؟","لا. الـ 120 ساعة هي الإجمالي على دورتين. الدفعات وساعات كل برنامج بتتحدد في خطة التنفيذ."],["في المقر ولا أونلاين؟","الاتنين ممكن: في مقركم أو أونلاين مباشر، حسب الاتفاق على المرافق والمعدات والإنترنت والجدول."],["تقدروا تخصصوا البرامج لأقسامنا؟","أيوه. الأولويات نقطة بداية بنعدلها معاً. الخيارات المخصصة خارج الدبلومات المنشورة تحتاج مراجعة فنية."],["التكلفة كام؟","العرض المالي بييجي بعد تأكيد البرامج والدفعات والمشاركين وطريقة التنفيذ والمرافق والساعات."]],
    nav_programs:"البرامج", nav_finder:"ابنِ خطتك", nav_process:"خطوات العمل", nav_trust:"الاعتمادات", cta_book:"احجز استشارة",
    hero_eyebrow:"شريك التدريب التقني · منذ 2018 · القاهرة",
    hero_title:"تدريب تقني عملي، <em>مبني حول طلابك.</em>",
    hero_lead:"INSTANT بتشارك الجامعات والأكاديميات والشركات في برامج عملية في الذكاء الاصطناعي والأمن السيبراني والبرمجة والشبكات والنظم المدمجة. قولنا احتياجك وشوف الخطة المناسبة.",
    hero_cta1:"ابنِ خطة التدريب",
    stat1:"طالب تم تدريبهم", stat2:"مدرب خبير", stat3:"دبلومة ومسار", stat4:"فروع في القاهرة",
    pg_title:"19 برنامج مرتبة حسب الأولوية",
    pg_sub:"نقطة بداية نعدّلها معاً مع أقسامكم.",
    pg_note:"الأدوات وتسلسل الوحدات يُؤكَّدان في مخطط كل دورة. البرامج المخصصة خارج الدبلومات المنشورة تحتاج لمراجعة فنية.",
    tabs:{1:"أولوية 1 · الهندسة الأساسية", 2:"أولوية 2 · متقدم", 3:"أولوية 3 · تطبيقي وتأسيسي"},
    custom:"خيار مخصص",
    fd_title:"ابنِ خطة التدريب في 10 ثواني", fd_sub:"اختار القسم والدورة وهنعرض لك البرامج المناسبة.",
    fd_q1:"أي قسم أو مجموعة؟", fd_q2:"أي دورة تدريبية؟",
    goals:{ cs:"هندسة الحاسبات وIT", ece:"الإلكترونيات والاتصالات", arch:"العمارة", mfg:"هندسة التصنيع", civ:"المدني", sci:"العلوم الأساسية" },
    paces:{ mid:"إجازة نصف العام · 60 ساعة", sum:"الإجازة الصيفية · 60 ساعة", both:"الدورتين · 120 ساعة" },
    r_title:"المسارات المقترحة", r_hours:"ساعات التدريب", r_deliv:"طريقة التنفيذ", r_deliv_v:"في المقر أو أونلاين مباشر، حسب الاتفاق", r_more:"برامج أخرى متاحة", r_cta:"احجز الخطة دي ←",
    r_custom:"تدريب مخصص (CAD / برمجيات هندسية)، بعد تقييم الاحتياج واعتماد المدرب.",
    r_note:"الـ 120 ساعة هي إجمالي المخصص؛ الدفعات وساعات كل برنامج تُحدَّد في خطة التنفيذ.",
    pr_title:"من أول مكالمة للإطلاق",
    steps:[["تأكيد الاحتياج","الأقسام ومستويات الطلاب وأعدادهم والنتائج المطلوبة."],["اختيار البرامج","برامج نصف العام والصيف، مع الطلبات المخصصة."],["الاعتماد الفني","المناهج والمتطلبات السابقة وملفات المدربين واحتياجات المعامل."],["العرض المالي","العرض المالي وشروط الدفع وظروف التنفيذ."],["التنفيذ","اعتماد الجدول وتسجيل الدفعات وإطلاق الدورة الأولى."]],
    tr_title:"ليه المؤسسات بتثق في INSTANT", tr_sub:"جودة معتمدة، وعلاقات مع النقابات المهنية، وخبرة سنين في التدريب المؤسسي.",
    tr:[["ISO 9001:2015","نظم إدارة الجودة"],["ISO 21001:2018","إدارة المنظمات التعليمية"],["نقابة المهندسين المصرية","عقد تدريب في الحلول البرمجية"],["نقابة المهن التطبيقية","تعتمد شهادات INSTANT"],["نقابة العاملين بتكنولوجيا المعلومات والبرمجيات","شراكة تدريب مهنية"],["WE وOrange Digital Center","علاقات تدريب وتعلم"]],
    why:[["مسارات واضحة","خريطة منظمة لكل دبلومة."],["مرشدون متفرغون","متابعة التقدم خطوة بخطوة."],["ممارسة عملية","مهام ومشاريع ومعامل."],["مهارات سوق العمل","المهارات اللي أصحاب العمل بيطلبوها."]],
    bk_title:"احجز استشارة مجانية", bk_sub:"احكي لنا عن مؤسستك وهنرجع لك بخطة مقترحة. الأسعار لا تُعرض قبل تأكيد البرامج والدفعات وطريقة التنفيذ.",
    f_name:"اسمك", f_company:"المؤسسة / الشركة", f_email:"إيميل العمل", f_topic:"عايز تناقش إيه؟", f_time:"الوقت المفضل",
    t_morning:"صباحاً", t_afternoon:"بعد الظهر", t_any:"أي وقت", f_submit:"اطلب الاستشارة",
    f_err:"من فضلك املأ كل الخانات بإيميل صحيح.", f_ok:"ماقدرناش نرسل مباشرة. بنفتح تطبيق الإيميل بدل كده…", f_sending:"جاري الإرسال…", f_done:"شكراً! وصلنا طلبك وهنرد عليك قريباً.",
    foot:"خلّينا نبني مسارات تعلم عملية."
  }
};

const $ = (s, r=document) => r.querySelector(s);
let lang = "en", goal = null, pace = null, tab = 1;
const HOURS = {mid:60, sum:60, both:120};

/* ---------- render ---------- */
function progCard(p){
  const t = T[lang], i = lang === "ar" ? 1 : 0;
  const tags = p.d.map(k => `<span class="tag">${DEPT_TAG[k][i]}</span>`).join("");
  return `<div class="card tilt"><div class="no">${String(p.n).padStart(2,"0")}</div><h3>${p[lang][0]}</h3><p>${p[lang][1]}</p>${tags}${p.custom ? `<span class="tag">${t.custom}</span>` : ""}</div>`;
}
function render(){
  const t = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("#lang").textContent = lang === "ar" ? "English" : "العربية";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t[el.dataset.i18n]; });
  $("#tabs").innerHTML = [1,2,3].map(k => `<button class="chip ${k===tab?'on':''}" data-tab="${k}">${t.tabs[k]}</button>`).join("");
  $("#programCards").innerHTML = P.filter(p => p.pri === tab).map(progCard).join("");
  $("#timeline").innerHTML = t.steps.map((s,i) => `<li class="${i===0?'open':''}"><h3>0${i+1} · ${s[0]}</h3><p>${s[1]}</p></li>`).join("");
  $("#trustCards").innerHTML = t.tr.map(s => `<div class="card tilt"><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("");
  $("#whyCards").innerHTML = t.why.map((s,i) => `<div class="card tilt"><div class="no">0${i+1}</div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("");
  $("#audCards").innerHTML = t.au.map(s => `<div class="card tilt"><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("");
  $("#embCards").innerHTML = t.em.map((s,i) => `<div class="card tilt"><div class="no">0${i+1}</div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("");
  $("#cycleCards").innerHTML = t.cy.map(s => `<div class="card tilt"><div class="big">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join("");
  [["methodList","method"],["delivList","deliv"],["instList","inst"],["partList","part"]].forEach(([id,k]) => { $("#"+id).innerHTML = t[k].map(x => `<li>${x}</li>`).join(""); });
  $("#faqList").innerHTML = t.faq.map(s => `<details><summary>${s[0]}</summary><p>${s[1]}</p></details>`).join("");
  $("#goalChips").innerHTML = Object.entries(t.goals).map(([k,v]) => `<button class="chip ${k===goal?'on':''}" data-goal="${k}">${v}</button>`).join("");
  $("#paceChips").innerHTML = Object.entries(t.paces).map(([k,v]) => `<button class="chip ${k===pace?'on':''}" data-pace="${k}">${v}</button>`).join("");
  showResult(false);
  bindTilt();
}

/* ---------- plan builder ---------- */
function recommend(dept){
  if(dept === "mfg" || dept === "civ") return {list: P.filter(p => p.d.includes("all")), custom:true};
  const list = P.filter(p => p.d.includes(dept) || p.d.includes("all")).sort((a,b) => a.pri - b.pri || a.n - b.n);
  return {list, custom: dept === "arch"};
}
function showResult(animate=true){
  const box = $("#result");
  if(!goal || !pace){ box.hidden = true; return; }
  const t = T[lang], rec = recommend(goal), top = rec.list.slice(0,5), more = rec.list.length - top.length;
  const hrs = HOURS[pace];
  box.hidden = false;
  box.innerHTML = `<h3>${t.r_title} · ${t.goals[goal]}</h3>
    <div class="meta"><div><span>${t.r_hours}</span><b>${hrs} h</b></div><div><span>${t.r_deliv}</span><b>${t.r_deliv_v}</b></div></div>
    <div class="bar"><i></i></div>
    <ul class="plist">${top.map(p => `<li><span>${p[lang][0]}</span><em>P${p.pri}</em></li>`).join("")}</ul>
    ${more > 0 ? `<p class="fine">+ ${more} ${t.r_more}</p>` : ""}
    ${rec.custom ? `<p class="fine">${t.r_custom}</p>` : ""}
    <p class="fine">${t.r_note}</p>
    <a class="btn" href="#book" id="useplan">${t.r_cta}</a>`;
  requestAnimationFrame(() => requestAnimationFrame(() => { $(".bar i", box).style.width = (hrs/120*100) + "%"; }));
  $("#useplan").onclick = () => { $("#topic").value = `${t.goals[goal]} — ${t.paces[pace]}: ${top.map(p => p[lang][0]).join(", ")}`; };
  if(animate) box.scrollIntoView({behavior:"smooth", block:"nearest"});
}
document.addEventListener("click", e => {
  const c = e.target.closest(".chip"); if(c){
    if(c.dataset.tab){ tab = +c.dataset.tab; render(); return; }
    if(c.dataset.goal) goal = c.dataset.goal;
    if(c.dataset.pace) pace = c.dataset.pace;
    document.querySelectorAll("[data-goal],[data-pace]").forEach(x => x.classList.toggle("on", x.dataset.goal === goal || x.dataset.pace === pace));
    showResult();
  }
  const li = e.target.closest(".timeline li"); if(li){
    document.querySelectorAll(".timeline li").forEach(x => x.classList.toggle("open", x === li));
  }
});
$("#lang").onclick = () => { lang = lang === "en" ? "ar" : "en"; render(); observeReveal(); };

/* ---------- booking form ---------- */
$("#bookForm").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f));
  let ok = true;
  ["name","company","email"].forEach(k => {
    const bad = !d[k].trim() || (k === "email" && !/^\S+@\S+\.\S+$/.test(d[k]));
    f[k].classList.toggle("bad", bad); if(bad) ok = false;
  });
  const note = $("#formNote");
  if(!ok){ note.textContent = T[lang].f_err; return; }
  if(d._honey) return;
  const btn = f.querySelector("button[type=submit]"); btn.disabled = true; note.textContent = T[lang].f_sending;
  try{
    const r = await fetch(`https://formsubmit.co/ajax/${CONFIG.email}`, {method:"POST", headers:{"Content-Type":"application/json", Accept:"application/json"},
      body: JSON.stringify({name:d.name, company:d.company, email:d.email, topic:d.topic, preferred_time:d.time, _subject:"Consultation request — " + d.company, _template:"table", _captcha:"false"})});
    const j = await r.json();
    if(!r.ok || String(j.success) !== "true") throw new Error(j.message || r.status);
    note.textContent = T[lang].f_done; f.reset();
  }catch(err){
    // fallback: open a mail draft so the request is never lost
    note.textContent = T[lang].f_ok;
    const body = `Name: ${d.name}\nInstitution: ${d.company}\nEmail: ${d.email}\nTopic: ${d.topic}\nPreferred time: ${d.time}`;
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Consultation request — " + d.company)}&body=${encodeURIComponent(body)}`;
  }finally{ btn.disabled = false; }
});

/* ---------- motion ---------- */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let io;
function observeReveal(){
  io && io.disconnect();
  io = new IntersectionObserver(es => es.forEach(en => {
    if(!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll("[data-count]").forEach(countUp);
    io.unobserve(en.target);
  }), {threshold:.15});
  document.querySelectorAll(".reveal").forEach(el => { el.classList.remove("in"); io.observe(el); });
}
function countUp(el){
  const to = +el.dataset.count, suf = el.dataset.suffix || "";
  if(reduce){ el.textContent = to + suf; return; }
  const t0 = performance.now();
  (function tick(n){ const k = Math.min((n - t0)/1400, 1); el.textContent = Math.round(to * (1 - Math.pow(1-k,3))) + suf; if(k<1) requestAnimationFrame(tick); })(t0);
}
function bindTilt(){
  if(reduce) return;
  document.querySelectorAll(".tilt").forEach(c => {
    c.onmousemove = e => { const r = c.getBoundingClientRect(), x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5; c.style.transform = `perspective(700px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`; };
    c.onmouseleave = () => { c.style.transform = ""; };
  });
}

/* ---------- background particles ---------- */
(function bg(){
  const cv = $("#bg"), cx = cv.getContext("2d"); if(reduce) return;
  let w, h, pts = [], m = {x:-999, y:-999};
  const size = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; pts = Array.from({length: Math.min(70, Math.floor(w/22))}, () => ({x:Math.random()*w, y:Math.random()*h, vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3})); };
  addEventListener("resize", size); addEventListener("mousemove", e => { m.x = e.clientX; m.y = e.clientY; }); size();
  (function loop(){
    cx.clearRect(0,0,w,h);
    pts.forEach((p,i) => {
      p.x += p.vx; p.y += p.vy; if(p.x<0||p.x>w) p.vx*=-1; if(p.y<0||p.y>h) p.vy*=-1;
      const dm = Math.hypot(p.x-m.x, p.y-m.y);
      if(dm < 140){ p.x += (p.x-m.x)/dm*1.2; p.y += (p.y-m.y)/dm*1.2; }
      cx.fillStyle = dm<140 ? "#6ea2ff" : "#3a508f"; cx.beginPath(); cx.arc(p.x,p.y,1.8,0,7); cx.fill();
      for(let j=i+1;j<pts.length;j++){ const q = pts[j], d = Math.hypot(p.x-q.x,p.y-q.y);
        if(d<110){ cx.strokeStyle = `rgba(110,162,255,${.25*(1-d/110)})`; cx.beginPath(); cx.moveTo(p.x,p.y); cx.lineTo(q.x,q.y); cx.stroke(); } }
    });
    requestAnimationFrame(loop);
  })();
})();

/* ---------- presentation mode: each section becomes a full-screen slide ---------- */
const slides = () => [...document.querySelectorAll("main > section")];
let cur = 0;
function goSlide(i){ const s = slides(); cur = Math.max(0, Math.min(s.length-1, i)); s[cur].scrollIntoView({behavior: reduce ? "auto" : "smooth"}); $("#slideNo").textContent = `${cur+1} / ${s.length}`; }
function setPresent(on){
  document.body.classList.toggle("present", on); $("#presentBar").hidden = !on;
  if(on){ document.documentElement.requestFullscreen?.().catch(()=>{}); goSlide(0); }
  else if(document.fullscreenElement) document.exitFullscreen();
}
$("#presentBtn").onclick = () => setPresent(true);
$("#presentExit").onclick = () => setPresent(false);
document.addEventListener("fullscreenchange", () => { if(!document.fullscreenElement && document.body.classList.contains("present")) setPresent(false); });
addEventListener("keydown", e => {
  if(!document.body.classList.contains("present") || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if(["ArrowDown","ArrowRight","PageDown"," "].includes(e.key)){ e.preventDefault(); goSlide(cur+1); }
  else if(["ArrowUp","ArrowLeft","PageUp"].includes(e.key)){ e.preventDefault(); goSlide(cur-1); }
  else if(e.key === "Escape") setPresent(false);
});

$("#yr").textContent = new Date().getFullYear();
render(); observeReveal();
