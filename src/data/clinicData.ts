export type LanguageCode = 'en' | 'ur' | 'ar';
export type CurrencyCode = 'PKR' | 'USD' | 'GBP' | 'AED';
export type TreatmentCategory =
  | 'all'
  | 'preventive'
  | 'cosmetic'
  | 'orthodontics'
  | 'restorative'
  | 'surgical';

export interface LocalizedText {
  en: string;
  ur: string;
  ar: string;
}

export interface TreatmentItem {
  id: string;
  category: Exclude<TreatmentCategory, 'all'>;
  title: LocalizedText;
  description: LocalizedText;
  duration: LocalizedText;
  basePricePkr: number;
  imageUrl?: string;
  visualType?: 'scaling' | 'rct' | 'wisdom';
  clinicalNote: LocalizedText;
}

export interface ReviewItem {
  id: string;
  name: string;
  initials: string;
  rating: number;
  treatment: LocalizedText;
  date: LocalizedText;
  quote: LocalizedText;
}

export interface SmileCase {
  id: string;
  title: LocalizedText;
  procedure: LocalizedText;
  sessions: LocalizedText;
  beforeSummary: LocalizedText;
  afterSummary: LocalizedText;
  shadeStart: string;
  shadeEnd: string;
  visualMode: 'whitening' | 'aligners' | 'crown';
}

export const CLINIC_INFO = {
  name: 'Dental Space',
  phoneDisplay: '+92 330 4322211',
  phoneHref: 'tel:+923304322211',
  whatsappNumber: '923304322211',
  whatsappBaseUrl: 'https://wa.me/923304322211',
  address: {
    en: 'Gate No. 2, Lahore-Sharaqpur Road, Al Rehman Garden Phase 2, Lahore, 54950, Pakistan',
    ur: 'گیٹ نمبر 2، لاہور-شرقپور روڈ، الرحمان گارڈن فیز 2، لاہور، 54950، پاکستان',
    ar: 'بوابة رقم 2، طريق لاهور-شرقبور، الرحمن جاردن المرحلة 2، لاهور، 54950، باكستان',
  },
  shortArea: {
    en: 'Al Rehman Garden Phase 2, Lahore',
    ur: 'الرحمان گارڈن فیز 2، لاہور',
    ar: 'الرحمن جاردن المرحلة 2، لاهور',
  },
  rating: '5.0',
  reviewCount: 55,
  mapsUrl: 'https://maps.app.goo.gl/GmVDLe6ohwzqHz3i8',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=31.6009464,74.2307294&z=16&output=embed',
  coordinates: {
    lat: 31.6009464,
    lng: 74.2307294,
  },
  heroImage: '/src/assets/images/hero_dental_suite_1796138829576.jpg',
  sterilizationImage:
    '/src/assets/images/sterilization_autoclave_suite_1796138830661.jpg',
};

export const CURRENCIES: Record<
  CurrencyCode,
  { symbol: string; label: string; rateFromPkr: number; decimals: number }
> = {
  PKR: { symbol: '₨', label: 'PKR ₨', rateFromPkr: 1, decimals: 0 },
  USD: { symbol: '$', label: 'USD $', rateFromPkr: 1 / 278, decimals: 0 },
  GBP: { symbol: '£', label: 'GBP £', rateFromPkr: 1 / 352, decimals: 0 },
  AED: { symbol: 'د.إ', label: 'AED د.إ', rateFromPkr: 1 / 75.7, decimals: 0 },
};

export function formatFee(basePkr: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const raw = basePkr * cfg.rateFromPkr;
  const rounded =
    currency === 'PKR'
      ? Math.round(raw / 100) * 100
      : Math.max(5, Math.round(raw));
  const formatted = rounded.toLocaleString('en-US');
  if (currency === 'PKR') {
    return `PKR ${formatted}`;
  }
  if (currency === 'AED') {
    return `AED ${formatted}`;
  }
  return `${cfg.symbol}${formatted}`;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'scaling-polishing',
    category: 'preventive',
    title: {
      en: 'Scaling & Polishing',
      ur: 'اسکیلنگ اور پالشنگ (صفائی)',
      ar: 'تنظيف الأسنان وتلميعها',
    },
    description: {
      en: 'Gentle ultrasonic plaque and tartar removal followed by smooth enamel polishing for fresh breath and healthy gums.',
      ur: 'مسوڑھوں کی صحت اور تازہ سانس کے لیے الٹراسونک اسکیلنگ اور نرم انامل پالشنگ۔',
      ar: 'إزالة الجير والبلاك بالموجات فوق الصوتية بلطف مع تلميع المينا لصحة اللثة وانتعاش النفس.',
    },
    duration: {
      en: '30–40 mins',
      ur: '30 تا 40 منٹ',
      ar: '30–40 دقيقة',
    },
    basePricePkr: 4500,
    visualType: 'scaling',
    clinicalNote: {
      en: 'Piezo ultrasonic comfort tip',
      ur: 'پیزو الٹراسونک آرام دہ ٹپ',
      ar: 'رأس بالموجات فوق الصوتية المريح',
    },
  },
  {
    id: 'teeth-whitening',
    category: 'cosmetic',
    title: {
      en: 'Teeth Whitening & Smile Makeover',
      ur: 'ٹیتھ وائٹننگ اور اسمائل میک اوور',
      ar: 'تبييض الأسنان وتجميل الابتسامة',
    },
    description: {
      en: 'In-clinic laser whitening and composite/porcelain veneers designed to brighten stained teeth without enamel sensitivity.',
      ur: 'کلینک میں لیزر وائٹننگ اور وینیرز جو دانتوں کی حساسیت کے بغیر قدرتی چمک لوٹائیں۔',
      ar: 'تبييض بالليزر وعدسات الفينير داخل العيادة لتفتيح الأسنان دون حساسية المينا.',
    },
    duration: {
      en: '45–60 mins',
      ur: '45 تا 60 منٹ',
      ar: '45–60 دقيقة',
    },
    basePricePkr: 24000,
    imageUrl: '/src/assets/images/cosmetic_smile_whitening_1796138830096.jpg',
    clinicalNote: {
      en: 'Desensitizing gel included',
      ur: 'حساسیت سے بچاؤ کی جیل شامل',
      ar: 'يشمل جل مضاد للحساسية',
    },
  },
  {
    id: 'braces-aligners',
    category: 'orthodontics',
    title: {
      en: 'Braces & Clear Aligners',
      ur: 'بریسز اور کلیئر الائنرز',
      ar: 'تقويم الأسنان والشفاف',
    },
    description: {
      en: 'Discreet removable clear aligners, ceramic braces, and metal orthodontics tailored with digital bite mapping.',
      ur: 'ڈیجیٹل اسکیننگ کے ساتھ جدید کلیئر الائنرز، سیرامک اور میٹل بریسز۔',
      ar: 'تقويم شفاف متحرك أو تقويم خزفي ومعدني مصمم برسم رقمي دقيق للإطباق.',
    },
    duration: {
      en: '45 mins consult',
      ur: '45 منٹ مشاورت',
      ar: '45 دقيقة استشارة',
    },
    basePricePkr: 110000,
    imageUrl: '/src/assets/images/clear_aligners_ortho_1796138829119.jpg',
    clinicalNote: {
      en: 'Flexible monthly plans',
      ur: 'ماہانہ اقساط کی سہولت',
      ar: 'خطط تقسيط شهرية مرنة',
    },
  },
  {
    id: 'implants-crowns',
    category: 'restorative',
    title: {
      en: 'Dental Implants & Zirconia Crowns',
      ur: 'ڈینٹل امپلانٹس اور زرکونیا کراؤنز',
      ar: 'زراعة الأسنان وتيجان الزيركونيا',
    },
    description: {
      en: 'Biocompatible titanium implants and shade-matched monolithic zirconia crowns or bridges built for natural chewing strength.',
      ur: 'قدرتی دانتوں جیسی مضبوطی کے لیے ٹائٹینیم امپلانٹس اور زرکونیا کراؤنز۔',
      ar: 'غرسات تيتانيوم وتيجان زيركونيا مطابقة للون الطبيعي لقوة مضغ دائمة.',
    },
    duration: {
      en: '60–90 mins',
      ur: '60 تا 90 منٹ',
      ar: '60–90 دقيقة',
    },
    basePricePkr: 30000,
    imageUrl: '/src/assets/images/dental_implant_crown_1796138829773.jpg',
    clinicalNote: {
      en: 'Crowns from 30k · Implants from 120k',
      ur: 'کراؤن 30 ہزار سے · امپلانٹ 1 لاکھ 20 ہزار سے',
      ar: 'التيجان من 30 ألف · الغرسات من 120 ألف',
    },
  },
  {
    id: 'painless-rct',
    category: 'restorative',
    title: {
      en: 'Painless Root Canal Treatment (RCT)',
      ur: 'بے درد روٹ کینال ٹریٹمنٹ',
      ar: 'علاج عصب الأسنان بدون ألم',
    },
    description: {
      en: 'Rotary endodontic therapy under buffered local anesthesia and digital apex measurement to save infected teeth calmly.',
      ur: 'مکمل لوکل اینستھیزیا اور ڈیجیٹل پیمائش کے ساتھ بے درد روٹ کینال علاج۔',
      ar: 'علاج جذور دوّار تحت تخدير موضعي مريح وقياس رقمي لإنقاذ السن المصاب بهدوء.',
    },
    duration: {
      en: '45–60 mins',
      ur: '45 تا 60 منٹ',
      ar: '45–60 دقيقة',
    },
    basePricePkr: 12000,
    visualType: 'rct',
    clinicalNote: {
      en: 'Single-sitting rotary option',
      ur: 'ایک ہی نشست میں جدید روٹری سہولت',
      ar: 'خيار الجلسة الواحدة الدوّار',
    },
  },
  {
    id: 'wisdom-pediatric',
    category: 'surgical',
    title: {
      en: 'Wisdom Tooth & Pediatric Care',
      ur: 'عقل داڑھ اور بچوں کی دندان سازی',
      ar: 'خلع ضرس العقل وطب أسنان الأطفال',
    },
    description: {
      en: 'Atraumatic impacted wisdom tooth removal alongside calm, child-friendly preventive sealants and cavity care.',
      ur: 'عقل داڑھ کی محفوظ سرجری اور بچوں کے لیے پرسکون و دوستانہ دانتوں کا علاج۔',
      ar: 'خلع ضرس العقل بدون رضّ مع رعاية لطيفة ومخصصة لأسنان الأطفال.',
    },
    duration: {
      en: '30–45 mins',
      ur: '30 تا 45 منٹ',
      ar: '30–45 دقيقة',
    },
    basePricePkr: 3600,
    visualType: 'wisdom',
    clinicalNote: {
      en: 'Digital X-ray guided',
      ur: 'ڈیجیٹل ایکسرے کی رہنمائی کے ساتھ',
      ar: 'موجّه بالأشعة السينية الرقمية',
    },
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Ali Haider',
    initials: 'AH',
    rating: 5,
    treatment: {
      en: 'General Consultation & Care',
      ur: 'جنرل چیک اپ اور علاج',
      ar: 'استشارة ورعاية عامة',
    },
    date: {
      en: 'Verified Google Review',
      ur: 'تصدیق شدہ گوگل ریویو',
      ar: 'تقييم جوجل موثق',
    },
    quote: {
      en: 'I had an amazing experience at Dental Space. The clinic is spotless and the doctor explained the whole procedure thoroughly.',
      ur: 'ڈینٹل اسپیس میں میرا تجربہ شاندار رہا۔ کلینک بے حد صاف ستھرا ہے اور ڈاکٹر صاحب نے پورا طریقہ کار تفصیل سے سمجھایا۔',
      ar: 'كانت تجربتي في دنتال سبيس رائعة. العيادة نظيفة جداً والطبيب شرح الإجراء بالكامل بوضوح.',
    },
  },
  {
    id: 'rev-2',
    name: 'Sana Tariq',
    initials: 'ST',
    rating: 5,
    treatment: {
      en: 'Teeth Whitening',
      ur: 'ٹیتھ وائٹننگ',
      ar: 'تبييض الأسنان',
    },
    date: {
      en: 'Verified Google Review',
      ur: 'تصدیق شدہ گوگل ریویو',
      ar: 'تقييم جوجل موثق',
    },
    quote: {
      en: 'Best dental care in Al Rehman Garden! Got my teeth whitened and the results exceeded my expectations.',
      ur: 'الرحمان گارڈن میں بہترین ڈینٹل کیئر! میں نے دانتوں کی وائٹننگ کروائی اور نتائج توقع سے بڑھ کر تھے۔',
      ar: 'أفضل رعاية أسنان في الرحمن جاردن! قمت بتبييض أسناني والنتائج فاقت توقعاتي.',
    },
  },
  {
    id: 'rev-3',
    name: 'Ahmed Ali',
    initials: 'AA',
    rating: 5,
    treatment: {
      en: 'Root Canal Treatment',
      ur: 'روٹ کینال ٹریٹمنٹ',
      ar: 'علاج عصب الأسنان',
    },
    date: {
      en: 'Verified Google Review',
      ur: 'تصدیق شدہ گوگل ریویو',
      ar: 'تقييم جوجل موثق',
    },
    quote: {
      en: 'Painless root canal treatment. The staff is very courteous and the instruments were fully sterilized.',
      ur: 'بالکل بے درد روٹ کینال علاج۔ عملہ بہت خوش اخلاق ہے اور تمام آلات مکمل طور پر جراثیم سے پاک تھے۔',
      ar: 'علاج عصب بدون ألم تماماً. الطاقم مهذب جداً والأدوات كانت معقمة بالكامل.',
    },
  },
  {
    id: 'rev-4',
    name: 'Faiza Khan',
    initials: 'FK',
    rating: 5,
    treatment: {
      en: 'Braces & Orthodontics',
      ur: 'بریسز اور آرتھوڈونٹکس',
      ar: 'تقويم الأسنان',
    },
    date: {
      en: 'Verified Google Review',
      ur: 'تصدیق شدہ گوگل ریویو',
      ar: 'تقييم جوجل موثق',
    },
    quote: {
      en: 'Highly recommended for braces. Very reasonable charges and excellent progress so far.',
      ur: 'بریسز کے لیے انتہائی موزوں۔ فیس بہت مناسب ہے اور اب تک بہترین نتائج ملے ہیں۔',
      ar: 'أنصح به بشدة للتقويم. الأسعار معقولة جداً والتقدم ممتاز حتى الآن.',
    },
  },
  {
    id: 'rev-5',
    name: 'Usman Malik',
    initials: 'UM',
    rating: 5,
    treatment: {
      en: 'Routine Checkup',
      ur: 'معمول کا معائنہ',
      ar: 'فحص دوري',
    },
    date: {
      en: 'Verified Google Review',
      ur: 'تصدیق شدہ گوگل ریویو',
      ar: 'تقييم جوجل موثق',
    },
    quote: {
      en: 'Professional environment. They treat their patients with a lot of care. Will definitely visit again for regular checkups.',
      ur: 'پیشہ ورانہ ماحول۔ مریضوں کا بہت خیال رکھا جاتا ہے۔ باقاعدہ چیک اپ کے لیے ضرور دوبارہ آؤں گا۔',
      ar: 'بيئة احترافية. يعاملون المرضى بعناية فائقة. سأعود بالتأكيد للفحوصات الدورية.',
    },
  },
];

export const SMILE_CASES: SmileCase[] = [
  {
    id: 'case-whitening',
    title: {
      en: 'Enamel Shade Brightening',
      ur: 'دانتوں کی قدرتی سفیدی',
      ar: 'تفتيح درجة مينا الأسنان',
    },
    procedure: {
      en: 'Ultrasonic Scaling + Laser Whitening',
      ur: 'اسکیلنگ اور لیزر وائٹننگ',
      ar: 'تنظيف بالموجات وتبييض بالليزر',
    },
    sessions: {
      en: '1 Clinical Visit · 55 mins',
      ur: '1 کلینک وزٹ · 55 منٹ',
      ar: 'زيارة واحدة · 55 دقيقة',
    },
    beforeSummary: {
      en: 'Tea/coffee extrinsic staining (Shade A3.5)',
      ur: 'چائے اور کافی کے داغ (شیڈ A3.5)',
      ar: 'تصبغات القهوة والشاي (درجة A3.5)',
    },
    afterSummary: {
      en: 'Balanced natural brightness (Shade B1) with zero sensitivity',
      ur: 'بغیر حساسیت کے قدرتی چمک (شیڈ B1)',
      ar: 'إشراقة طبيعية متوازنة (درجة B1) دون حساسية',
    },
    shadeStart: 'A3.5',
    shadeEnd: 'B1',
    visualMode: 'whitening',
  },
  {
    id: 'case-aligners',
    title: {
      en: 'Anterior Crowding Alignment',
      ur: 'ٹیڑھے دانتوں کی درستی',
      ar: 'تصحيح تزاحم الأسنان الأمامية',
    },
    procedure: {
      en: 'Custom Clear Aligners',
      ur: 'کسٹم کلیئر الائنرز',
      ar: 'قوالب التقويم الشفاف المخصصة',
    },
    sessions: {
      en: '6 Months · Bi-monthly Checkups',
      ur: '6 ماہ · ہر دو ماہ بعد چیک اپ',
      ar: '6 أشهر · متابعة كل شهرين',
    },
    beforeSummary: {
      en: 'Mild lower & upper incisor rotation with spacing',
      ur: 'سامنے کے دانتوں میں ہلکا ٹیڑھاپن اور فاصلہ',
      ar: 'التفاف طفيف في القواطع مع فراغات',
    },
    afterSummary: {
      en: 'Symmetric arch alignment and balanced bite contact',
      ur: 'متوازن اور سیدھی مسکراہٹ',
      ar: 'محاذاة متناسقة للقوس السني وإطباق متوازن',
    },
    shadeStart: '2.4mm Gap',
    shadeEnd: 'Aligned',
    visualMode: 'aligners',
  },
  {
    id: 'case-crown',
    title: {
      en: 'Single-Tooth Zirconia Restoration',
      ur: 'زرکونیا کراؤن کی بحالی',
      ar: 'ترميم سن مفرد بتاج الزيركونيا',
    },
    procedure: {
      en: 'Rotary RCT + Monolithic Zirconia Crown',
      ur: 'روٹری آر سی ٹی اور زرکونیا کراؤن',
      ar: 'علاج عصب دوّار مع تاج زيركونيا',
    },
    sessions: {
      en: '2 Visits · Precision Digital Shade Match',
      ur: '2 وزٹس · عین مطابق رنگ',
      ar: 'زيارتان · مطابقة لونية رقمية دقيقة',
    },
    beforeSummary: {
      en: 'Fractured premolar with deep decay sensitivity',
      ur: 'گہری خرابی کے ساتھ ٹوٹا ہوا دانت',
      ar: 'ضاحك مكسور مع تسوس عميق وحساسية',
    },
    afterSummary: {
      en: 'Seamless metal-free ceramic contour and full bite strength',
      ur: 'مضبوط اور قدرتی دانت جیسا کراؤن',
      ar: 'تاج خزفي خالٍ من المعدن وقوة مضغ كاملة',
    },
    shadeStart: 'Fractured',
    shadeEnd: 'Restored',
    visualMode: 'crown',
  },
];

export const CLINIC_HOURS = [
  { day: { en: 'Monday', ur: 'پیر', ar: 'الإثنين' }, hours: '4:00 PM – 10:00 PM', open: true },
  { day: { en: 'Tuesday', ur: 'منگل', ar: 'الثلاثاء' }, hours: '4:00 PM – 10:00 PM', open: true },
  { day: { en: 'Wednesday', ur: 'بدھ', ar: 'الأربعاء' }, hours: '4:00 PM – 10:00 PM', open: true },
  { day: { en: 'Thursday', ur: 'جمعرات', ar: 'الخميس' }, hours: '4:00 PM – 10:00 PM', open: true },
  { day: { en: 'Friday', ur: 'جمعہ', ar: 'الجمعة' }, hours: '4:00 PM – 10:00 PM', open: true },
  { day: { en: 'Saturday', ur: 'ہفتہ', ar: 'السبت' }, hours: '4:00 PM – 10:00 PM', open: true },
  { day: { en: 'Sunday', ur: 'اتوار', ar: 'الأحد' }, hours: 'Closed', open: false },
];

export const TIME_SLOTS = [
  '4:00 PM – 5:00 PM',
  '5:00 PM – 6:00 PM',
  '6:00 PM – 7:00 PM',
  '7:00 PM – 8:00 PM',
  '8:00 PM – 9:00 PM',
  '9:00 PM – 10:00 PM',
];

export const UI_COPY = {
  nav: {
    home: { en: 'Home', ur: 'ہوم', ar: 'الرئيسية' },
    treatments: { en: 'Treatments', ur: 'علاج', ar: 'العلاجات' },
    specialists: { en: 'Sterilization', ur: 'حفاظت و ماہرین', ar: 'التعقيم والأطباء' },
    gallery: { en: 'Smile Gallery', ur: 'اسمائل گیلری', ar: 'معرض الابتسامات' },
    reviews: { en: 'Reviews', ur: 'ریویوز', ar: 'التقييمات' },
    bookVisit: { en: 'Book Visit', ur: 'اپوائنٹمنٹ بک کریں', ar: 'احجز موعداً' },
  },
  hero: {
    locationLine: {
      en: 'Gate No. 2, Al Rehman Garden Phase 2, Lahore',
      ur: 'گیٹ نمبر 2، الرحمان گارڈن فیز 2، لاہور',
      ar: 'بوابة رقم 2، الرحمن جاردن المرحلة 2، لاهور',
    },
    headline: {
      en: 'Calm, painless dental care for confident smiles.',
      ur: 'پُرسکون، بے درد دندان سازی — پراعتماد مسکراہٹ کے لیے۔',
      ar: 'رعاية أسنان هادئة وبدون ألم لابتسامة واثقة.',
    },
    subheadline: {
      en: 'Trusted by families in Al Rehman Garden Phase 2 and Lahore-Sharaqpur Road for sterile, transparent general and cosmetic dentistry.',
      ur: 'الرحمان گارڈن فیز 2 اور لاہور شرقپور روڈ کے خاندانوں کا قابلِ اعتماد کلینک، جہاں جدید جراثیم کش معیار کے ساتھ مکمل علاج دستیاب ہے۔',
      ar: 'عيادة موثوقة لعائلات الرحمن جاردن المرحلة 2 وطريق لاهور-شرقبور لطب الأسنان العام والتجميلي بمعايير تعقيم صارمة.',
    },
    trustBadge: {
      en: '5.0 Google Rating · 55 Verified Patient Reviews',
      ur: '5.0 گوگل ریٹنگ · 55 تصدیق شدہ مریضوں کے ریویوز',
      ar: 'تقييم 5.0 على جوجل · 55 مراجعة موثقة',
    },
    ctaPrimary: {
      en: 'Book Dental Appointment',
      ur: 'اپوائنٹمنٹ بک کریں',
      ar: 'احجز موعد أسنان',
    },
    ctaWhatsapp: {
      en: 'Chat on WhatsApp',
      ur: 'واٹس ایپ پر رابطہ کریں',
      ar: 'تواصل عبر واتساب',
    },
    callClinic: {
      en: 'Call Clinic',
      ur: 'کلینک کال کریں',
      ar: 'اتصل بالعيادة',
    },
  },
  stats: {
    ratingLabel: { en: 'Google Rating', ur: 'گوگل ریٹنگ', ar: 'تقييم جوجل' },
    ratingValue: { en: '5.0 / 5.0 (55 Reviews)', ur: '5.0 / 5.0 (55 ریویوز)', ar: '5.0 / 5.0 (55 تقييم)' },
    hoursLabel: { en: 'Clinic Hours', ur: 'کلینک اوقات', ar: 'ساعات العمل' },
    hoursValue: { en: 'Mon–Sat · 4:00 PM – 10:00 PM', ur: 'پیر تا ہفتہ · 4:00 تا 10:00 بجے', ar: 'الإثنين–السبت · 4:00 – 10:00 مساءً' },
    locationLabel: { en: 'Location', ur: 'پتہ', ar: 'الموقع' },
    locationValue: { en: 'Gate No. 2, Al Rehman Garden Ph. 2', ur: 'گیٹ نمبر 2، الرحمان گارڈن فیز 2', ar: 'بوابة 2، الرحمن جاردن المرحلة 2' },
    directLabel: { en: 'Direct & WhatsApp', ur: 'فون اور واٹس ایپ', ar: 'الهاتف والواتساب' },
  },
  treatmentsSection: {
    kicker: { en: 'Clinical Services & Transparent Fees', ur: 'دستیاب علاج اور شفاف فیس', ar: 'الخدمات السريرية والأسعار الشفافة' },
    title: { en: 'Dental Treatments Tailored to Comfort', ur: 'آپ کی سہولت کے مطابق جدید دانتوں کا علاج', ar: 'علاجات أسنان مصممة لراحتك' },
    subtitle: {
      en: 'Select a category or switch currency to view estimated starting consultation and procedure fees. Final treatment plans are confirmed after clinical examination.',
      ur: 'علاج کی قسم منتخب کریں یا کرنسی تبدیل کر کے اندازاً فیس دیکھیں۔ حتمی فیس معائنے کے بعد طے کی جاتی ہے۔',
      ar: 'اختر الفئة أو بدّل العملة لمعاينة الرسوم التقديرية المبدئية. يتم تأكيد الخطة النهائية بعد الفحص السريري.',
    },
    startingFrom: { en: 'From', ur: 'ابتدائی فیس', ar: 'تبدأ من' },
    bookBtn: { en: 'Book This Treatment', ur: 'یہ علاج بک کریں', ar: 'احجز هذا العلاج' },
    categories: {
      all: { en: 'All Treatments', ur: 'تمام علاج', ar: 'جميع العلاجات' },
      preventive: { en: 'Preventive', ur: 'صفائی و حفاظت', ar: 'وقائي' },
      cosmetic: { en: 'Cosmetic', ur: 'کاسمیٹک', ar: 'تجميلي' },
      orthodontics: { en: 'Orthodontics', ur: 'بریسز و الائنرز', ar: 'تقويم' },
      restorative: { en: 'Implants & RCT', ur: 'امپلانٹس و آر سی ٹی', ar: 'الزراعة والعصب' },
      surgical: { en: 'Oral Surgery & Kids', ur: 'سرجری و اطفال', ar: 'جراحة وأطفال' },
    },
  },
  specialistsSection: {
    kicker: { en: 'Clinical Team & Infection Control', ur: 'ڈینٹل ماہرین اور حفاظتی معیار', ar: 'الفريق الطبي ومعايير التعقيم' },
    title: { en: 'Qualified Surgeons. Hospital-Grade Sterilization.', ur: 'مستند ڈینٹل سرجنز اور 100% جراثیم کش معیار۔', ar: 'أطباء أسنان مؤهلون وتعقيم بمستوى المستشفيات.' },
    doctorTitle: {
      en: 'Dental Space Specialist Panel',
      ur: 'ڈینٹل اسپیس اسپیشلسٹ پینل',
      ar: 'فريق أطباء دنتال سبيس',
    },
    doctorCreds: {
      en: 'BDS · RDS · FCPS Consultant Associates (PM&DC Registered)',
      ur: 'BDS · RDS · FCPS کنسلٹنٹ ایسوسی ایٹس (PM&DC رجسٹرڈ)',
      ar: 'BDS · RDS · زمالة FCPS الاستشارية (مسجلون رسمياً)',
    },
    doctorBio: {
      en: 'Every procedure at Dental Space begins with clear communication, unhurried diagnostics, and gentle local anesthesia. Our clinicians walk you through digital X-rays and step-by-step options before touching a tooth.',
      ur: 'ڈینٹل اسپیس میں ہر علاج واضح رہنمائی، تسلی بخش معائنے اور بے درد اینستھیزیا سے شروع ہوتا ہے۔ ہمارے ماہرین علاج سے پہلے آپ کو تمام مراحل تفصیل سے سمجھاتے ہیں۔',
      ar: 'يبدأ كل إجراء في دنتال سبيس بالتواصل الواضح والتشخيص المتأني والتخدير الموضعي اللطيف، مع شرح كافة الخطوات والخيارات قبل البدء.',
    },
    pillars: [
      {
        title: { en: '100% Class-B Autoclave Sterilization', ur: '100% کلاس-بی آٹوکلیو اسٹریلائزیشن', ar: 'تعقيم كامل بأجهزة الأوتوكلاف فئة B' },
        desc: {
          en: 'Every handpiece and diagnostic kit is ultrasonically cleaned, individually pouched with chemical indicators, and sealed until opened chairside.',
          ur: 'ہر آلہ الٹراسونک صفائی کے بعد الگ سیل شدہ پاؤچ میں آٹوکلیو کیا جاتا ہے اور صرف مریض کے سامنے کھولا جاتا ہے۔',
          ar: 'تُنظف الأدوات بالموجات فوق الصوتية وتُغلف بشكل فردي في أكياس معقمة ولا تُفتح إلا أمام المريض.',
        },
      },
      {
        title: { en: 'Painless Buffered Anesthesia Protocol', ur: 'بے درد اینستھیزیا پروٹوکول', ar: 'بروتوكول تخدير مريح بدون ألم' },
        desc: {
          en: 'Topical numbing gel precedes ultra-fine needles and slow buffered delivery so even root canals and wisdom extractions stay calm.',
          ur: 'انجیکشن سے پہلے سن کرنے والی جیل اور انتہائی باریک سوئی کا استعمال تاکہ روٹ کینال اور سرجری بالکل پُرسکون ہو۔',
          ar: 'جل مخدر موضعي قبل الإبر فائقة الدقة لضمان راحة كاملة أثناء علاج العصب والخلع.',
        },
      },
      {
        title: { en: 'Low-Dose Digital X-Ray Safety', ur: 'کم شعاعوں والا ڈیجیٹل ایکسرے', ar: 'أشعة سينية رقمية منخفضة الجرعة' },
        desc: {
          en: 'Instant chairside RVG sensors reduce radiation exposure by up to 80% compared to conventional film while guiding precise treatment.',
          ur: 'فوری ڈیجیٹل سینسرز روایتی ایکسرے کے مقابلے میں شعاعوں کو 80% تک کم کرتے ہیں۔',
          ar: 'مستشعرات رقمية فورية تقلل التعرض للإشعاع بنسبة تصل إلى 80٪ مقارنة بالأفلام التقليدية.',
        },
      },
    ],
  },
  gallerySection: {
    kicker: { en: 'Clinical Outcomes', ur: 'علاج کے نتائج', ar: 'النتائج السريرية' },
    title: { en: 'Smile Gallery & Case Pathways', ur: 'اسمائل گیلری اور علاجی مراحل', ar: 'معرض الابتسامات ومسارات العلاج' },
    subtitle: {
      en: 'Inspect how common cosmetic and restorative concerns progress from initial visit to natural, durable clinical outcomes.',
      ur: 'دیکھیں کہ عام دانتوں کے مسائل ابتدائی معائنے سے قدرتی اور پائیدار نتائج تک کیسے پہنچتے ہیں۔',
      ar: 'تعرّف على تطور الحالات التجميلية والترميمية الشائعة من الزيارة الأولى حتى النتيجة النهائية.',
    },
    beforeLabel: { en: 'Initial Presentation', ur: 'ابتدائی حالت', ar: 'الحالة الأولية' },
    afterLabel: { en: 'Clinical Outcome', ur: 'علاج کے بعد', ar: 'النتيجة السريرية' },
  },
  bookingSection: {
    kicker: { en: 'Instant Scheduling', ur: 'فوری اپوائنٹمنٹ', ar: 'حجز فوري' },
    title: { en: 'Book Your Dental Visit', ur: 'اپنا ڈینٹل وزٹ بک کریں', ar: 'احجز زيارتك لعيادة الأسنان' },
    subtitle: {
      en: 'Reserve your preferred evening slot (Mon–Sat, 4:00 PM – 10:00 PM). Once submitted, send your summary directly to Dental Space on WhatsApp for priority confirmation.',
      ur: 'پیر تا ہفتہ شام 4:00 سے رات 10:00 بجے تک اپنا وقت منتخب کریں اور فوری تصدیق کے لیے واٹس ایپ پر تفصیلات بھیجیں۔',
      ar: 'اختر موعدك المسائي (الإثنين–السبت، 4:00 – 10:00 مساءً) وأرسل التفاصيل مباشرة عبر واتساب للتأكيد الفوري.',
    },
    fields: {
      name: { en: 'Patient Full Name', ur: 'مریض کا مکمل نام', ar: 'اسم المريض الكامل' },
      namePlaceholder: { en: 'e.g. Ayesha Siddiqui', ur: 'مثلاً عائشہ صدیقی', ar: 'مثال: عائشة صديقي' },
      phone: { en: 'Phone / WhatsApp Number', ur: 'فون / واٹس ایپ نمبر', ar: 'رقم الهاتف / واتساب' },
      phonePlaceholder: { en: '+92 300 1234567', ur: '+92 300 1234567', ar: '+92 300 1234567' },
      treatment: { en: 'Select Dental Treatment', ur: 'علاج منتخب کریں', ar: 'اختر العلاج المطلوب' },
      date: { en: 'Preferred Date', ur: 'مطلوبہ تاریخ', ar: 'التاريخ المفضل' },
      timeSlot: { en: 'Preferred Time Slot', ur: 'مطلوبہ وقت', ar: 'الوقت المفضل' },
      urgency: { en: 'Symptoms / Pain Level', ur: 'تکلیف یا علامات کی نوعیت', ar: 'الأعراض / مستوى الألم' },
      submit: { en: 'Confirm Appointment Details', ur: 'اپوائنٹمنٹ کی تصدیق کریں', ar: 'تأكيد تفاصيل الموعد' },
    },
    urgencyOptions: [
      { id: 'routine', label: { en: 'Routine Checkup / Aesthetic', ur: 'معمول کا چیک اپ / صفائی', ar: 'فحص دوري / تجميلي' } },
      { id: 'mild', label: { en: 'Mild Discomfort / Sensitivity', ur: 'ہلکی تکلیف یا ٹھنڈا گرم لگنا', ar: 'انزعاج خفيف أو حساسية' } },
      { id: 'urgent', label: { en: 'Urgent Toothache / Swelling', ur: 'شدید درد یا سوجن (فوری)', ar: 'ألم شديد أو تورم (عاجل)' } },
    ],
    modal: {
      title: { en: 'Appointment Request Ready', ur: 'اپوائنٹمنٹ کی درخواست تیار ہے', ar: 'طلب الموعد جاهز' },
      desc: {
        en: 'Please send this booking summary on WhatsApp to +92 330 4322211 so our front desk can lock in your chair time.',
        ur: 'اپنا وقت پکا کرنے کے لیے براہِ کرم نیچے دیے گئے بٹن سے یہ تفصیلات واٹس ایپ (+92 330 4322211) پر بھیجیں۔',
        ar: 'يرجى إرسال ملخص الحجز عبر واتساب إلى 923304322211+ لتثبيت موعدك فوراً.',
      },
      sendWhatsapp: { en: 'Send Appointment on WhatsApp', ur: 'واٹس ایپ پر اپوائنٹمنٹ بھیجیں', ar: 'إرسال الموعد عبر واتساب' },
      close: { en: 'Done', ur: 'بند کریں', ar: 'إغلاق' },
    },
  },
  reviewsSection: {
    kicker: { en: 'Verified Google Feedback', ur: 'گوگل پر مریضوں کے تاثرات', ar: 'تقييمات المرضى على جوجل' },
    title: { en: 'Rated 5.0 Stars Across 55 Reviews', ur: '55 ریویوز میں 5.0 اسٹار ریٹنگ', ar: 'تقييم 5.0 نجوم من 55 مراجعة' },
    scheduleTitle: { en: 'Clinic Consultation Hours', ur: 'کلینک کے اوقاتِ کار', ar: 'ساعات عمل العيادة' },
    directionsBtn: { en: 'Get Directions on Google Maps', ur: 'گوگل میپس پر راستہ دیکھیں', ar: 'احصل على الاتجاهات في خرائط جوجل' },
    closedLabel: { en: 'Closed', ur: 'بند', ar: 'مغلق' },
    emergencyNote: {
      en: 'Morning dental emergencies available via prior WhatsApp confirmation.',
      ur: 'ہنگامی صورتحال میں صبح کا وقت واٹس ایپ پر پیشگی رابطے سے دستیاب ہے۔',
      ar: 'حالات الطوارئ الصباحية متاحة عبر التنسيق المسبق على واتساب.',
    },
  },
  footer: {
    privacyLink: { en: 'Privacy Policy', ur: 'پرائیویسی پالیسی', ar: 'سياسة الخصوصية' },
    credit: {
      en: 'Dental Space · Al Rehman Garden Phase 2, Lahore · Built for patient clarity',
      ur: 'ڈینٹل اسپیس · الرحمان گارڈن فیز 2، لاہور · مریضوں کی سہولت کے لیے',
      ar: 'دنتال سبيس · الرحمن جاردن المرحلة 2، لاهور',
    },
    privacyTitle: { en: 'Patient Privacy & Clinical Confidentiality', ur: 'مریضوں کی رازداری اور پرائیویسی پالیسی', ar: 'خصوصية المريض والسرية السريرية' },
    privacyBody: {
      en: 'Dental Space treats all patient contact details, dental radiographs, clinical notes, and consultation histories as strictly confidential. Appointment requests submitted from this website are forwarded directly by you to our clinic WhatsApp (+92 330 4322211) and are never sold or shared with third-party marketers.',
      ur: 'ڈینٹل اسپیس میں مریضوں کے تمام کوائف، ایکسرے اور طبی ریکارڈ مکمل طور پر خفیہ رکھے جاتے ہیں۔ ویب سائٹ سے بک کی گئی معلومات صرف ہمارے کلینک کے واٹس ایپ نمبر (+92 330 4322211) پر بھیجی جاتی ہیں۔',
      ar: 'تتعامل عيادة دنتال سبيس مع كافة بيانات المرضى والأشعة والتاريخ الطبي بسرية تامة. تُرسل طلبات المواعيد مباشرة عبر واتساب العيادة (+92 330 4322211) ولا تتم مشاركتها مع أي طرف ثالث.',
    },
  },
};
