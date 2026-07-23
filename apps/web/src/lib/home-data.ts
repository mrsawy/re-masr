export const navLinks = [
  { href: "#how", label: "كيف نعمل" },
  { href: "#collect", label: "ما نجمعه" },
  { href: "#why", label: "لماذا نحن" },
  { href: "#app", label: "التطبيق" },
  { href: "#faq", label: "الأسئلة" },
] as const;

export const trustLogos = [
  "الأهرام للتعبئة",
  "جرين مصر",
  "بلدية القاهرة",
  "إيكو دلتا",
  "نايل ريسايكل",
] as const;

export const steps = [
  {
    n: "١",
    title: "اجمع المواد",
    desc: "افصل موادك القابلة للتدوير في المنزل.",
    tone: "eco" as const,
    icon: "collect",
  },
  {
    n: "٢",
    title: "حدّد موعدًا",
    desc: "اختر التاريخ والوقت المناسبين لك.",
    tone: "eco" as const,
    icon: "schedule",
  },
  {
    n: "٣",
    title: "يصل فريقنا",
    desc: "سائق موثوق يصل إلى بابك في الموعد.",
    tone: "eco" as const,
    icon: "truck",
  },
  {
    n: "٤",
    title: "يتم الوزن",
    desc: "نزن المواد بدقة أمامك بشفافية.",
    tone: "eco" as const,
    icon: "scale",
  },
  {
    n: "٥",
    title: "استلم فورًا",
    desc: "أموالك تصل إلى محفظتك لحظيًا.",
    tone: "gold" as const,
    icon: "pay",
  },
] as const;

export const materials = [
  { name: "زجاجات بلاستيك", price: "‏8 ج.م / كجم", tone: "accent" as const },
  { name: "زجاج", price: "‏3 ج.م / كجم", tone: "gold" as const },
  { name: "ألمنيوم", price: "‏28 ج.م / كجم", tone: "accent" as const },
  { name: "كرتون", price: "‏4 ج.م / كجم", tone: "gold" as const },
  { name: "ورق", price: "‏5 ج.م / كجم", tone: "accent" as const },
  { name: "إلكترونيات", price: "سعر خاص", tone: "gold" as const },
  { name: "معادن", price: "‏15 ج.م / كجم", tone: "accent" as const },
  { name: "بطاريات", price: "سعر خاص", tone: "gold" as const },
] as const;

export const whyFeatures = [
  {
    title: "استلام من الباب",
    desc: "لا داعي للخروج — نأتي إليك.",
    icon: "home",
  },
  {
    title: "أسعار عادلة",
    desc: "أسعار سوق شفافة ومحدّثة.",
    icon: "money",
  },
  {
    title: "دفع فوري",
    desc: "أموالك في محفظتك لحظيًا.",
    icon: "zap",
  },
  {
    title: "صديق للبيئة",
    desc: "كل كيلو يقلّل الانبعاثات.",
    icon: "leaf",
  },
  {
    title: "فريق موثوق",
    desc: "سائقون معتمدون ومقيّمون.",
    icon: "check",
  },
  {
    title: "جدولة سريعة",
    desc: "احجز موعدك في ثوانٍ.",
    icon: "calendar",
  },
] as const;

export const impactStats = [
  { value: 2_400_000, suffix: "", label: "زجاجة أعيد تدويرها" },
  { value: 18_500, suffix: "", label: "شجرة تم إنقاذها" },
  { value: 940, suffix: " طن", label: "CO₂ تم تخفيضه" },
  { value: 5_600_000, suffix: " كجم", label: "مواد مجمّعة" },
  { value: 52_000, suffix: "", label: "مستخدم نشط" },
] as const;

export const chartBars = [38, 52, 44, 66, 60, 78, 71, 88, 82, 100, 94, 112] as const;
export const chartMonths = [
  "ينا",
  "فبر",
  "مار",
  "أبر",
  "ماي",
  "يون",
  "يول",
  "أغس",
  "سبت",
  "أكت",
  "نوف",
  "ديس",
] as const;

export const appFeatures = [
  {
    title: "تتبع مباشر",
    desc: "شاهد سائقك على الخريطة لحظة بلحظة.",
    icon: "pin",
  },
  {
    title: "محفظة رقمية",
    desc: "سحب فوري إلى فودافون كاش أو إنستاباي.",
    icon: "wallet",
  },
  {
    title: "مكافآت ونقاط",
    desc: "اجمع النقاط وارتقِ في المستويات.",
    icon: "star",
  },
] as const;

export const reviews = [
  {
    name: "منى إبراهيم",
    region: "مدينة نصر، القاهرة",
    quote:
      "تجربة مريحة جدًا! السائق وصل في الموعد ودفعوا لي فورًا على إنستاباي. أنصح بها بشدة.",
    initials: "م إ",
  },
  {
    name: "كريم عبد الله",
    region: "سموحة، الإسكندرية",
    quote:
      "بجمع البلاستيك والكرتون كل أسبوع دلوقتي. التطبيق سهل والأسعار عادلة جدًا.",
    initials: "ك ع",
  },
  {
    name: "سارة مصطفى",
    region: "الشيخ زايد، الجيزة",
    quote:
      "أخيرًا إعادة تدوير بشكل محترم! أطفالي بيحبوا نجمع الزجاجات ونشوف النقاط بتزيد.",
    initials: "س م",
  },
] as const;

export const faqs = [
  {
    q: "كيف يتم تحديد أسعار المواد؟",
    a: "نحدّث الأسعار يوميًا حسب سوق إعادة التدوير، وتظهر لك بشفافية قبل تأكيد الطلب. يتم الوزن أمامك عند الاستلام.",
  },
  {
    q: "ما هي الحد الأدنى للكمية؟",
    a: "يمكنك طلب استلام بدءًا من 5 كجم من المواد القابلة للتدوير. لا يوجد حد أقصى — كلما زادت الكمية زاد ربحك.",
  },
  {
    q: "كيف أستلم أموالي؟",
    a: "فور الوزن، نحوّل المبلغ مباشرةً إلى محفظتك في التطبيق، ويمكنك سحبه إلى فودافون كاش أو إنستاباي أو حسابك البنكي أو نقدًا.",
  },
  {
    q: "ما هي مناطق التغطية؟",
    a: "نغطي حاليًا القاهرة الكبرى والجيزة والإسكندرية، ونتوسع باستمرار إلى محافظات جديدة.",
  },
  {
    q: "هل الخدمة آمنة وموثوقة؟",
    a: "جميع سائقينا معتمدون ومقيّمون من العملاء، ويمكنك تتبعهم مباشرةً على الخريطة والتواصل معهم عبر التطبيق.",
  },
] as const;

export const contacts = [
  { title: "اتصل بنا", value: "‏16 ‏ري-مصر", icon: "phone" },
  { title: "واتساب", value: "‏0100 000 0000", icon: "whatsapp" },
  { title: "البريد", value: "hello@remasr.eg", icon: "mail" },
] as const;

export const materialChips = [
  "زجاجات بلاستيك",
  "ورق",
  "كرتون",
  "ألمنيوم",
  "زجاج",
  "معادن",
  "إلكترونيات",
  "بطاريات",
] as const;
