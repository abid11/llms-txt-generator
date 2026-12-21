import { CookieChoice } from './CookieBanner';
import { RouteView } from '../lib/router';

interface PrivacyPageProps {
  cookieChoice: CookieChoice | null;
  onOpenCookieBanner: () => void;
  onNavigate: (route: RouteView) => void;
}

const CONTACT_EMAIL = 'm.huzaifa1abid@gmail.com';

export function PrivacyPage({
  cookieChoice,
  onOpenCookieBanner,
  onNavigate,
}: PrivacyPageProps) {
  return (
    <div className="bg-white">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-24 sm:pb-32">
        <header className="animate-fade-up">
          <p className="text-xs font-medium text-[#1D4ED8] tracking-wide mb-4">Legal</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-[#64748B]">Last updated: December 21, 2026</p>
          <p className="mt-6 text-[16px] leading-relaxed text-[#475569]">
            This Privacy Policy explains how llms.txt Generator &amp; Validator handles information
            when you use our free online tool, browse our guides, or contact us. We aim to keep
            every statement plain, specific, and easy to verify.
          </p>
        </header>

        <div className="mt-14 pt-10 border-t border-[#E5E7EB] space-y-12 text-[15.5px] leading-[1.78] text-[#334155]">
          <section aria-labelledby="pp-local">
            <h2
              id="pp-local"
              className="font-display text-2xl font-bold text-[#0B0F19] tracking-tight mb-3"
            >
              1. Information you enter into the generator
            </h2>
            <p>
              The llms.txt generator, bulk URL parser, importer, and validator run entirely inside
              your own web browser using client-side JavaScript. Your website names, summaries,
              descriptions, URLs, and uploaded files are <strong>not transmitted to or stored on
              any backend server</strong> operated by us.
            </p>
            <p className="mt-3">
              To prevent accidental loss of work when you refresh a tab, your current draft is saved
              locally in your browser&apos;s <span className="font-mono text-sm text-[#0B0F19]">localStorage</span>.
              You can erase this draft at any time by clicking <strong>Clear</strong> inside the
              tool or clearing site data in your browser settings.
            </p>
          </section>

          <section aria-labelledby="pp-cookies">
            <h2
              id="pp-cookies"
              className="font-display text-2xl font-bold text-[#0B0F19] tracking-tight mb-3"
            >
              2. Cookies and local storage
            </h2>
            <p>
              Cookies are small text files placed on your device by websites you visit. We use
              minimal browser storage strictly to support essential preferences:
            </p>
            <ul className="mt-3 space-y-2.5 pl-5 list-disc marker:text-[#1D4ED8] text-[15px]">
              <li>
                <strong>Consent preference storage:</strong> remembers whether you selected{' '}
                <em>Accept</em> or <em>Decline</em> on our cookie banner so you are not asked on
                every visit.
              </li>
              <li>
                <strong>Tool draft storage:</strong> retains your current <span className="font-mono text-sm text-[#0B0F19]">llms.txt</span>{' '}
                fields locally so your edits stay intact between refreshes.
              </li>
            </ul>

            <div className="mt-5 p-5 rounded-xl bg-[#FAFAFB] border border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm">
                <p className="font-semibold text-[#0B0F19]">Your current cookie choice</p>
                <p className="text-[#475569] mt-0.5">
                  {cookieChoice === 'accepted'
                    ? 'Accepted — you have allowed optional advertising cookies if enabled.'
                    : cookieChoice === 'declined'
                      ? 'Declined — non-essential cookies are disabled.'
                      : 'No preference saved yet.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenCookieBanner}
                className="px-4 py-2 text-xs font-medium text-[#0B0F19] bg-white border border-[#CBD5E1] hover:border-[#94A3B8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Update preferences
              </button>
            </div>
          </section>

          <section aria-labelledby="pp-adsense">
            <h2
              id="pp-adsense"
              className="font-display text-2xl font-bold text-[#0B0F19] tracking-tight mb-3"
            >
              3. Google AdSense and third-party advertising cookies
            </h2>
            <p>
              To keep this utility free without requiring subscriptions or logins, this website may
              display advertisements served through Google AdSense or other third-party advertising
              networks. <em>Please note:</em> no live ad scripts or publisher codes are currently
              active on this page. When advertising is enabled, the following practices apply:
            </p>
            <ul className="mt-3 space-y-2.5 pl-5 list-disc marker:text-[#1D4ED8] text-[15px]">
              <li>
                Third-party vendors, including Google, use cookies (such as the DoubleClick or
                Google advertising cookies) to serve ads based on a visitor&apos;s prior visits to
                this website or other websites on the internet.
              </li>
              <li>
                Google&apos;s use of advertising cookies enables it and its partners to serve ads to
                users based on their visits to this site and/or other sites across the web.
              </li>
              <li>
                We do not control cookies set directly by third-party advertising partners; those
                providers govern their own data collection under their respective privacy policies.
              </li>
            </ul>
          </section>

          <section aria-labelledby="pp-optout">
            <h2
              id="pp-optout"
              className="font-display text-2xl font-bold text-[#0B0F19] tracking-tight mb-3"
            >
              4. Opting out of personalized advertising
            </h2>
            <p>
              You can opt out of personalized advertising at any time using the official controls
              below:
            </p>
            <ul className="mt-3 space-y-2.5 pl-5 list-disc marker:text-[#1D4ED8] text-[15px]">
              <li>
                Visit{' '}
                <a
                  href="https://adssettings.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1D4ED8] hover:underline font-medium"
                >
                  Google Ads Settings
                </a>{' '}
                to turn off personalized ads across Google services and partner sites.
              </li>
              <li>
                Visit{' '}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1D4ED8] hover:underline font-medium"
                >
                  YourAdChoices (aboutads.info)
                </a>{' '}
                to opt out of interest-based advertising from participating third-party vendors.
              </li>
              <li>
                Learn more about how Google manages data in ad products via{' '}
                <a
                  href="https://policies.google.com/technologies/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1D4ED8] hover:underline font-medium"
                >
                  Google&apos;s Advertising Privacy &amp; Terms
                </a>
                .
              </li>
              <li>
                You can also block or delete cookies directly in your web browser settings. Doing
                so will not prevent you from generating or validating <span className="font-mono text-sm text-[#0B0F19]">llms.txt</span>{' '}
                files on this site.
              </li>
            </ul>
          </section>

          <section aria-labelledby="pp-logs">
            <h2
              id="pp-logs"
              className="font-display text-2xl font-bold text-[#0B0F19] tracking-tight mb-3"
            >
              5. Hosting logs and external links
            </h2>
            <p>
              Like most websites, our static hosting provider may record standard HTTP request
              metadata (such as IP address, browser type, referring page, and timestamp) strictly
              for security, uptime monitoring, and abuse prevention.
            </p>
            <p className="mt-3">
              Our blog articles and tool preview may link to external websites you choose to visit
              or enter yourself. We are not responsible for the privacy practices or content of
              third-party websites.
            </p>
          </section>

          <section aria-labelledby="pp-children">
            <h2
              id="pp-children"
              className="font-display text-2xl font-bold text-[#0B0F19] tracking-tight mb-3"
            >
              6. Children&apos;s privacy
            </h2>
            <p>
              This website is intended for general audiences and website operators. We do not
              knowingly collect personally identifiable information from children under the age of
              13. If you believe a child has contacted us with personal information, please email us
              so we can remove that correspondence promptly.
            </p>
          </section>

          <section aria-labelledby="pp-changes">
            <h2
              id="pp-changes"
              className="font-display text-2xl font-bold text-[#0B0F19] tracking-tight mb-3"
            >
              7. Changes to this policy and contact details
            </h2>
            <p>
              We may revise this Privacy Policy whenever our features, legal obligations, or
              advertising practices change. Updates take effect when published on this page with an
              updated revision date.
            </p>
            <p className="mt-3">
              If you have any questions about this Privacy Policy, email{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#1D4ED8] hover:underline font-medium"
              >
                {CONTACT_EMAIL}
              </a>{' '}
              or visit our{' '}
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="text-[#1D4ED8] hover:underline font-medium cursor-pointer"
              >
                Contact page
              </button>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
