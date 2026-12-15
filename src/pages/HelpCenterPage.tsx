import { CheckCircle2, ChevronDown, ChevronUp, Phone, Search, ShieldAlert } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { HELP_FAQS, OFFICIAL_HELPLINES } from '../data/helpFaqs';
import { UI_TEXT, t } from '../i18n/translations';
import { Language } from '../types';
import { detectSensitiveCitizenPii } from '../utils/security';

interface HelpCenterPageProps {
  lang: Language;
}

export function HelpCenterPage({ lang }: HelpCenterPageProps) {
  const [search, setSearch] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>(HELP_FAQS[0].id);

  // Safe local guidance request form (validates against accidental Aadhaar/PAN input!)
  const [topic, setTopic] = useState('certificates');
  const [district, setDistrict] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return HELP_FAQS;
    return HELP_FAQS.filter(
      (f) =>
        f.question.en.toLowerCase().includes(q) ||
        f.question.kn.toLowerCase().includes(q) ||
        f.answer.en.toLowerCase().includes(q)
    );
  }, [search]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmed = message.trim();
    if (trimmed.length < 10) {
      setFormError(
        lang === 'en'
          ? 'Please describe your general question (at least 10 characters) without any personal IDs.'
          : 'ದಯವಿಟ್ಟು ವೈಯಕ್ತಿಕ ಗುರುತಿನ ಸಂಖ್ಯೆಗಳಿಲ್ಲದೆ ಕನಿಷ್ಠ 10 ಅಕ್ಷರಗಳ ಪ್ರಶ್ನೆಯನ್ನು ಬರೆಯಿರಿ.'
      );
      return;
    }

    // Actively block Aadhaar, PAN, OTP, bank/IFSC, or phone number patterns across fields
    if (detectSensitiveCitizenPii(trimmed) || detectSensitiveCitizenPii(district.trim())) {
      setFormError(
        lang === 'en'
          ? 'Safety block: Do NOT enter Aadhaar, PAN, phone numbers, bank/IFSC, or OTPs here. Remove sensitive numbers before continuing.'
          : 'ಸುರಕ್ಷತಾ ಎಚ್ಚರಿಕೆ: ಇಲ್ಲಿ ಆಧಾರ್, ಪ್ಯಾನ್, ಫೋನ್ ಸಂಖ್ಯೆ, ಬ್ಯಾಂಕ್/IFSC ಅಥವಾ OTP ನಮೂದಿಸಬೇಡಿ. ದಯವಿಟ್ಟು ಅವುಗಳನ್ನು ಅಳಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
      );
      return;
    }

    setSubmitted(true);
    setMessage('');
    setDistrict('');
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D]">
          {t(UI_TEXT.nav.help, lang)}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl">
          {t(
            {
              en: 'Frequently asked questions about Karnataka certificates, Sakala timelines, official toll-free helplines, and safe guidance inquiries.',
              kn: 'ಕರ್ನಾಟಕ ಪ್ರಮಾಣಪತ್ರಗಳು, ಸಕಾಲ ಕಾಲಮಿತಿ, ಅಧಿಕೃತ ಸಹಾಯವಾಣಿಗಳು ಮತ್ತು ಸುರಕ್ಷಿತ ಮಾರ್ಗದರ್ಶನ ಪ್ರಶ್ನೋತ್ತರಗಳು.',
            },
            lang
          )}
        </p>
      </div>

      <DisclaimerBanner lang={lang} />

      {/* Official Helplines Table */}
      <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="flex items-center gap-2.5 border-b border-slate-200 px-4 sm:px-5 py-4">
          <Phone className="h-5 w-5 shrink-0 text-[#0891B2]" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
            {lang === 'en' ? 'Official Karnataka Citizen Helplines' : 'ಕರ್ನಾಟಕ ಅಧಿಕೃತ ನಾಗರಿಕ ಸಹಾಯವಾಣಿಗಳು'}
          </h2>
        </div>

        <div className="divide-y divide-slate-100">
          {OFFICIAL_HELPLINES.map((line, i) => (
            <div
              key={i}
              className="flex flex-col gap-1 px-4 sm:px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0B1E3D]">{t(line.name, lang)}</p>
                <p className="text-xs text-slate-500">{t(line.hours, lang)}</p>
              </div>
              <a
                href={`tel:${line.number.replace(/[^0-9+]/g, '')}`}
                className="inline-flex min-h-[40px] w-fit items-center font-mono text-sm font-semibold text-[#0891B2] hover:text-[#0E7490] tabular-nums break-words"
              >
                {line.number}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Searchable FAQs */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-xl font-bold text-[#0B1E3D]">
            {lang === 'en' ? 'Frequently Asked Questions' : 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೋತ್ತರಗಳು'}
          </h2>
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === 'en' ? 'Search FAQs...' : 'ಪ್ರಶ್ನೆಗಳನ್ನು ಹುಡುಕಿ...'}
              className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-4 text-base sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
            />
          </div>
        </div>

        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div key={faq.id} className="rounded-xl border border-slate-200 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-[48px] w-full items-center justify-between gap-4 px-4 sm:px-5 py-3.5 sm:py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded-xl"
                >
                  <span className="text-sm font-semibold text-[#0B1E3D] min-w-0 break-words">
                    {t(faq.question, lang)}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-4 sm:px-5 py-4 text-sm leading-relaxed text-slate-600">
                    {t(faq.answer, lang)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Safe Feedback / Suggest a Rejection Guide Form */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
            {lang === 'en' ? 'Suggest a Missing Rejection Remark or Correction Guide' : 'ಹೊಸ ತಿರಸ್ಕಾರ ಕಾರಣ ಅಥವಾ ಮಾರ್ಗದರ್ಶಿ ಸೂಚಿಸಿ'}
          </h2>
          <p className="text-xs text-slate-600">
            {lang === 'en'
              ? 'Help improve ARJIMITRA for Karnataka citizens. Strictly do NOT enter Aadhaar, PAN, phone numbers, passwords, OTPs, or bank details.'
              : 'ಕರ್ನಾಟಕ ನಾಗರಿಕರಿಗೆ ಅರ್ಜಿಮಿತ್ರವನ್ನು (ARJIMITRA) ಸುಧಾರಿಸಲು ಸಹಾಯ ಮಾಡಿ. ದಯವಿಟ್ಟು ಆಧಾರ್, ಪ್ಯಾನ್, ಫೋನ್ ಸಂಖ್ಯೆ, ಪಾಸ್‌ವರ್ಡ್, OTP ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ನಮೂದಿಸಬೇಡಿ.'}
          </p>
        </div>

        {submitted ? (
          <div className="rounded-lg border border-cyan-200 bg-cyan-50/70 p-4 flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#0891B2] shrink-0" aria-hidden="true" />
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#0B1E3D]">
                {lang === 'en'
                  ? 'Thank you! Your non-personal guidance suggestion has been noted locally.'
                  : 'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಸಲಹೆಯನ್ನು ಸ್ಥಳೀಯವಾಗಿ ದಾಖಲಿಸಲಾಗಿದೆ.'}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold text-[#0891B2] hover:underline"
              >
                {lang === 'en' ? 'Submit another suggestion' : 'ಮತ್ತೊಂದು ಸಲಹೆ ನೀಡಿ'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="help-topic" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {lang === 'en' ? 'Service Category' : 'ಸೇವಾ ವಿಭಾಗ'}
                </label>
                <select
                  id="help-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-base sm:text-sm text-[#0F172A] focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                >
                  <option value="certificates">{lang === 'en' ? 'Certificates (Income/Caste/Domicile)' : 'ಪ್ರಮಾಣಪತ್ರಗಳು'}</option>
                  <option value="scholarships">{lang === 'en' ? 'Scholarships (SSP / NSP)' : 'ವಿದ್ಯಾರ್ಥಿವೇತನ'}</option>
                  <option value="property">{lang === 'en' ? 'Property (e-Khata / Bhoomi)' : 'ಆಸ್ತಿ / ಭೂಮಿ'}</option>
                  <option value="exams">{lang === 'en' ? 'Exams (KPSC / KEA / SSC)' : 'ಪರೀಕ್ಷೆಗಳು'}</option>
                </select>
              </div>
              <div>
                <label htmlFor="help-district" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {lang === 'en' ? 'District (Optional)' : 'ಜಿಲ್ಲೆ (ಐಚ್ಛಿಕ)'}
                </label>
                <input
                  id="help-district"
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  maxLength={60}
                  placeholder={lang === 'en' ? 'e.g., Mysuru, Belagavi' : 'ಉದಾ: ಮೈಸೂರು, ಬೆಳಗಾವಿ'}
                  className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-base sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label htmlFor="help-msg" className="block text-xs font-semibold text-slate-700">
                  {lang === 'en' ? 'General Rejection Remark or Question (No Personal IDs)' : 'ಸಾಮಾನ್ಯ ತಿರಸ್ಕಾರ ಷರಾ ಅಥವಾ ಪ್ರಶ್ನೆ (ವೈಯಕ್ತಿಕ ಸಂಖ್ಯೆ ಬೇಡ)'}
                </label>
                <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                  {message.length}/600
                </span>
              </div>
              <textarea
                id="help-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={600}
                placeholder={
                  lang === 'en'
                    ? 'Example: What documents are needed if my BBMP e-Khata draft shows wrong built-up area?'
                    : 'ಉದಾ: ಬಿಬಿಎಂಪಿ ಇ-ಖಾತಾ ಕರಡಿನಲ್ಲಿ ಅಳತೆ ತಪ್ಪಾಗಿದ್ದರೆ ಯಾವ ದಾಖಲೆ ಬೇಕು?'
                }
                className="w-full rounded-lg border border-slate-200 bg-white p-3 text-base sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
              />
            </div>

            {formError && (
              <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-lg bg-[#0891B2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E7490] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
            >
              {lang === 'en' ? 'Submit Guidance Suggestion' : 'ಸಲಹೆ ಸಲ್ಲಿಸಿ'}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
