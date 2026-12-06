/* Standalone training modules. Each of the 19 tracks from the proposal PDF is self-contained:
   it carries its own outline, fit and request flow, so it can be dropped into any agreement on its own.
   Outline items are the planning areas named in the PDF; final syllabi are issued per agreement. */
import { P, T } from "./content.js";

const slugOf = (p) => p.en[0].toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* areas: [[en...],[ar...]]  (embedded has four full modules: [title, text]) */
const A = {
  1: [[["Microcontroller fundamentals", "Architecture, digital I/O and the development toolchain."], ["Embedded programming", "Programming concepts for resource-limited hardware."], ["Interfacing", "Connecting sensors, actuators and displays."], ["Guided prototype", "A hands-on project that brings the parts together."]],
      [["أساسيات المتحكمات الدقيقة", "المعمارية والمداخل والمخارج الرقمية وبيئة التطوير."], ["البرمجة المدمجة", "مفاهيم البرمجة للعتاد محدود الموارد."], ["التوصيل", "ربط الحساسات والمحركات والشاشات."], ["مشروع تجريبي موجّه", "مشروع عملي يجمع الأجزاء مع بعض."]]],
  2: [["Python", "Data preparation", "Exploratory analysis", "Machine-learning fundamentals", "Mini-project"], ["بايثون", "تجهيز البيانات", "التحليل الاستكشافي", "أساسيات تعلم الآلة", "مشروع صغير"]],
  3: [["Networking foundations", "Configuration practice", "Troubleshooting"], ["أساسيات الشبكات", "ممارسة الإعداد", "حل المشكلات"]],
  4: [["Security monitoring", "Alert analysis", "Introductory incident-response scenarios"], ["مراقبة الأمن", "تحليل التنبيهات", "سيناريوهات مقدمة للاستجابة للحوادث"]],
  5: [["Front-end", "Back-end", "Database integration", "A guided web application"], ["الواجهات", "الخلفية", "ربط قواعد البيانات", "تطبيق ويب موجّه"]],
  6: [["Data cleaning", "Analysis", "Visualization", "Communicating insights", "Case study"], ["تنظيف البيانات", "التحليل", "التصوير", "عرض الرؤى", "دراسة حالة"]],
  7: [["Advanced AI concepts", "Applied problem-solving, matched to student level"], ["مفاهيم الذكاء الاصطناعي المتقدمة", "حل مشكلات تطبيقي حسب مستوى الطلاب"]],
  8: [["Ethical testing", "Vulnerability-assessment methodology", "Controlled labs"], ["الاختبار الأخلاقي", "منهجية تقييم الثغرات", "معامل مضبوطة"]],
  9: [["Data workflows", "Database concepts", "A practical data-pipeline exercise"], ["مسارات البيانات", "مفاهيم قواعد البيانات", "تمرين عملي على Data Pipeline"]],
  10: [["Development and operations", "Version-control workflows", "Deployment basics"], ["التطوير والعمليات", "إدارة الإصدارات", "أساسيات النشر"]],
  11: [["Server-side development pathway using .NET"], ["مسار تطوير الخلفية باستخدام .NET"]],
  12: [["Server-side development pathway using Node.js"], ["مسار تطوير الخلفية باستخدام Node.js"]],
  13: [["Server-side development pathway using PHP and Laravel"], ["مسار تطوير الخلفية باستخدام PHP وLaravel"]],
  14: [["AI-enabled tools", "Automation applied to practical workflows"], ["أدوات ذكاء اصطناعي", "أتمتة مطبقة على سير عمل عملي"]],
  15: [["Web interfaces", "Responsive layouts", "A practical website project"], ["واجهات الويب", "التصميم المتجاوب", "مشروع موقع عملي"]],
  16: [["Cross-platform mobile concepts", "A guided app project"], ["مفاهيم تطبيقات الموبايل متعددة المنصات", "مشروع تطبيق موجّه"]],
  17: [["Quality concepts", "Test-case design", "Manual testing", "Defect reporting"], ["مفاهيم الجودة", "تصميم حالات الاختبار", "الاختبار اليدوي", "تقارير العيوب"]],
  18: [["User flows", "Wireframing", "Interface design", "Prototyping"], ["مسارات المستخدم", "الـ Wireframes", "تصميم الواجهات", "النماذج الأولية"]],
  19: [["Foundational pathway", "Scope and target student level agreed per engagement"], ["مسار تأسيسي", "يُتفق على النطاق ومستوى الطلاب لكل تعاقد"]],
};

export const MODS = P.map((p) => {
  const a = A[p.n], full = p.n === 1;
  return { ...p, slug: slugOf(p), adv: p.pri === 2, full, areas: { en: a[0], ar: a[1] } };
});
export const bySlug = (s) => MODS.find((m) => m.slug === s);

Object.assign(T.en, {
  n_tracks: "Programs", title_tracks: "Programs — INSTANT",
  tk_eyebrow: "PROGRAMS", tk_title: "19 standalone modules. <em>Use any one, in any deal.</em>",
  tk_lead: "Every module stands on its own: its own outline, its own fit, its own request. Pick one, or combine a few into a package. Nothing depends on anything else.",
  tk_search: "Search programs", tk_all: "All", tk_lvl_std: "Level matched to the group", tk_lvl_adv: "Needs prior foundations", tk_level: "Level",
  tk_open: "Open module", tk_add: "Add to package", tk_added: "Added ✓",
  tk_pack: "Your package", tk_count: "selected", tk_copy_sum: "Copy summary", tk_copy_link: "Copy link", tk_request: "Request these", tk_clear: "Clear", tk_copied: "Copied ✓",
  tk_back: "← All programs", tk_areas: "What it covers", tk_modules: "Modules", tk_fits: "Fits", tk_how_title: "How it is delivered",
  tk_how: ["On-site or live online, as agreed", "Hours, group size and schedule are set per agreement", "A qualified trainer is confirmed and a detailed syllabus approved before delivery", "Attendance and progress tracking, with a completion summary"],
  tk_standalone: "This module is self-contained. It doesn't depend on any other program and can be used in any agreement.",
  tk_note: "Topics above are planning areas, not a final syllabus. The detailed outline is issued for each agreement.",
  tk_print: "Print / save as PDF", tk_share: "Share link", tk_copy_one: "Copy one-pager", tk_notfound: "We couldn't find that module.",
  tk_form_title: "Request a module or a package", tk_form_sub: "Tell us who you are and what you need. We reply with a proposed plan.",
  tk_who: "I'm contacting as", tk_whos: ["University or academy", "Company", "Student activity or event", "Other"],
  tk_org: "Organization", tk_selected: "Selected modules", tk_none: "No module selected yet. Open one and add it, or just describe what you need below.", tk_notes: "Anything we should know?",
});
Object.assign(T.ar, {
  n_tracks: "البرامج", title_tracks: "البرامج — INSTANT",
  tk_eyebrow: "البرامج", tk_title: "19 موديول مستقل. <em>استخدم أي واحد في أي صفقة.</em>",
  tk_lead: "كل موديول قائم بذاته: محتواه ومناسبته وطلبه. اختار واحد، أو جمّع كذا موديول في باقة. مفيش حاجة معتمدة على حاجة تانية.",
  tk_search: "ابحث في البرامج", tk_all: "الكل", tk_lvl_std: "المستوى حسب المجموعة", tk_lvl_adv: "يحتاج أساس سابق", tk_level: "المستوى",
  tk_open: "افتح الموديول", tk_add: "أضف للباقة", tk_added: "تمت الإضافة ✓",
  tk_pack: "باقتك", tk_count: "مختار", tk_copy_sum: "انسخ الملخص", tk_copy_link: "انسخ الرابط", tk_request: "اطلب دول", tk_clear: "مسح", tk_copied: "تم النسخ ✓",
  tk_back: "← كل البرامج", tk_areas: "بيغطي إيه", tk_modules: "الموديولات", tk_fits: "مناسب لـ", tk_how_title: "طريقة التنفيذ",
  tk_how: ["في المقر أو أونلاين مباشر حسب الاتفاق", "الساعات وحجم المجموعة والجدول بيتحددوا لكل تعاقد", "بنأكد مدرب مؤهل ونعتمد منهج تفصيلي قبل التنفيذ", "متابعة حضور وتقدم، مع ملخص إنجاز"],
  tk_standalone: "الموديول ده مستقل بذاته. مش معتمد على أي برنامج تاني وممكن يتستخدم في أي تعاقد.",
  tk_note: "المحاور فوق هي مجالات تخطيط مش منهج نهائي. المنهج التفصيلي بيتسلّم لكل تعاقد.",
  tk_print: "اطبع / احفظ PDF", tk_share: "شارك الرابط", tk_copy_one: "انسخ ملخص صفحة", tk_notfound: "ملقيناش الموديول ده.",
  tk_form_title: "اطلب موديول أو باقة", tk_form_sub: "قولنا إنت مين وعاوز إيه، وهنرد بخطة مقترحة.",
  tk_who: "بتواصل بصفتي", tk_whos: ["جامعة أو أكاديمية", "شركة", "نشاط طلابي أو إيفنت", "أخرى"],
  tk_org: "الجهة", tk_selected: "الموديولات المختارة", tk_none: "لسه مختارتش موديول. افتح واحد وضيفه، أو اكتب احتياجك تحت.", tk_notes: "في حاجة تانية نعرفها؟",
});
