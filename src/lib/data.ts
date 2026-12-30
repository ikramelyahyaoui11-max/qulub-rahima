import { VOICES } from "./voices";

export const BRAND = {
  name: "القلوب الرحيمة",
  fullName: "مؤسسة القلوب الرحيمة لتنفيذ المشروعات بأفريقيا",
  tagline: "مؤسسة القلوب الرحيمة لتنفيذ المشروعات بأفريقيا",
  phone: "201050747660",
  whatsapp: "201050747660",
  facebook: "https://www.facebook.com/share/1NJm2cWMJp/",
  instagram: "https://www.instagram.com/alkoloubalrahima",
};

export const NAV_LINKS = [
  { href: "#products", label: "المنتجات" },
  { href: "#services", label: "خدماتنا" },
  { href: "#journey", label: "رحلة ذبيحتك" },
  ...(VOICES.length > 0 ? [{ href: "#voices", label: "اسمع عملاءنا" }] : []),
  { href: "#proof", label: "معرض التوثيق" },
  { href: "#faq", label: "الأسئلة الشائعة" },
  { href: "#contact", label: "تواصل معنا" },
];

export const HERO_CATEGORIES = [
  "الأضاحي",
  "النذور",
  "الإطعام",
  "الكفارات",
  "العقيقة",
];

export type CurrencyKey = "sar" | "eur";

/** Prices are entered by hand per currency in /admin. */
export type ProductPrice = {
  sar: number;
  eur?: number;
  /** Legacy fields kept so products saved before the switch to SAR still load. */
  egp?: number;
  usd?: number;
};

export type ProductPricing = {
  base: ProductPrice;
  /** Legacy rice add-on tiers; no longer shown or edited. */
  rice5kg?: ProductPrice;
  rice10kg?: ProductPrice;
};

export type Product = {
  id: string;
  badge: string;
  name: string;
  description: string;
  beneficiaries: string;
  tag: string;
  rating: number;
  defaultIntention: string;
  pricing: ProductPricing;
  photo: string;
  hasPosterPhoto?: boolean;
};

/** Default number of SAR in one EUR, used when no rate is saved yet. */
export const DEFAULT_SAR_PER_EUR = 4.06;

/** The product's unit prices, as stored in the cart. */
export function getProductPrices(product: Product): { sar: number; eur?: number } {
  return { sar: product.pricing.base.sar, eur: product.pricing.base.eur };
}

/** The product's manually-set price in the given currency. */
export function getProductPrice(product: Product, currencyKey: CurrencyKey): number {
  const tier = product.pricing.base;
  if (currencyKey === "eur") return tier.eur ?? Math.round(tier.sar / DEFAULT_SAR_PER_EUR);
  return tier.sar;
}

/** Seed data — used to bootstrap data/products.json on first run. After that, the JSON file (editable from /admin) is the source of truth. */
export const PRODUCTS: Product[] = [
  {
    id: "goat",
    badge: "ماعز",
    name: "ماعز",
    description: "مناسبة للعقيقة أو الأضحية، ذبح وتوزيع كامل على الفقراء",
    beneficiaries: "10 - 13 مستفيد",
    tag: "إطعام الخير",
    rating: 5,
    defaultIntention: "عقيقة",
    pricing: {
      base: { sar: 150, eur: 37 },
    },
    photo: "/products/goat.jpg",
    hasPosterPhoto: true,
  },
  {
    id: "sheep",
    badge: "خروف",
    name: "خروف",
    description: "ذبح، سلخ، توزيع كامل على المحتاجين، وتوثيق بالاسم",
    beneficiaries: "15 - 18 مستفيد",
    tag: "الأكثر طلبًا",
    rating: 5,
    defaultIntention: "عقيقة",
    pricing: {
      base: { sar: 240, eur: 56 },
    },
    photo: "/products/sheep.jpg",
    hasPosterPhoto: true,
  },
  {
    id: "ram",
    badge: "كبش",
    name: "كبش",
    description: "ذبيحة بحجم أكبر من الخروف، ذبح وتوثيق كامل وتوزيع على عدد أكبر من المستفيدين",
    beneficiaries: "26 - 30 مستفيد",
    tag: "جودة ممتازة",
    rating: 5,
    defaultIntention: "أضحية",
    pricing: {
      base: { sar: 320, eur: 79 },
    },
    photo: "/products/ram.jpg",
    hasPosterPhoto: true,
  },
  {
    id: "calf",
    badge: "عجل",
    name: "عجل",
    description: "ذبيحة متوسطة الحجم، ذبح وتوثيق شامل وتوزيع على عدد كبير من المستفيدين",
    beneficiaries: "80 - 100 مستفيد",
    tag: "الخيار الأمثل",
    rating: 5,
    defaultIntention: "أضحية",
    pricing: {
      base: { sar: 750, eur: 186 },
    },
    photo: "/products/calf.jpg",
    hasPosterPhoto: true,
  },
  {
    id: "cow",
    badge: "بقرة",
    name: "بقرة",
    description: "ذبيحة كاملة الحجم، توثيق شامل وتوزيع على أكبر عدد من المستفيدين",
    beneficiaries: "100 - 120 مستفيد",
    tag: "إطعام أكثر",
    rating: 5,
    defaultIntention: "أضحية",
    pricing: {
      base: { sar: 1000, eur: 246 },
    },
    photo: "/products/cow.jpg",
    hasPosterPhoto: true,
  },
];

export const INTENTIONS = ["أضحية", "عقيقة", "صدقة", "نذر", "كفارة يمين", "إطعام"];

export const DELIVERY_NOTE =
  "تتولى مؤسسة القلوب الرحيمة شراء الذبيحة وذبحها وتوزيعها ونرسل لكم تقرير موثق بالصور والفيديوهات";

export type OtherProject = {
  id: string;
  category: string;
  name: string;
  description: string;
  /** Price in SAR. */
  priceSar: number;
  /** Legacy price in EGP, from before the switch to SAR. */
  price?: number;
  photo?: string;
};

/** Seed data — used to bootstrap data/other-projects.json on first run. After that, the JSON file (editable from /admin) is the source of truth. */
export const OTHER_PROJECTS: OtherProject[] = [
  {
    id: "pregnant-ewe",
    category: "يبقى الأثر",
    name: "مشروع النعجة الحامل",
    description:
      "نعجة حامل أو وشك على الحمل، تُسلّم لأسرة فقيرة لتربيتها والاستفادة من إنتاجها وليست ذبحها",
    priceSar: 199,
  },
  {
    id: "solar-lighting",
    category: "يبقى الأثر",
    name: "إنارة منزل بالطاقة الشمسية",
    description:
      "لوح طاقة شمسية وبطارية ولمبات، توضع في بيت ليس فيه إنارة",
    priceSar: 383,
  },
  {
    id: "blanket",
    category: "صدقة جارية",
    name: "بطانية",
    description:
      "بطانية تُسلّم لأسرة فقيرة أو للعمال والفقراء، من الصدقات الجارية المهمة في هذا الوقت",
    priceSar: 77,
  },
  {
    id: "water-well-egypt",
    category: "صدقة جارية",
    name: "بئر مياه (مصر)",
    description:
      "حفر مواسير مياه جوفية بموتور وحنفية وخزان مياه 500 لتر، التنفيذ خلال 10 أيام مع توثيق بالحفر والتنفيذ ورقمه",
    priceSar: 613,
  },
  {
    id: "water-well-tanzania-pump",
    category: "صدقة جارية",
    name: "بئر تنزانيا (بالطرمبة)",
    description: "حفر بئر مزود بطرمبة لتوفير مياه الشرب النظيفة لأهالي تنزانيا",
    priceSar: 3831,
  },
  {
    id: "water-well-tanzania-manual",
    category: "صدقة جارية",
    name: "بئر تنزانيا (يدوي)",
    description: "حفر بئر يدوي لتوفير مياه الشرب النظيفة لأهالي تنزانيا",
    priceSar: 1916,
  },
  {
    id: "sewing-kiosk",
    category: "مشروع رزق",
    name: "كشك أكل صغير / ماكينة خياطة",
    description:
      "مشروع صغير (كشك أكل أو ماكينة خياطة) يساعد أسرة على الاعتماد على نفسها وتوفير مصدر رزق",
    priceSar: 766,
  },
];

export const JOURNEY_STEPS = [
  {
    step: 1,
    title: "احجز وأرسل الاسم",
    description: "تختار الخدمة وتكتب الاسم الذي سيُكتب على الورقة، ويصلك رقم حجزك.",
  },
  {
    step: 2,
    title: "نكتب الاسم ونجهّز الذبيحة",
    description: "فريقنا في أفريقيا يكتب الاسم ويختار ذبيحة مستوفية للشروط.",
  },
  {
    step: 3,
    title: "ذبح شرعي وتوزيع",
    description: "الذبح بالتسمية، ويُوزَّع اللحم على الأسر الأكثر احتياجًا.",
  },
  {
    step: 4,
    title: "يصلك الفيديو",
    description: "فيديو التنفيذ باسمك والأطفال خلف الورقة، خلال 24 ساعة بإذن الله.",
  },
];

export const SERVICES = [
  { id: "vow", icon: "scroll", name: "نذر وكفارة", description: "وفاء بالنذر والكفارة" },
  { id: "charity", icon: "hands", name: "صدقة", description: "صدقة جارية" },
  { id: "aqiqah", icon: "baby", name: "عقيقة", description: "عقيقة المولود" },
  { id: "sacrifice", icon: "sheep", name: "أضاحي", description: "ذبح وتوزيع الأضاحي" },
];

export const STATS = [
  { value: 98, suffix: "%", label: "رضا العملاء" },
  { value: 3, suffix: "", label: "دول أفريقية" },
  { value: 120000, suffix: "+", label: "مستفيد" },
  { value: 5200, suffix: "+", label: "عملية ذبح" },
];

export const WHY_US = [
  {
    icon: "globe",
    title: "تغطية واسعة",
    description: "نعمل في تنزانيا وعدة دول أفريقية أخرى",
  },
  {
    icon: "zap",
    title: "تنفيذ سريع",
    description: "يتم تنفيذ الطلب خلال 3 أيام من تاريخ الطلب",
  },
  {
    icon: "video",
    title: "توثيق بالفيديو",
    description: "نوثق عملية الذبح والتوزيع بالصور والفيديو ونرسلها لك",
  },
  {
    icon: "shield",
    title: "مؤسسة موثوقة",
    description: "خبرة كبيرة في تنفيذ المشروعات في أفريقيا",
  },
];

export const FAQS = [
  {
    question: "هل أنتم جهة خيرية أم مؤسسة تجارية؟",
    answer:
      "نحن مؤسسة القلوب الرحيمة لتنفيذ المشروعات بأفريقيا، نوفر حلاً متكاملاً يجمع بين السهولة والموثوقية لتنفيذ الذبائح والأضاحي وتوزيعها على الفقراء.",
  },
  {
    question: "كيف يتم تسليم الطلبات؟",
    answer:
      "يتم تنفيذ الطلب على أرض الواقع من الشراء إلى الذبح والتوزيع، ثم إرسال تقرير موثق بالصور والفيديو عبر الواتساب.",
  },
  {
    question: "كم المدة الزمنية للتنفيذ؟",
    answer: "يتم تنفيذ معظم الطلبات خلال 3 أيام من تاريخ تأكيد الطلب.",
  },
  {
    question: "كيف أستلم التقرير النهائي؟",
    answer: "يُرسل التقرير النهائي متضمنًا الصور والفيديوهات عبر واتساب على الرقم الذي تزودنا به.",
  },
  {
    question: "هل يمكن تحديد اسم للذبيحة؟",
    answer: "نعم، يمكنك كتابة الاسم الذي تريده وسيتم ذكره وتوثيقه أثناء التنفيذ.",
  },
  {
    question: "ما هي الدول التي تعملون فيها؟",
    answer: "نعمل حاليًا في تنزانيا وعدة دول أفريقية أخرى، ونعمل على التوسع باستمرار.",
  },
];
