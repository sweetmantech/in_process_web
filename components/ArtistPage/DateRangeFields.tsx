"use client";

type Props = {
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onClear: () => void;
};

const dateInputClassName =
  "h-auto min-h-0 border-0 bg-transparent p-0 font-archivo text-[13px] text-[#1a1a18] outline-none ring-0 [color-scheme:light]";

const DateRangeFields = ({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  onClear,
}: Props) => {
  const hasRange = Boolean(dateFrom || dateTo);

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <label className="flex items-center gap-1.5">
        <span className="font-mono text-[9px] font-normal uppercase tracking-[0.08em] text-[#9a978e]">
          From
        </span>
        <input
          type="date"
          value={dateFrom}
          max={dateTo || undefined}
          onChange={(e) => onDateFromChange(e.target.value)}
          className={dateInputClassName}
        />
      </label>
      <label className="flex items-center gap-1.5">
        <span className="font-mono text-[9px] font-normal uppercase tracking-[0.08em] text-[#9a978e]">
          To
        </span>
        <input
          type="date"
          value={dateTo}
          min={dateFrom || undefined}
          onChange={(e) => onDateToChange(e.target.value)}
          className={dateInputClassName}
        />
      </label>
      {hasRange ? (
        <button
          type="button"
          onClick={onClear}
          className="font-archivo text-[12px] text-[#9a978e] transition-colors hover:text-[#4a463d]"
        >
          Clear
        </button>
      ) : null}
    </div>
  );
};

export default DateRangeFields;
