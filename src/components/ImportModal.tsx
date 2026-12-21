import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { parseLlmsTxt } from '../lib/llms';
import { LlmsDocument } from '../lib/types';

interface ImportModalProps {
  open: boolean;
  onClose: () => void;
  onImport: (doc: LlmsDocument) => void;
}

export function ImportModal({ open, onClose, onImport }: ImportModalProps) {
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setContent('');
      setError(null);
      const timer = window.setTimeout(() => {
        textareaRef.current?.focus();
      }, 30);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      setContent(text);
      setError(null);
    };
    reader.onerror = () => {
      setError('Could not read the selected file. Please paste the contents manually.');
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleImportClick = () => {
    if (!content.trim()) {
      setError('Paste your existing llms.txt Markdown or upload a file first.');
      return;
    }
    const parsed = parseLlmsTxt(content);
    onImport(parsed);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/45 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white rounded-xl border border-[#E2E6EC] shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[#E2E6EC]">
          <div>
            <h2 id="import-modal-title" className="text-lg font-semibold text-[#0F172A]">
              Import existing llms.txt
            </h2>
            <p className="mt-0.5 text-sm text-[#64748B]">
              Paste an existing file or upload a <span className="font-mono text-xs">.txt</span> /{' '}
              <span className="font-mono text-xs">.md</span> file to edit and validate it here.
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
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#475569]">Markdown content</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.md,text/plain,text/markdown"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1D4ED8] hover:bg-[#EFF6FF] rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              Upload file
            </button>
          </div>

          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              if (error) setError(null);
            }}
            rows={10}
            placeholder={`# Acme Corp\n\n> Concise summary of what your site offers.\n\n## Pages\n\n- [Home](https://acme.example/): Main landing page`}
            className="w-full px-3.5 py-2.5 font-mono text-[13px] leading-relaxed text-[#0F172A] placeholder:text-[#94A3B8] bg-[#F8F9FB] border border-[#CBD5E1] focus:bg-white focus:border-[#1D4ED8] rounded-lg resize-y"
          />

          {error && <p className="text-xs text-[#B91C1C]">{error}</p>}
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
            onClick={handleImportClick}
            className="px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            Load &amp; validate
          </button>
        </div>
      </div>
    </div>
  );
}
