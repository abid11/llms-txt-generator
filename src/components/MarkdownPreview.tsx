import { ReactNode, useMemo, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { isAnyValidHttpUrl } from '../lib/llms';
import { LlmsDocument } from '../lib/types';

interface MarkdownPreviewProps {
  markdown: string;
  doc: LlmsDocument;
  onDownload: () => void;
  onCopy: () => void;
  copied: boolean;
}

function renderSyntaxLine(line: string): ReactNode {
  if (line.startsWith('# ')) {
    return (
      <>
        <span className="text-[#60A5FA]"># </span>
        <span className="text-white font-semibold">{line.slice(2)}</span>
      </>
    );
  }

  if (line.startsWith('## ')) {
    return (
      <>
        <span className="text-[#60A5FA]">## </span>
        <span className="text-[#93C5FD] font-semibold">{line.slice(3)}</span>
      </>
    );
  }

  if (line.startsWith('>')) {
    return <span className="text-[#BFDBFE]">{line}</span>;
  }

  const linkMatch = line.match(/^(-\s*)(\[)([^\]]*)(\])(\()([^)]*)(\))(\s*:\s*(.*))?$/);
  if (linkMatch) {
    const [, bullet, openB, title, closeB, openP, url, closeP, descPart] = linkMatch;
    return (
      <>
        <span className="text-[#64748B]">{bullet}</span>
        <span className="text-[#94A3B8]">{openB}</span>
        <span className="text-[#F8FAFC]">{title}</span>
        <span className="text-[#94A3B8]">{closeB}</span>
        <span className="text-[#94A3B8]">{openP}</span>
        <span className={/^https:\/\//i.test(url) ? 'text-[#86EFAC]' : 'text-[#FCA5A5]'}>
          {url}
        </span>
        <span className="text-[#94A3B8]">{closeP}</span>
        {descPart && <span className="text-[#94A3B8]">{descPart}</span>}
      </>
    );
  }

  return <span className="text-[#CBD5E1]">{line || ' '}</span>;
}

export function MarkdownPreview({
  markdown,
  doc,
  onDownload,
  onCopy,
  copied,
}: MarkdownPreviewProps) {
  const [viewMode, setViewMode] = useState<'raw' | 'rendered'>('raw');

  const lines = useMemo(() => {
    const trimmedEnd = markdown.replace(/\n$/, '');
    return trimmedEnd ? trimmedEnd.split('\n') : [];
  }, [markdown]);

  const byteCount = useMemo(() => {
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(markdown).length;
    }
    return markdown.length;
  }, [markdown]);

  const filledPages = doc.pages.filter((p) => p.title.trim() || p.url.trim());
  const filledOptional = doc.optional.filter((p) => p.title.trim() || p.url.trim());
  const isEmpty = lines.length === 0;

  return (
    <div className="bg-white border border-[#E2E6EC] rounded-xl overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#E2E6EC] bg-white">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-sm font-medium text-[#0F172A] truncate">llms.txt</span>
          <span className="text-xs text-[#94A3B8] tabular-nums whitespace-nowrap">
            · {lines.length} {lines.length === 1 ? 'line' : 'lines'} · {byteCount} B
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5 p-0.5 bg-[#F1F5F9] rounded-md">
            <button
              type="button"
              onClick={() => setViewMode('raw')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'raw'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              Raw
            </button>
            <button
              type="button"
              onClick={() => setViewMode('rendered')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'rendered'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              Rendered
            </button>
          </div>
        </div>
      </div>

      {/* Preview body */}
      {viewMode === 'raw' ? (
        <div className="bg-[#0F172A] text-[#E2E8F0] min-h-[260px] max-h-[420px] overflow-auto code-scroll">
          {isEmpty ? (
            <div className="flex items-center justify-center min-h-[260px] px-6 text-center">
              <p className="font-mono text-xs text-[#94A3B8]">
                Start typing on the left or pick an example to preview your llms.txt file.
              </p>
            </div>
          ) : (
            <pre className="py-4 px-0 font-mono text-[13px] leading-[1.65] m-0">
              <code>
                {lines.map((line, idx) => (
                  <div key={idx} className="flex hover:bg-white/[0.03] px-4">
                    <span
                      className="w-7 pr-3 text-right text-[#475569] select-none shrink-0 tabular-nums"
                      aria-hidden="true"
                    >
                      {idx + 1}
                    </span>
                    <span className="whitespace-pre-wrap break-words min-w-0 flex-1">
                      {renderSyntaxLine(line)}
                    </span>
                  </div>
                ))}
              </code>
            </pre>
          )}
        </div>
      ) : (
        <div className="bg-white min-h-[260px] max-h-[420px] overflow-y-auto px-6 py-5">
          {isEmpty ? (
            <div className="flex items-center justify-center min-h-[210px] text-center">
              <p className="text-sm text-[#64748B]">
                Your formatted Markdown preview will appear here as you fill in the form.
              </p>
            </div>
          ) : (
            <article className="space-y-4 text-sm text-[#334155]">
              {doc.name.trim() && (
                <h3 className="font-display text-2xl font-bold text-[#0F172A] tracking-tight">
                  {doc.name.trim()}
                </h3>
              )}
              {doc.summary.trim() && (
                <blockquote className="px-4 py-3 bg-[#F1F5F9] rounded-lg text-[#1E293B] leading-relaxed">
                  {doc.summary.trim()}
                </blockquote>
              )}
              {doc.details.trim() && (
                <p className="leading-relaxed whitespace-pre-line text-[#475569]">
                  {doc.details.trim()}
                </p>
              )}
              {filledPages.length > 0 && (
                <div className="pt-1">
                  <h4 className="font-display text-base font-semibold text-[#0F172A] mb-2">
                    Pages
                  </h4>
                  <ul className="space-y-2 list-disc list-inside marker:text-[#94A3B8]">
                    {filledPages.map((item) => {
                      const label = item.title.trim() || item.url.trim();
                      const safeHref = isAnyValidHttpUrl(item.url) ? item.url.trim() : undefined;
                      return (
                        <li key={item.id} className="leading-relaxed">
                          {safeHref ? (
                            <a
                              href={safeHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-[#1D4ED8] hover:underline"
                            >
                              {label}
                            </a>
                          ) : (
                            <span className="font-medium text-[#0F172A]">{label}</span>
                          )}
                          {item.description.trim() && (
                            <span className="text-[#475569]">: {item.description.trim()}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
              {filledOptional.length > 0 && (
                <div className="pt-1">
                  <h4 className="font-display text-base font-semibold text-[#0F172A] mb-2">
                    Optional
                  </h4>
                  <ul className="space-y-2 list-disc list-inside marker:text-[#94A3B8]">
                    {filledOptional.map((item) => {
                      const label = item.title.trim() || item.url.trim();
                      const safeHref = isAnyValidHttpUrl(item.url) ? item.url.trim() : undefined;
                      return (
                        <li key={item.id} className="leading-relaxed">
                          {safeHref ? (
                            <a
                              href={safeHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-[#1D4ED8] hover:underline"
                            >
                              {label}
                            </a>
                          ) : (
                            <span className="font-medium text-[#0F172A]">{label}</span>
                          )}
                          {item.description.trim() && (
                            <span className="text-[#475569]">: {item.description.trim()}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </article>
          )}
        </div>
      )}

      {/* Action bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-3 bg-[#F8F9FB] border-t border-[#E2E6EC]">
        <button
          type="button"
          onClick={onCopy}
          disabled={isEmpty}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#94A3B8] hover:bg-[#F8F9FB] disabled:opacity-40 disabled:pointer-events-none rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer flex-1 sm:flex-initial"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" aria-hidden="true" />
              <span>Copy Markdown</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onDownload}
          disabled={isEmpty}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-40 disabled:pointer-events-none rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer flex-1 sm:flex-initial"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Download llms.txt</span>
        </button>
      </div>
    </div>
  );
}
