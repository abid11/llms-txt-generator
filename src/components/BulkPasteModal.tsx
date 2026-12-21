import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { createId, parseBulkInput } from '../lib/llms';
import { LinkSectionKey, LlmsLinkItem } from '../lib/types';

interface BulkPasteModalProps {
  open: boolean;
  initialSection: LinkSectionKey;
  onClose: () => void;
  onInsert: (section: LinkSectionKey, newLinks: LlmsLinkItem[]) => void;
}

const SAMPLE_URLS = `https://example.com/pricing
https://example.com/docs/getting-started
https://example.com/api-reference
Product FAQ | https://example.com/faq | Common buyer questions`;

export function BulkPasteModal({
  open,
  initialSection,
  onClose,
  onInsert,
}: BulkPasteModalProps) {
  const [rawText, setRawText] = useState('');
  const [targetSection, setTargetSection] = useState<LinkSectionKey>(initialSection);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) {
      setTargetSection(initialSection);
      setRawText('');
      const timer = window.setTimeout(() => {
        textareaRef.current?.focus();
      }, 30);
      return () => window.clearTimeout(timer);
    }
  }, [open, initialSection]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const parsed = useMemo(() => parseBulkInput(rawText), [rawText]);
  const validCount = parsed.filter((item) => item.validUrl).length;

  if (!open) return null;

  const handleSubmit = () => {
    if (parsed.length === 0) return;
    const newItems: LlmsLinkItem[] = parsed.map((entry) => ({
      id: createId('bulk'),
      title: entry.title,
      url: entry.url,
      description: entry.description,
    }));
    onInsert(targetSection, newItems);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bulk-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/45 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white rounded-xl border border-[#E2E6EC] shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[#E2E6EC]">
          <div>
            <h2 id="bulk-modal-title" className="text-lg font-semibold text-[#0F172A]">
              Bulk paste URLs
            </h2>
            <p className="mt-0.5 text-sm text-[#64748B]">
              Paste one URL per line to generate titles automatically. Also accepts{' '}
              <span className="font-mono text-xs text-[#475569]">Title | URL</span> or Markdown links.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded-md transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-5 overflow-y-auto space-y-4 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg">
              <button
                type="button"
                onClick={() => setTargetSection('pages')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  targetSection === 'pages'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                Add to Pages
              </button>
              <button
                type="button"
                onClick={() => setTargetSection('optional')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  targetSection === 'optional'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                Add to Optional
              </button>
            </div>

            <button
              type="button"
              onClick={() => setRawText(SAMPLE_URLS)}
              className="text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] hover:underline cursor-pointer whitespace-nowrap"
            >
              Insert sample URLs
            </button>
          </div>

          <div>
            <label htmlFor="bulk-urls-input" className="sr-only">
              URLs list
            </label>
            <textarea
              id="bulk-urls-input"
              ref={textareaRef}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              rows={6}
              placeholder={`https://yoursite.com/services\nhttps://yoursite.com/pricing\nhttps://yoursite.com/docs/getting-started\nAbout Us | https://yoursite.com/about | Company overview`}
              className="w-full px-3.5 py-2.5 font-mono text-[13px] leading-relaxed text-[#0F172A] placeholder:text-[#94A3B8] bg-[#F8F9FB] border border-[#CBD5E1] focus:bg-white focus:border-[#1D4ED8] rounded-lg resize-y"
            />
          </div>

          {parsed.length > 0 && (
            <div>
              <div className="flex items-center justify-between text-xs text-[#64748B] mb-2">
                <span className="font-medium text-[#0F172A]">
                  Preview ({parsed.length} detected)
                </span>
                <span className="tabular-nums">
                  {validCount} valid https:// URL{validCount === 1 ? '' : 's'}
                </span>
              </div>
              <div className="border border-[#E2E6EC] rounded-lg overflow-hidden divide-y divide-[#E2E6EC] max-h-52 overflow-y-auto">
                {parsed.map((item, idx) => (
                  <div
                    key={`${item.url}-${idx}`}
                    className="flex items-center gap-3 px-3.5 py-2 text-xs bg-white"
                  >
                    {item.validUrl ? (
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-[#15803D] shrink-0"
                        aria-label="Valid HTTPS URL"
                      />
                    ) : (
                      <AlertCircle
                        className="w-3.5 h-3.5 text-[#DC2626] shrink-0"
                        aria-label="Needs full HTTPS URL"
                      />
                    )}
                    <div className="min-w-0 flex-1 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3">
                      <span className="sm:col-span-4 font-medium text-[#0F172A] truncate">
                        {item.title}
                      </span>
                      <span className="sm:col-span-8 font-mono text-[#475569] truncate">
                        {item.url}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5 px-6 py-3.5 bg-[#F8F9FB] border-t border-[#E2E6EC]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors rounded-md cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={parsed.length === 0}
            className="px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-40 disabled:pointer-events-none rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            Add {parsed.length > 0 ? `${parsed.length} ` : ''}
            {parsed.length === 1 ? 'link' : 'links'}
          </button>
        </div>
      </div>
    </div>
  );
}
