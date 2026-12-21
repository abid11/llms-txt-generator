import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { ValidationResult } from '../lib/types';

interface ValidatorPanelProps {
  validation: ValidationResult;
  onJumpToRow: (rowId: string) => void;
  onUpgradeAllHttps: () => void;
}

export function ValidatorPanel({
  validation,
  onJumpToRow,
  onUpgradeAllHttps,
}: ValidatorPanelProps) {
  const { score, passedCount, totalCount, isValid, checks, advisories, httpUpgradeCount } =
    validation;

  return (
    <section
      aria-labelledby="validator-heading"
      className="bg-white border border-[#E2E6EC] rounded-xl overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-[#E2E6EC]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="validator-heading"
              className="text-base font-semibold text-[#0F172A] tracking-tight"
            >
              Validation checklist
            </h2>
            <p className="mt-0.5 text-xs text-[#64748B]">
              {isValid
                ? 'Ready to upload to your domain root.'
                : `${totalCount - passedCount} required ${
                    totalCount - passedCount === 1 ? 'check needs' : 'checks need'
                  } attention.`}
            </p>
          </div>

          <div className="text-right shrink-0">
            <div className="flex items-baseline justify-end gap-1 font-mono tabular-nums">
              <span
                className={`text-2xl font-semibold leading-none ${
                  isValid
                    ? 'text-[#15803D]'
                    : score >= 60
                      ? 'text-[#B45309]'
                      : 'text-[#B91C1C]'
                }`}
              >
                {score}
              </span>
              <span className="text-xs text-[#94A3B8]">/100</span>
            </div>
            <p className="mt-1 text-xs font-medium text-[#475569] tabular-nums">
              {passedCount} of {totalCount} passed
            </p>
          </div>
        </div>

        {/* Clean slim progress bar */}
        <div
          className="mt-3.5 h-1.5 w-full bg-[#E2E6EC] rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="llms.txt validation score"
        >
          <div
            className={`h-full rounded-full transition-transform duration-300 origin-left ${
              isValid ? 'bg-[#15803D]' : score >= 60 ? 'bg-[#D97706]' : 'bg-[#DC2626]'
            }`}
            style={{ transform: `scaleX(${score / 100})` }}
          />
        </div>

        {httpUpgradeCount > 0 && (
          <div className="mt-3 flex items-center justify-between gap-2 px-3 py-2 bg-[#FEF2F2] rounded-md text-xs text-[#991B1B]">
            <span>
              {httpUpgradeCount} {httpUpgradeCount === 1 ? 'link uses' : 'links use'} insecure{' '}
              <span className="font-mono">http://</span>
            </span>
            <button
              type="button"
              onClick={onUpgradeAllHttps}
              className="font-semibold underline hover:text-[#7F1D1D] whitespace-nowrap cursor-pointer"
            >
              Fix to https://
            </button>
          </div>
        )}
      </div>

      {/* Checklist rows */}
      <ul className="divide-y divide-[#E2E6EC]">
        {checks.map((check) => {
          const passed = check.status === 'pass';
          return (
            <li key={check.id} className="px-5 py-3">
              <div className="flex items-start gap-3">
                {passed ? (
                  <CheckCircle2
                    className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <XCircle
                    className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium text-[#0F172A]">{check.label}</span>
                    <span
                      className={`text-xs font-medium shrink-0 whitespace-nowrap ${
                        passed ? 'text-[#15803D]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {passed ? 'Pass' : 'Fix'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#64748B] break-words">{check.detail}</p>

                  {!passed && check.issues.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {check.issues.slice(0, 4).map((issue) => (
                        <li key={issue.id} className="text-xs text-[#475569] flex items-baseline gap-2">
                          <button
                            type="button"
                            onClick={() => onJumpToRow(issue.id)}
                            className="text-left text-[#1D4ED8] hover:underline truncate max-w-[65%] cursor-pointer"
                          >
                            {issue.label}
                          </button>
                          <span className="text-[#94A3B8]">·</span>
                          <span className="text-[#B91C1C] shrink-0">{issue.reason}</span>
                        </li>
                      ))}
                      {check.issues.length > 4 && (
                        <li className="text-xs text-[#64748B]">
                          And {check.issues.length - 4} more…
                        </li>
                      )}
                    </ul>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {advisories.length > 0 && (
        <div className="px-5 py-3 bg-[#F8F9FB] border-t border-[#E2E6EC] space-y-2">
          {advisories.map((note) => (
            <div key={note.id} className="flex items-start gap-2 text-xs text-[#475569]">
              {note.id === 'duplicate-urls' ? (
                <AlertTriangle
                  className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : (
                <Info className="w-3.5 h-3.5 text-[#64748B] shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <span>{note.message}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
