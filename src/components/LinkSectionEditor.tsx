import { ArrowDown, ArrowUp, ListPlus, Plus, Trash2 } from 'lucide-react';
import { deriveTitleFromUrl, isValidHttpsUrl } from '../lib/llms';
import { LinkSectionKey, LlmsLinkItem } from '../lib/types';

interface LinkSectionEditorProps {
  sectionKey: LinkSectionKey;
  title: string;
  headingSyntax: string;
  helperText: string;
  items: LlmsLinkItem[];
  highlightedId: string | null;
  onChange: (sectionKey: LinkSectionKey, nextItems: LlmsLinkItem[]) => void;
  onAdd: (sectionKey: LinkSectionKey) => void;
  onOpenBulk: (sectionKey: LinkSectionKey) => void;
}

export function LinkSectionEditor({
  sectionKey,
  title,
  headingSyntax,
  helperText,
  items,
  highlightedId,
  onChange,
  onAdd,
  onOpenBulk,
}: LinkSectionEditorProps) {
  const handleFieldChange = (
    id: string,
    field: 'title' | 'url' | 'description',
    value: string
  ) => {
    onChange(
      sectionKey,
      items.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleRemove = (id: string) => {
    const next = items.filter((item) => item.id !== id);
    onChange(sectionKey, next);
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    const temp = next[index];
    next[index] = next[target];
    next[target] = temp;
    onChange(sectionKey, next);
  };

  const handleAutoTitle = (item: LlmsLinkItem) => {
    const suggested = deriveTitleFromUrl(item.url);
    if (!suggested) return;
    handleFieldChange(item.id, 'title', suggested);
  };

  const filledCount = items.filter(
    (item) => item.title.trim().length > 0 || item.url.trim().length > 0
  ).length;

  return (
    <section aria-labelledby={`section-${sectionKey}`} className="py-6">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
        <div>
          <div className="flex items-baseline gap-2.5">
            <h2
              id={`section-${sectionKey}`}
              className="text-base font-semibold text-[#0F172A] tracking-tight"
            >
              {title}
            </h2>
            <span className="font-mono text-xs text-[#64748B]">{headingSyntax}</span>
            <span className="text-xs text-[#94A3B8] tabular-nums">
              · {filledCount} {filledCount === 1 ? 'link' : 'links'}
            </span>
          </div>
          <p className="mt-1 text-sm text-[#64748B]">{helperText}</p>
        </div>

        <button
          type="button"
          onClick={() => onOpenBulk(sectionKey)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] hover:bg-[#EFF6FF] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ListPlus className="w-3.5 h-3.5" aria-hidden="true" />
          Bulk paste URLs
        </button>
      </div>

      {items.length === 0 ? (
        <div className="mt-4 py-6 px-4 text-center bg-[#F8F9FB] rounded-lg border border-dashed border-[#CBD5E1]">
          <p className="text-sm text-[#64748B]">
            {sectionKey === 'optional'
              ? 'No optional links added yet. Add secondary pages like changelogs, legal docs, or blog archives.'
              : 'No pages added yet. Add your most important URLs or paste a list at once.'}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => onAdd(sectionKey)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] rounded-md hover:border-[#94A3B8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              {sectionKey === 'optional' ? 'Add optional link' : 'Add first page'}
            </button>
            <button
              type="button"
              onClick={() => onOpenBulk(sectionKey)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1D4ED8] hover:bg-[#EFF6FF] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ListPlus className="w-3.5 h-3.5" aria-hidden="true" />
              Bulk paste URLs
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-4 divide-y divide-[#E2E6EC] border-t border-b border-[#E2E6EC]">
          {items.map((item, index) => {
            const isTouched =
              item.title.trim().length > 0 ||
              item.url.trim().length > 0 ||
              item.description.trim().length > 0;
            const urlCheck = isTouched ? isValidHttpsUrl(item.url) : { ok: true };
            const missingTitle = isTouched && item.title.trim().length === 0;
            const isHighlighted = highlightedId === item.id;

            return (
              <div
                key={item.id}
                id={`link-row-${item.id}`}
                className={`py-4 transition-colors ${
                  isHighlighted ? 'bg-[#EFF6FF]/70 -mx-3 px-3 rounded-md' : ''
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className="mt-2.5 w-5 text-xs font-mono text-[#94A3B8] tabular-nums shrink-0 text-right select-none"
                    aria-hidden="true"
                  >
                    {index + 1}.
                  </span>

                  <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                    <div className="sm:col-span-5">
                      <label htmlFor={`title-${item.id}`} className="sr-only">
                        Page title
                      </label>
                      <div className="relative">
                        <input
                          id={`title-${item.id}`}
                          type="text"
                          value={item.title}
                          onChange={(e) => handleFieldChange(item.id, 'title', e.target.value)}
                          placeholder="Page title (e.g. Pricing)"
                          aria-invalid={missingTitle}
                          className={`w-full px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] bg-white border rounded-md transition-colors ${
                            missingTitle
                              ? 'border-[#D97706] focus:border-[#D97706]'
                              : 'border-[#CBD5E1] focus:border-[#1D4ED8]'
                          }`}
                        />
                        {missingTitle && item.url.trim().length > 0 && (
                          <button
                            type="button"
                            onClick={() => handleAutoTitle(item)}
                            className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2 py-0.5 text-[11px] font-medium text-[#1D4ED8] hover:bg-[#EFF6FF] rounded transition-colors whitespace-nowrap cursor-pointer"
                          >
                            Auto-fill
                          </button>
                        )}
                      </div>
                      {missingTitle && (
                        <p className="mt-1 text-xs text-[#B45309]">Add a descriptive title</p>
                      )}
                    </div>

                    <div className="sm:col-span-7">
                      <label htmlFor={`url-${item.id}`} className="sr-only">
                        Full HTTPS URL
                      </label>
                      <input
                        id={`url-${item.id}`}
                        type="url"
                        value={item.url}
                        onChange={(e) => handleFieldChange(item.id, 'url', e.target.value)}
                        placeholder="https://example.com/pricing"
                        aria-invalid={!urlCheck.ok}
                        className={`w-full px-3 py-2 font-mono text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] bg-white border rounded-md transition-colors ${
                          !urlCheck.ok
                            ? 'border-[#DC2626] focus:border-[#DC2626]'
                            : 'border-[#CBD5E1] focus:border-[#1D4ED8]'
                        }`}
                      />
                      {!urlCheck.ok && (
                        <div className="mt-1 flex items-center gap-2 text-xs text-[#B91C1C]">
                          <span>{urlCheck.reason}</span>
                          {urlCheck.canUpgradeHttps && (
                            <button
                              type="button"
                              onClick={() =>
                                handleFieldChange(
                                  item.id,
                                  'url',
                                  item.url.trim().replace(/^http:\/\//i, 'https://')
                                )
                              }
                              className="font-medium underline hover:text-[#991B1B] cursor-pointer whitespace-nowrap"
                            >
                              Switch to https://
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="sm:col-span-12">
                      <label htmlFor={`desc-${item.id}`} className="sr-only">
                        Optional short note
                      </label>
                      <input
                        id={`desc-${item.id}`}
                        type="text"
                        value={item.description}
                        onChange={(e) => handleFieldChange(item.id, 'description', e.target.value)}
                        placeholder="Short description (optional) — e.g. Plans, billing FAQ, and enterprise quotes"
                        className="w-full px-3 py-1.5 text-xs text-[#475569] placeholder:text-[#94A3B8] bg-[#F8F9FB] border border-transparent focus:bg-white focus:border-[#CBD5E1] rounded-md transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-0.5 shrink-0 pt-0.5">
                    <button
                      type="button"
                      onClick={() => handleMove(index, -1)}
                      disabled={index === 0}
                      aria-label={`Move row ${index + 1} up`}
                      className="p-1.5 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(index, 1)}
                      disabled={index === items.length - 1}
                      aria-label={`Move row ${index + 1} down`}
                      className="p-1.5 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(item.id)}
                      aria-label={`Remove row ${index + 1}`}
                      className="p-1.5 text-[#64748B] hover:text-[#DC2626] hover:bg-[#FEF2F2] rounded transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {items.length > 0 && (
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onAdd(sectionKey)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] rounded-md hover:border-[#94A3B8] hover:bg-[#F8F9FB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            {sectionKey === 'optional' ? 'Add optional link' : 'Add page'}
          </button>
        </div>
      )}
    </section>
  );
}
