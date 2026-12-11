"use client";

type Props = {
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onClear: () => void;
};

const dateInputClassName =
  "w-full border-0 bg-transparent p-0 font-archivo text-[14px] text-[#1a1a18] outline-none ring-0 [color-scheme:light]";

const DateRangeFields = ({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  onClear,
}: Props) => {
  const hasRange = Boolean(dateFrom || dateTo);

  return (
    <div className="mt-3 flex flex-wrap items-end gap-x-4 gap-y-3 border-t border-dashed border-[#1a1a18]/12 pt-3">
      <label className="flex min-w-[140px] flex-1 flex-col gap-1.5">
        <span className="font-mono text-[10px] font-normal uppercase tracking-[0.08em] text-[#9a978e]">
          From
        </span>
        <span className="border-b border-[#1a1a18]/12 pb-1.5">
          <input
            type="date"
            value={dateFrom}
            max={dateTo || undefined}
            onChange={(e) => onDateFromChange(e.target.value)}
            className={dateInputClassName}
          />
        </span>
      </label>
      <label className="flex min-w-[140px] flex-1 flex-col gap-1.5">
        <span className="font-mono text-[10px] font-normal uppercase tracking-[0.08em] text-[#9a978e]">
          To
        </span>
        <span className="border-b border-[#1a1a18]/12 pb-1.5">
          <input
            type="date"
            value={dateTo}
            min={dateFrom || undefined}
            onChange={(e) => onDateToChange(e.target.value)}
            className={dateInputClassName}
          />
        </span>
      </label>
      {hasRange ? (
        <button
          type="button"
          onClick={onClear}
          className="mb-1.5 font-archivo text-[13px] text-[#9a978e] underline decoration-[#1a1a18]/25 underline-offset-[3px] transition-colors hover:text-[#4a463d]"
        >
          Clear dates
        </button>
      ) : null}
    </div>
  );
};

export default DateRangeFields;
