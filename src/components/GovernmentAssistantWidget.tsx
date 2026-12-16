import {
  ExternalLink,
  MessageSquareText,
  RotateCcw,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { t } from '../i18n/translations';
import { Language, PageId } from '../types';
import {
  ASSISTANT_STARTER_PROMPTS,
  AssistantReply,
  answerCitizenQuery,
  createAssistantWelcomeReply,
  isApprovedOfficialPortalUrl,
} from '../utils/assistantEngine';
import { detectSensitiveCitizenPii } from '../utils/security';

interface GovernmentAssistantWidgetProps {
  lang: Language;
  onNavigate: (page: PageId, targetId?: string) => void;
  hidden?: boolean;
}

type ChatMessage =
  | { id: string; role: 'user'; text: string }
  | { id: string; role: 'assistant'; reply: AssistantReply };

export function GovernmentAssistantWidget({
  lang,
  onNavigate,
  hidden = false,
}: GovernmentAssistantWidgetProps) {
  const { profile } = useAuth();
  const preferredDistrict = profile?.preferredDistrict || undefined;

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [piiWarning, setPiiWarning] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const welcome = createAssistantWelcomeReply(lang, preferredDistrict);
    return [{ id: welcome.id, role: 'assistant', reply: welcome }];
  });

  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Sync the initial welcome message if user switches language before asking questions
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === 'assistant' && prev[0].reply.matchedTopic === 'greeting') {
        const refreshed = createAssistantWelcomeReply(lang, preferredDistrict);
        return [{ id: prev[0].id, role: 'assistant', reply: refreshed }];
      }
      return prev;
    });
    setPiiWarning(null);
  }, [lang, preferredDistrict]);

  // Scroll cleanly to newest assistant response
  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  // Focus input when opened & support Escape key dismissal
  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
        window.setTimeout(() => launcherRef.current?.focus(), 10);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  if (hidden) {
    return null;
  }

  const handleClose = () => {
    setIsOpen(false);
    window.setTimeout(() => launcherRef.current?.focus(), 10);
  };

  const handleResetChat = () => {
    const fresh = createAssistantWelcomeReply(lang, preferredDistrict);
    setMessages([{ id: fresh.id, role: 'assistant', reply: fresh }]);
    setInput('');
    setPiiWarning(null);
    inputRef.current?.focus();
  };

  const submitQuery = (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    if (!trimmed) return;

    // Actively block Aadhaar, PAN, IFSC, phone numbers, bank numbers, and OTPs
    if (detectSensitiveCitizenPii(trimmed)) {
      setPiiWarning(
        lang === 'en'
          ? 'Blocked for your safety: Do NOT enter Aadhaar, PAN, phone numbers, bank/IFSC details, or OTPs.'
          : 'ಸುರಕ್ಷತಾ ಎಚ್ಚರಿಕೆ: ಆಧಾರ್, ಪ್ಯಾನ್, ಫೋನ್ ಸಂಖ್ಯೆ, ಬ್ಯಾಂಕ್/IFSC ಅಥವಾ OTP ನಮೂದಿಸಬೇಡಿ.'
      );
      return;
    }

    setPiiWarning(null);
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      text: trimmed,
    };
    const reply = answerCitizenQuery(trimmed, lang, preferredDistrict);
    const assistantMsg: ChatMessage = {
      id: reply.id,
      role: 'assistant',
      reply,
    };

    setMessages((prev) => [...prev.slice(-16), userMsg, assistantMsg]);
    setInput('');
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitQuery(input);
  };

  const handleNavigateFromChat = (page: PageId, targetId?: string) => {
    onNavigate(page, targetId);
    // On mobile screens, collapse drawer so citizen sees the target guide immediately
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      {!isOpen ? (
        <div className="relative inline-flex items-center justify-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 rounded-full bg-[#67E8F9]/25 blur-md motion-safe:animate-pulse"
          />
          <button
            ref={launcherRef}
            type="button"
            onClick={() => setIsOpen(true)}
            title={
              lang === 'en'
                ? 'ARJIMITRA Government Information Assistant'
                : 'ಅರ್ಜಿಮಿತ್ರ ಸರ್ಕಾರಿ ಮಾಹಿತಿ ಸಹಾಯಕ'
            }
            aria-label={
              lang === 'en'
                ? 'Open ARJIMITRA Government Information Assistant'
                : 'ಅರ್ಜಿಮಿತ್ರ ಸರ್ಕಾರಿ ಮಾಹಿತಿ ಸಹಾಯಕವನ್ನು ತೆರೆಯಿರಿ'
            }
            className="group relative flex h-14 w-14 sm:h-[60px] sm:w-[60px] items-center justify-center overflow-hidden rounded-full bg-[#0B1E3D]/95 backdrop-blur-md border border-white/20 ring-2 ring-[#67E8F9]/60 shadow-[0_10px_28px_rgba(11,30,61,0.45),0_0_20px_rgba(103,232,249,0.35)] transition-all duration-200 ease-out hover:scale-105 hover:ring-[#67E8F9]/90 hover:shadow-[0_12px_32px_rgba(11,30,61,0.55),0_0_28px_rgba(103,232,249,0.55)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#67E8F9] focus-visible:ring-offset-2"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/20 via-transparent to-[#0891B2]/25"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3px] rounded-full border border-[#67E8F9]/30"
            />
            <Sparkles
              className="relative h-6 w-6 sm:h-[26px] sm:w-[26px] text-[#67E8F9] drop-shadow-[0_0_8px_rgba(103,232,249,0.6)] transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            />
          </button>
        </div>
      ) : (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby="arjimitra-assistant-title"
          className="flex w-[calc(100vw-2rem)] sm:w-[400px] max-h-[min(78vh,620px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 bg-[#0B1E3D] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0891B2]/25 text-[#22D3EE]">
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2
                  id="arjimitra-assistant-title"
                  className="font-display text-sm font-bold text-white truncate"
                >
                  {lang === 'en' ? 'ARJIMITRA Info Assistant' : 'ಅರ್ಜಿಮಿತ್ರ ಮಾಹಿತಿ ಸಹಾಯಕ'}
                </h2>
                <p className="text-[11px] text-cyan-200 truncate">
                  {lang === 'en'
                    ? 'Verified Civic Guide · No History Saved'
                    : 'ದೃಢೀಕೃತ ಮಾರ್ಗದರ್ಶಿ · ಚಾಟ್ ಉಳಿಸಲಾಗುವುದಿಲ್ಲ'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleResetChat}
                title={lang === 'en' ? 'Clear chat' : 'ಚಾಟ್ ತೆರವುಗೊಳಿಸಿ'}
                aria-label={lang === 'en' ? 'Clear chat' : 'ಚಾಟ್ ತೆರವುಗೊಳಿಸಿ'}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleClose}
                title={lang === 'en' ? 'Close assistant' : 'ಸಹಾಯಕವನ್ನು ಮುಚ್ಚಿ'}
                aria-label={lang === 'en' ? 'Close assistant' : 'ಸಹಾಯಕವನ್ನು ಮುಚ್ಚಿ'}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Safety Strip */}
          <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3.5 py-2 text-[11px] text-slate-600">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0891B2]" aria-hidden="true" />
            <span className="leading-snug">
              {lang === 'en'
                ? 'Answers use verified ARJIMITRA info only. Never share Aadhaar, PAN, OTP, or bank details.'
                : 'ದೃಢೀಕೃತ ಅರ್ಜಿಮಿತ್ರ ಮಾಹಿತಿ ಮಾತ್ರ. ಆಧಾರ್, ಪ್ಯಾನ್, OTP ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.'}
            </span>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto bg-[#F8FAFC] px-3.5 py-3.5 space-y-3">
            {messages.map((msg) =>
              msg.role === 'user' ? (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#0B1E3D] px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed text-white">
                    {msg.text}
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="flex justify-start">
                  <article className="w-full max-w-[95%] rounded-2xl rounded-bl-sm border border-slate-200 bg-white p-3.5 text-slate-800 space-y-2.5">
                    <h3 className="font-display text-xs sm:text-sm font-bold text-[#0B1E3D] leading-snug">
                      {msg.reply.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {msg.reply.body}
                    </p>

                    {msg.reply.bullets.length > 0 && (
                      <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 list-disc pl-4">
                        {msg.reply.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    )}

                    {msg.reply.note && (
                      <p className="rounded-lg bg-cyan-50/70 px-2.5 py-1.5 text-[11px] leading-snug text-[#0B1E3D]">
                        {msg.reply.note}
                      </p>
                    )}

                    {(msg.reply.navActions.length > 0 || msg.reply.portalLinks.length > 0) && (
                      <div className="flex flex-wrap gap-1.5 pt-1 border-t border-slate-100">
                        {msg.reply.navActions.map((act) => (
                          <button
                            key={`${act.page}-${act.targetId ?? 'root'}`}
                            type="button"
                            onClick={() => handleNavigateFromChat(act.page, act.targetId)}
                            className="inline-flex min-h-[34px] items-center rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-[#0B1E3D] hover:bg-cyan-50 hover:text-[#0891B2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                          >
                            {act.label}
                          </button>
                        ))}
                        {msg.reply.portalLinks.map(
                          (link) =>
                            isApprovedOfficialPortalUrl(link.url) && (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-cyan-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0891B2] hover:bg-cyan-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                              >
                                <span>{link.label}</span>
                                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                              </a>
                            )
                        )}
                      </div>
                    )}
                  </article>
                </div>
              )
            )}

            {/* Quick Starter Prompts on Initial Greeting */}
            {messages.length === 1 && (
              <div className="space-y-1.5 pt-1">
                <p className="text-[11px] font-medium text-slate-500">
                  {lang === 'en' ? 'Quick citizen topics:' : 'ತ್ವರಿತ ವಿಷಯಗಳು:'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ASSISTANT_STARTER_PROMPTS.map((starter) => (
                    <button
                      key={starter.id}
                      type="button"
                      onClick={() => submitQuery(t(starter.query, lang))}
                      className="min-h-[34px] rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#0B1E3D] hover:border-[#0891B2] hover:text-[#0891B2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                    >
                      {t(starter.label, lang)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* PII Safety Block Alert */}
          {piiWarning && (
            <div
              role="alert"
              className="flex items-start gap-2 border-t border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
            >
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <span className="leading-snug">{piiWarning}</span>
            </div>
          )}

          {/* Input Form */}
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <label htmlFor="arjimitra-assistant-input" className="sr-only">
              {lang === 'en'
                ? 'Ask about Karnataka services, scholarships, exams, or districts'
                : 'ಕರ್ನಾಟಕ ಸೇವೆಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಪರೀಕ್ಷೆ ಅಥವಾ ಜಿಲ್ಲೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ'}
            </label>
            <input
              ref={inputRef}
              id="arjimitra-assistant-input"
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (piiWarning) setPiiWarning(null);
              }}
              maxLength={280}
              placeholder={
                lang === 'en'
                  ? 'Ask service, district, exam, or fix...'
                  : 'ಸೇವೆ, ಜಿಲ್ಲೆ, ಪರೀಕ್ಷೆ ಅಥವಾ ಪರಿಹಾರ ಕೇಳಿ...'
              }
              className="h-11 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-base sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0891B2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label={lang === 'en' ? 'Send question' : 'ಪ್ರಶ್ನೆ ಕಳುಹಿಸಿ'}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0891B2] text-white transition-colors hover:bg-[#0E7490] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
