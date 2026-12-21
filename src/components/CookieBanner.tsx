import { RouteView } from '../lib/router';

export type CookieChoice = 'accepted' | 'declined';

export interface CookieConsentRecord {
  choice: CookieChoice;
  updatedAt: string;
}

export const COOKIE_CONSENT_KEY = 'llms_txt_cookie_consent_v1';

export function readCookieConsent(): CookieConsentRecord | null {
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentRecord>;
    if (parsed.choice === 'accepted' || parsed.choice === 'declined') {
      return {
        choice: parsed.choice,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
      };
    }
  } catch {
    // Ignore storage read restrictions
  }
  return null;
}

export function saveCookieConsent(choice: CookieChoice): CookieConsentRecord {
  const record: CookieConsentRecord = {
    choice,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage write restrictions
  }
  return record;
}

interface CookieBannerProps {
  visible: boolean;
  currentChoice: CookieChoice | null;
  onDecision: (choice: CookieChoice) => void;
  onNavigate: (route: RouteView) => void;
}

export function CookieBanner({
  visible,
  currentChoice,
  onDecision,
  onNavigate,
}: CookieBannerProps) {
  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-[440px] z-40 animate-banner-rise"
    >
      <div className="bg-white border border-[#E2E6EC] rounded-2xl shadow-[0_12px_40px_-12px_rgba(11,15,25,0.16)] p-5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-sm font-semibold text-[#0B0F19]">Cookie preferences</h2>
          {currentChoice && (
            <span className="text-xs text-[#64748B] whitespace-nowrap">
              Current: {currentChoice === 'accepted' ? 'Accepted' : 'Declined'}
            </span>
          )}
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
          This site saves your tool draft and consent choice in browser storage. If advertising is
          enabled in the future, cookies may also be used by Google AdSense to serve relevant ads.
          Read our{' '}
          <button
            type="button"
            onClick={() => onNavigate({ page: 'privacy' })}
            className="text-[#1D4ED8] hover:underline font-medium cursor-pointer"
          >
            Privacy Policy
          </button>
          .
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onDecision('declined')}
            className="px-4 py-2.5 text-xs font-medium text-[#0B0F19] bg-white border border-[#CBD5E1] hover:border-[#94A3B8] hover:bg-[#F8FAFC] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => onDecision('accepted')}
            className="px-4 py-2.5 text-xs font-medium text-white bg-[#0B0F19] hover:bg-[#1E293B] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
