import { FormEvent, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';

const CONTACT_EMAIL = 'm.huzaifa1abid@gmail.com';

const TOPICS = [
  'Feature suggestion',
  'Bug report or validation question',
  'Blog correction or pitch',
  'Privacy or legal inquiry',
  'General question',
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [messageCopied, setMessageCopied] = useState(false);

  const formattedSubject = `[llms.txt] ${topic}${name.trim() ? ` — ${name.trim()}` : ''}`;
  const formattedBody = [
    `Name: ${name.trim() || 'Not provided'}`,
    `Reply email: ${email.trim() || 'Not provided'}`,
    `Topic: ${topic}`,
    '',
    message.trim(),
  ].join('\n');

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    formattedSubject
  )}&body=${encodeURIComponent(formattedBody)}`;

  const copyText = async (text: string, onDone: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    onDone();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address so we can reply.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please include a brief message (at least 10 characters).');
      return;
    }
    setError(null);
    setSubmitted(true);

    // Open user's default mail client cleanly via synthetic anchor click (avoids window.open popup blocks)
    const link = document.createElement('a');
    link.href = mailtoHref;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-[#FAFAFB]">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-24 sm:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Intro + visible email */}
          <div className="lg:col-span-5 animate-fade-up">
            <p className="text-xs font-medium text-[#1D4ED8] tracking-wide mb-4">Contact</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0B0F19] text-balance">
              Get in touch
            </h1>
            <p className="mt-5 text-[15.5px] leading-relaxed text-[#475569]">
              Send feedback on validation checks, report an issue, suggest a new guide topic, or ask
              a privacy question. Because this site runs entirely without a backend, the form opens
              a pre-filled draft in your email app.
            </p>

            <div className="mt-10 pt-8 border-t border-[#E5E7EB]">
              <p className="text-xs font-medium text-[#64748B] mb-2">Direct email</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 font-mono text-sm sm:text-[15px] font-medium text-[#0B0F19] hover:text-[#1D4ED8] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
              <button
                type="button"
                onClick={() =>
                  copyText(CONTACT_EMAIL, () => {
                    setEmailCopied(true);
                    window.setTimeout(() => setEmailCopied(false), 2000);
                  })
                }
                className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#475569] hover:text-[#0B0F19] bg-white border border-[#E5E7EB] rounded-lg transition-colors cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy email address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right column: Mailto form */}
          <div className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 animate-fade-up-delay-1">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#0B0F19] mb-1.5"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Alex Rivera"
                    className="w-full px-3.5 py-2.5 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] bg-white border border-[#CBD5E1] focus:border-[#1D4ED8] rounded-lg transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#0B0F19] mb-1.5"
                  >
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="alex@yourdomain.com"
                    className="w-full px-3.5 py-2.5 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] bg-white border border-[#CBD5E1] focus:border-[#1D4ED8] rounded-lg transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-medium text-[#0B0F19] mb-1.5"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-[#0B0F19] bg-white border border-[#CBD5E1] focus:border-[#1D4ED8] rounded-lg transition-colors"
                >
                  {TOPICS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#0B0F19] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Share details about your question, bug report, or feedback..."
                  className="w-full px-3.5 py-2.5 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] bg-white border border-[#CBD5E1] focus:border-[#1D4ED8] rounded-lg transition-colors resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {error}
                </p>
              )}

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0B0F19] hover:bg-[#1E293B] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Open in email app</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    copyText(`To: ${CONTACT_EMAIL}\nSubject: ${formattedSubject}\n\n${formattedBody}`, () => {
                      setMessageCopied(true);
                      window.setTimeout(() => setMessageCopied(false), 2000);
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#475569] hover:text-[#0B0F19] bg-white border border-[#E5E7EB] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {messageCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                      <span>Draft copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy draft</span>
                    </>
                  )}
                </button>
              </div>

              {submitted && (
                <div className="mt-4 p-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-xs text-[#166534] leading-relaxed">
                  Your default email app should now open with your message addressed to{' '}
                  <span className="font-mono font-medium">{CONTACT_EMAIL}</span>. If nothing opened,
                  click <strong>Copy draft</strong> above and paste it into your preferred webmail.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
