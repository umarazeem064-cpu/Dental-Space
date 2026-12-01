import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  ShieldCheck,
  Star,
  Sun,
  X,
} from 'lucide-react';
import {
  CLINIC_HOURS,
  CLINIC_INFO,
  CURRENCIES,
  CurrencyCode,
  LanguageCode,
  REVIEWS,
  SMILE_CASES,
  TIME_SLOTS,
  TREATMENTS,
  TreatmentCategory,
  UI_COPY,
  formatFee,
} from './data/clinicData';
import {
  DentalSpaceMark,
  ResilientClinicImage,
  TreatmentDiagram,
} from './components/ClinicalVisuals';

interface BookingDraft {
  name: string;
  phone: string;
  treatmentId: string;
  date: string;
  timeSlot: string;
  urgencyId: 'routine' | 'mild' | 'urgent';
}

function getDefaultClinicDate(): string {
  const d = new Date();
  // If Sunday (0), advance to Monday
  if (d.getDay() === 0) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split('T')[0];
}

export default function App() {
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [preloaderFading, setPreloaderFading] = useState(false);

  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState<LanguageCode>('en');
  const [currency, setCurrency] = useState<CurrencyCode>('PKR');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('all');
  const [casePreviewStates, setCasePreviewStates] = useState<Record<string, 'before' | 'after'>>({
    'case-whitening': 'after',
    'case-aligners': 'after',
    'case-crown': 'after',
  });

  const [booking, setBooking] = useState<BookingDraft>({
    name: '',
    phone: '',
    treatmentId: TREATMENTS[0].id,
    date: getDefaultClinicDate(),
    timeSlot: TIME_SLOTS[1],
    urgencyId: 'routine',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const isRtl = lang === 'ur' || lang === 'ar';

  // Smooth fading preloader
  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setPreloaderFading(true), 360);
    const hideTimer = window.setTimeout(() => setPreloaderVisible(false), 660);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Sync language & text direction on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  const filteredTreatments = useMemo(() => {
    if (activeCategory === 'all') return TREATMENTS;
    return TREATMENTS.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const selectedTreatmentObj = useMemo(
    () => TREATMENTS.find((t) => t.id === booking.treatmentId) ?? TREATMENTS[0],
    [booking.treatmentId]
  );

  const selectedUrgencyObj = useMemo(
    () =>
      UI_COPY.bookingSection.urgencyOptions.find((u) => u.id === booking.urgencyId) ??
      UI_COPY.bookingSection.urgencyOptions[0],
    [booking.urgencyId]
  );

  const handleBookTreatmentClick = (treatmentId: string) => {
    setBooking((prev) => ({ ...prev, treatmentId }));
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = booking.name.trim();
    const cleanPhone = booking.phone.trim();
    const digitCount = cleanPhone.replace(/\D/g, '').length;

    if (cleanName.length < 2) {
      setFormError(
        lang === 'ur'
          ? 'براہِ کرم مریض کا مکمل نام درج کریں۔'
          : lang === 'ar'
          ? 'يرجى إدخال اسم المريض الكامل.'
          : 'Please enter the patient full name.'
      );
      return;
    }

    if (digitCount < 9) {
      setFormError(
        lang === 'ur'
          ? 'براہِ کرم درست فون یا واٹس ایپ نمبر درج کریں۔'
          : lang === 'ar'
          ? 'يرجى إدخال رقم هاتف أو واتساب صحيح.'
          : 'Please enter a valid phone or WhatsApp number.'
      );
      return;
    }

    if (!booking.date) {
      setFormError(
        lang === 'ur'
          ? 'براہِ کرم تاریخ منتخب کریں۔'
          : lang === 'ar'
          ? 'يرجى اختيار التاريخ المفضل.'
          : 'Please choose a preferred appointment date.'
      );
      return;
    }

    setFormError(null);
    setConfirmationOpen(true);
  };

  const whatsappBookingUrl = useMemo(() => {
    const messageLines = [
      `Hello Dental Space Lahore,`,
      `I would like to book an appointment:`,
      `• Patient Name: ${booking.name.trim() || 'Patient'}`,
      `• Phone/WhatsApp: ${booking.phone.trim()}`,
      `• Treatment: ${selectedTreatmentObj.title.en} (${formatFee(
        selectedTreatmentObj.basePricePkr,
        currency
      )}+)`,
      `• Preferred Date: ${booking.date}`,
      `• Preferred Time: ${booking.timeSlot}`,
      `• Symptoms/Urgency: ${selectedUrgencyObj.label.en}`,
    ];
    return `${CLINIC_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
      messageLines.join('\n')
    )}`;
  }, [booking, currency, selectedTreatmentObj, selectedUrgencyObj]);

  const directWhatsappUrl = `${CLINIC_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    'Hello Dental Space (Al Rehman Garden Phase 2), I would like to inquire about a dental consultation.'
  )}`;

  return (
    <div className="min-h-screen bg-[#FAFCFC] text-slate-900 dark:bg-[#0B1115] dark:text-slate-100 transition-colors duration-200">
      {/* Smooth Preloader */}
      {preloaderVisible && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAFCFC] dark:bg-[#0B1115] transition-opacity duration-300 ${
            preloaderFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <DentalSpaceMark className="w-11 h-11 mb-3" />
          <p className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            {CLINIC_INFO.name}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {CLINIC_INFO.shortArea.en}
          </p>
        </div>
      )}

      {/* Top Navigation Bar (Strict 3-Zone Contract + Compact Utility Controls) */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-[#FAFCFC]/95 dark:bg-[#0B1115]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Mark */}
          <a
            href="#home"
            className="flex items-center gap-2.5 text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 rounded-md"
          >
            <DentalSpaceMark className="w-7 h-7 shrink-0" />
            <span className="font-display text-lg font-bold tracking-tight">
              {CLINIC_INFO.name}
            </span>
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <a
              href="#home"
              className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.home[lang]}
            </a>
            <a
              href="#treatments"
              className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.treatments[lang]}
            </a>
            <a
              href="#specialists"
              className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.specialists[lang]}
            </a>
            <a
              href="#gallery"
              className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.gallery[lang]}
            </a>
            <a
              href="#reviews"
              className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.reviews[lang]}
            </a>
          </nav>

          {/* Zone 3: Global Controls (Lang / Currency / Theme) + Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <label className="sr-only" htmlFor="lang-select">
              Language
            </label>
            <div className="hidden sm:flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 h-9">
              <Globe className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0 me-1" />
              <select
                id="lang-select"
                value={lang}
                onChange={(e) => setLang(e.target.value as LanguageCode)}
                className="bg-transparent text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
                aria-label="Select Language"
              >
                <option value="en" className="bg-white dark:bg-slate-900">EN</option>
                <option value="ur" className="bg-white dark:bg-slate-900">اردو</option>
                <option value="ar" className="bg-white dark:bg-slate-900">العربية</option>
              </select>
            </div>

            <label className="sr-only" htmlFor="currency-select">
              Currency
            </label>
            <select
              id="currency-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="hidden sm:block h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 cursor-pointer"
              aria-label="Select Currency"
            >
              <option value="PKR">PKR ₨</option>
              <option value="USD">USD $</option>
              <option value="GBP">GBP £</option>
              <option value="AED">AED د.إ</option>
            </select>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="#booking"
              className="hidden md:inline-flex items-center justify-center h-9 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 px-4 text-xs font-semibold text-white dark:text-slate-950 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.bookVisit[lang]}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              className="flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 space-y-3">
            <nav className="flex flex-col space-y-2.5 text-sm font-medium text-slate-700 dark:text-slate-200">
              <a href="#home" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {UI_COPY.nav.home[lang]}
              </a>
              <a href="#treatments" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {UI_COPY.nav.treatments[lang]}
              </a>
              <a href="#specialists" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {UI_COPY.nav.specialists[lang]}
              </a>
              <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {UI_COPY.nav.gallery[lang]}
              </a>
              <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {UI_COPY.nav.reviews[lang]}
              </a>
            </nav>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as LanguageCode)}
                className="h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-xs font-medium text-slate-800 dark:text-slate-100"
                aria-label="Mobile Language"
              >
                <option value="en">English</option>
                <option value="ur">اردو (Urdu)</option>
                <option value="ar">العربية (Arabic)</option>
              </select>

              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-xs font-medium text-slate-800 dark:text-slate-100 tabular-nums"
                aria-label="Mobile Currency"
              >
                <option value="PKR">PKR ₨</option>
                <option value="USD">USD $</option>
                <option value="GBP">GBP £</option>
                <option value="AED">AED د.إ</option>
              </select>

              <a
                href="#booking"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 inline-flex items-center justify-center h-10 rounded-lg bg-teal-700 dark:bg-teal-500 px-4 text-xs font-semibold text-white dark:text-slate-950 whitespace-nowrap"
              >
                {UI_COPY.nav.bookVisit[lang]}
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Hero Content */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs sm:text-sm font-medium text-teal-700 dark:text-teal-400">
                  {UI_COPY.hero.locationLine[lang]}
                </p>

                <h1
                  className="mt-4 font-display font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance leading-[1.12]"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
                >
                  {UI_COPY.hero.headline[lang]}
                </h1>

                <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
                  {UI_COPY.hero.subheadline[lang]}
                </p>

                {/* Unboxed Google Rating Trust Line */}
                <div className="mt-6 flex flex-wrap items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <div className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="tabular-nums">{UI_COPY.hero.trustBadge[lang]}</span>
                </div>

                {/* Primary & Secondary Action Strip */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#booking"
                    className="inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 px-6 text-sm font-semibold text-white dark:text-slate-950 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                  </a>

                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-5 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{UI_COPY.hero.ctaWhatsapp[lang]}</span>
                  </a>

                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center gap-2 h-11 px-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-400 transition-colors whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{CLINIC_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Hero 16:9 Clinical Suite Image */}
            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                <ResilientClinicImage
                  src={CLINIC_INFO.heroImage}
                  alt="Modern sunlit clinical dental suite at Dental Space in Al Rehman Garden Phase 2, Lahore"
                  fallbackTitle="Dental Space · Modern Sterile Treatment Suite"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Clinic Quick-Facts Strip Directly Below Hero Split */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-b border-slate-200/90 dark:border-slate-800 py-6">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {UI_COPY.stats.ratingLabel[lang]}
              </p>
              <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {UI_COPY.stats.ratingValue[lang]}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {UI_COPY.stats.hoursLabel[lang]}
              </p>
              <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {UI_COPY.stats.hoursValue[lang]}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {UI_COPY.stats.locationLabel[lang]}
              </p>
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 font-display text-base font-semibold text-slate-900 dark:text-slate-100 hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
              >
                <span>{UI_COPY.stats.locationValue[lang]}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" />
              </a>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {UI_COPY.stats.directLabel[lang]}
              </p>
              <a
                href={CLINIC_INFO.phoneHref}
                className="mt-1 inline-block font-display text-base font-semibold text-teal-700 dark:text-teal-400 hover:underline tabular-nums"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </section>

        {/* Dental Treatments & Services Menu */}
        <section id="treatments" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                {UI_COPY.treatmentsSection.kicker[lang]}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
                {UI_COPY.treatmentsSection.title[lang]}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {UI_COPY.treatmentsSection.subtitle[lang]}
              </p>
            </div>

            {/* Interactive Segmented Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter dental treatments"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            >
              {(
                [
                  'all',
                  'preventive',
                  'cosmetic',
                  'orthodontics',
                  'restorative',
                  'surgical',
                ] as TreatmentCategory[]
              ).map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-slate-800 text-teal-800 dark:text-teal-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {UI_COPY.treatmentsSection.categories[cat][lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Treatment Cards Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTreatments.map((treatment) => (
              <article
                key={treatment.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121A21] transition-colors"
              >
                {/* Unique Visual Slot: either unique .jpg or bespoke clinical SVG */}
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                  {treatment.imageUrl ? (
                    <ResilientClinicImage
                      src={treatment.imageUrl}
                      alt={treatment.title[lang]}
                      fallbackTitle={treatment.title[lang]}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <TreatmentDiagram type={treatment.visualType ?? 'scaling'} />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Zero-Pill Metadata Line */}
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span>{UI_COPY.treatmentsSection.categories[treatment.category][lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{treatment.duration[lang]}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                      {treatment.title[lang]}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {treatment.description[lang]}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {treatment.clinicalNote[lang]}
                      </span>
                      <div className="text-end shrink-0">
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 me-1">
                          {UI_COPY.treatmentsSection.startingFrom[lang]}
                        </span>
                        <span className="font-display text-base font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                          {formatFee(treatment.basePricePkr, currency)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleBookTreatmentClick(treatment.id)}
                      className="mt-4 w-full h-10 rounded-xl border border-teal-700/20 dark:border-teal-400/25 bg-teal-50/70 hover:bg-teal-700 dark:bg-teal-950/40 dark:hover:bg-teal-500 text-teal-800 hover:text-white dark:text-teal-300 dark:hover:text-slate-950 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {UI_COPY.treatmentsSection.bookBtn[lang]}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Meet Our Dental Specialists & Sterilization Standards */}
        <section
          id="specialists"
          className="border-t border-b border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0F161B]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left: Unique Sterilization Suite .jpg + Specialist Credential Panel */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 aspect-[4/3] bg-slate-100 dark:bg-slate-900">
                  <ResilientClinicImage
                    src={CLINIC_INFO.sterilizationImage}
                    alt="Dental Space Class-B autoclave sterilization bay with individually sealed sterile instrument pouches"
                    fallbackTitle="100% Class-B Autoclave Sterilization"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#FAFCFC] dark:bg-[#121A21] p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                        {UI_COPY.specialistsSection.doctorCreds[lang]}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                        {UI_COPY.specialistsSection.doctorTitle[lang]}
                      </h3>
                    </div>
                    <ShieldCheck className="w-6 h-6 text-teal-700 dark:text-teal-400 shrink-0" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {UI_COPY.specialistsSection.doctorBio[lang]}
                  </p>
                </div>
              </div>

              {/* Right: Clinical Safety & Infection Control Standards */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                  {UI_COPY.specialistsSection.kicker[lang]}
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
                  {UI_COPY.specialistsSection.title[lang]}
                </h2>

                <div className="mt-8 divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
                  {UI_COPY.specialistsSection.pillars.map((pillar, idx) => (
                    <div key={idx} className="py-6 flex items-start gap-4">
                      <span className="font-display text-sm font-bold text-teal-700 dark:text-teal-400 tabular-nums pt-0.5">
                        0{idx + 1}.
                      </span>
                      <div>
                        <h3 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
                          {pillar.title[lang]}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {pillar.desc[lang]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Smile Gallery & Clinical Case Pathways */}
        <section id="gallery" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              {UI_COPY.gallerySection.kicker[lang]}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
              {UI_COPY.gallerySection.title[lang]}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {UI_COPY.gallerySection.subtitle[lang]}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SMILE_CASES.map((item) => {
              const mode = casePreviewStates[item.id] ?? 'after';
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121A21] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{item.procedure[lang]}</span>
                      <span className="tabular-nums">{item.sessions[lang]}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                      {item.title[lang]}
                    </h3>

                    {/* Interactive Clinical Arch / Shade Comparator */}
                    <div className="mt-5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                          {mode === 'before'
                            ? UI_COPY.gallerySection.beforeLabel[lang]
                            : UI_COPY.gallerySection.afterLabel[lang]}
                        </span>
                        <span className="text-xs font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                          {mode === 'before' ? item.shadeStart : item.shadeEnd}
                        </span>
                      </div>

                      <svg viewBox="0 0 240 72" className="w-full h-16" aria-hidden="true">
                        {[-3, -2, -1, 0, 1, 2, 3].map((offset, idx) => {
                          const x = 120 + offset * 26;
                          const rotate =
                            mode === 'before' && item.visualMode === 'aligners'
                              ? (idx % 2 === 0 ? -9 : 11)
                              : 0;
                          const fillClass =
                            mode === 'before' && item.visualMode === 'whitening'
                              ? 'fill-[#EAE0C8] stroke-[#B8A98A] dark:fill-[#5E543D] dark:stroke-[#8E8164]'
                              : mode === 'before' && item.visualMode === 'crown' && idx === 4
                              ? 'fill-amber-100 stroke-amber-600 dark:fill-amber-950/60 dark:stroke-amber-400'
                              : 'fill-white stroke-teal-700/60 dark:fill-slate-100 dark:stroke-teal-400';

                          return (
                            <g
                              key={idx}
                              transform={`translate(${x}, 36) rotate(${rotate})`}
                            >
                              <rect
                                x="-10"
                                y="-18"
                                width="20"
                                height="34"
                                rx="6"
                                className={`transition-all duration-200 ${fillClass}`}
                                strokeWidth="1.6"
                              />
                            </g>
                          );
                        })}
                      </svg>

                      <div className="mt-3 flex rounded-lg bg-slate-200/70 dark:bg-slate-800 p-1">
                        <button
                          type="button"
                          onClick={() =>
                            setCasePreviewStates((prev) => ({ ...prev, [item.id]: 'before' }))
                          }
                          className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                            mode === 'before'
                              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {UI_COPY.gallerySection.beforeLabel[lang]}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setCasePreviewStates((prev) => ({ ...prev, [item.id]: 'after' }))
                          }
                          className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                            mode === 'after'
                              ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-xs'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {UI_COPY.gallerySection.afterLabel[lang]}
                        </button>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {mode === 'before'
                        ? item.beforeSummary[lang]
                        : item.afterSummary[lang]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Appointment Booking & WhatsApp Confirmation */}
        <section
          id="booking"
          className="border-t border-b border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0F161B]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Booking Guidance Column */}
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                  {UI_COPY.bookingSection.kicker[lang]}
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
                  {UI_COPY.bookingSection.title[lang]}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {UI_COPY.bookingSection.subtitle[lang]}
                </p>

                <div className="mt-8 space-y-4 border-t border-slate-200 dark:border-slate-800 pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-1" />
                    <span className="text-slate-700 dark:text-slate-300">
                      {CLINIC_INFO.address[lang]}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="font-semibold text-slate-900 dark:text-slate-100 hover:text-teal-700 dark:hover:text-teal-400 tabular-nums"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300 tabular-nums">
                      {UI_COPY.stats.hoursValue[lang]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Validated Appointment Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleBookingSubmit}
                  noValidate
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#FAFCFC] dark:bg-[#121A21] p-6 sm:p-8 space-y-5"
                >
                  {formError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/50 px-4 py-3 text-xs sm:text-sm font-medium text-rose-800 dark:text-rose-200"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        {UI_COPY.bookingSection.fields.name[lang]}
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        required
                        value={booking.name}
                        onChange={(e) =>
                          setBooking((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder={UI_COPY.bookingSection.fields.namePlaceholder[lang]}
                        className="w-full h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="patient-phone"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        {UI_COPY.bookingSection.fields.phone[lang]}
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        required
                        value={booking.phone}
                        onChange={(e) =>
                          setBooking((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder={UI_COPY.bookingSection.fields.phonePlaceholder[lang]}
                        className="w-full h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 tabular-nums focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="patient-treatment"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      {UI_COPY.bookingSection.fields.treatment[lang]}
                    </label>
                    <select
                      id="patient-treatment"
                      value={booking.treatmentId}
                      onChange={(e) =>
                        setBooking((prev) => ({ ...prev, treatmentId: e.target.value }))
                      }
                      className="w-full h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 text-sm text-slate-900 dark:text-slate-100 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    >
                      {TREATMENTS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.title[lang]} ({UI_COPY.treatmentsSection.startingFrom[lang]}{' '}
                          {formatFee(t.basePricePkr, currency)})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="patient-date"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        {UI_COPY.bookingSection.fields.date[lang]}
                      </label>
                      <input
                        id="patient-date"
                        type="date"
                        required
                        min={getDefaultClinicDate()}
                        value={booking.date}
                        onChange={(e) =>
                          setBooking((prev) => ({ ...prev, date: e.target.value }))
                        }
                        className="w-full h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 text-sm text-slate-900 dark:text-slate-100 tabular-nums focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="patient-time"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        {UI_COPY.bookingSection.fields.timeSlot[lang]}
                      </label>
                      <select
                        id="patient-time"
                        value={booking.timeSlot}
                        onChange={(e) =>
                          setBooking((prev) => ({ ...prev, timeSlot: e.target.value }))
                        }
                        className="w-full h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 text-sm text-slate-900 dark:text-slate-100 tabular-nums focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                      {UI_COPY.bookingSection.fields.urgency[lang]}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {UI_COPY.bookingSection.urgencyOptions.map((opt) => {
                        const selected = booking.urgencyId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setBooking((prev) => ({
                                ...prev,
                                urgencyId: opt.id as BookingDraft['urgencyId'],
                              }))
                            }
                            className={`px-3 py-2.5 rounded-xl border text-xs font-medium text-start transition-colors cursor-pointer ${
                              selected
                                ? 'border-teal-700 bg-teal-50 text-teal-900 dark:border-teal-400 dark:bg-teal-950/50 dark:text-teal-200'
                                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                            }`}
                          >
                            {opt.label[lang]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full h-12 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-sm font-semibold text-white dark:text-slate-950 transition-colors cursor-pointer"
                    >
                      {UI_COPY.bookingSection.fields.submit[lang]}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Verified Google Reviews, Clinic Timings & Embedded Map */}
        <section id="reviews" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                {UI_COPY.reviewsSection.kicker[lang]}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
                {UI_COPY.reviewsSection.title[lang]}
              </h2>
            </div>

            <a
              href={CLINIC_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
            >
              <span>Google Maps (5.0★ · {CLINIC_INFO.reviewCount})</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Reviews Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((rev) => (
              <blockquote
                key={rev.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121A21] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {rev.date[lang]}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    “{rev.quote[lang]}”
                  </p>
                </div>

                <footer className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-700/10 dark:bg-teal-400/15 text-xs font-bold text-teal-800 dark:text-teal-300 shrink-0"
                  >
                    {rev.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {rev.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {rev.treatment[lang]}
                    </p>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Schedule Table + Embedded Interactive Google Map */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Clinic Schedule Card */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121A21] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                  {UI_COPY.reviewsSection.scheduleTitle[lang]}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {CLINIC_INFO.address[lang]}
                </p>

                <div className="mt-6 divide-y divide-slate-100 dark:divide-slate-800">
                  {CLINIC_HOURS.map((row, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-3 text-sm"
                    >
                      <span className="font-medium text-slate-700 dark:text-slate-200">
                        {row.day[lang]}
                      </span>
                      <span
                        className={`tabular-nums font-medium ${
                          row.open
                            ? 'text-slate-900 dark:text-slate-100'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {row.open ? row.hours : UI_COPY.reviewsSection.closedLabel[lang]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {UI_COPY.reviewsSection.emergencyNote[lang]}
                </p>
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-xs sm:text-sm font-semibold text-white dark:text-slate-950 transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>{UI_COPY.reviewsSection.directionsBtn[lang]}</span>
                </a>
              </div>
            </div>

            {/* Embedded Interactive Google Map */}
            <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 min-h-[360px] flex flex-col">
              <iframe
                title="Dental Space Location on Google Maps — Al Rehman Garden Phase 2, Lahore"
                src={CLINIC_INFO.mapsEmbedUrl}
                className="w-full flex-1 min-h-[360px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Clinical Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1115]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5">
                <DentalSpaceMark className="w-6 h-6" />
                <span className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {CLINIC_INFO.name}
                </span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
                {CLINIC_INFO.address[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-medium">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-400 tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 underline underline-offset-4 cursor-pointer"
              >
                {UI_COPY.footer.privacyLink[lang]}
              </button>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <p>© {new Date().getFullYear()} Dental Space Lahore.</p>
            <p>{UI_COPY.footer.credit[lang]}</p>
          </div>
        </div>
      </footer>

      {/* Booking Confirmation Modal */}
      {confirmationOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121A21] p-6 sm:p-7 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-7 h-7 text-teal-700 dark:text-teal-400 shrink-0" />
                <h3
                  id="confirm-modal-title"
                  className="font-display text-lg font-bold text-slate-900 dark:text-slate-50"
                >
                  {UI_COPY.bookingSection.modal.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setConfirmationOpen(false)}
                aria-label="Close confirmation modal"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {UI_COPY.bookingSection.modal.desc[lang]}
            </p>

            <div className="mt-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 text-xs sm:text-sm space-y-2">
              <div className="flex justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">
                  {UI_COPY.bookingSection.fields.name[lang]}
                </span>
                <span className="font-semibold text-slate-900 dark:text-slate-100 text-end">
                  {booking.name}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">
                  {UI_COPY.bookingSection.fields.phone[lang]}
                </span>
                <span className="font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  {booking.phone}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">
                  {UI_COPY.bookingSection.fields.treatment[lang]}
                </span>
                <span className="font-semibold text-slate-900 dark:text-slate-100 text-end">
                  {selectedTreatmentObj.title[lang]}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">
                  {UI_COPY.bookingSection.fields.date[lang]}
                </span>
                <span className="font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  {booking.date} · {booking.timeSlot}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">
                  {UI_COPY.bookingSection.fields.urgency[lang]}
                </span>
                <span className="font-semibold text-teal-700 dark:text-teal-400 text-end">
                  {selectedUrgencyObj.label[lang]}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{UI_COPY.bookingSection.modal.sendWhatsapp[lang]}</span>
              </a>
              <button
                type="button"
                onClick={() => setConfirmationOpen(false)}
                className="h-11 rounded-xl border border-slate-300 dark:border-slate-700 px-5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                {UI_COPY.bookingSection.modal.close[lang]}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121A21] p-6 sm:p-7 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <h3
                id="privacy-modal-title"
                className="font-display text-lg font-bold text-slate-900 dark:text-slate-50"
              >
                {UI_COPY.footer.privacyTitle[lang]}
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {UI_COPY.footer.privacyBody[lang]}
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="h-10 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 px-5 text-xs font-semibold text-white dark:text-slate-950 cursor-pointer"
              >
                {UI_COPY.bookingSection.modal.close[lang]}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
