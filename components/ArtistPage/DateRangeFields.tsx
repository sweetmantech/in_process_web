"use client";

import { useState } from "react";
import { format, parse } from "date-fns";
import { CalendarIcon } from "@radix-ui/react-icons";
import "react-day-picker/dist/style.css";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

type Props = {
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onClear: () => void;
};

function parseLocalDate(value: string): Date | undefined {
  if (!value) return undefined;
  const parsed = parse(value, "yyyy-MM-dd", new Date());
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

function toLocalDateString(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

type DateFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabledBefore?: Date;
  disabledAfter?: Date;
  placeholder?: string;
};

const DateField = ({
  label,
  value,
  onChange,
  disabledBefore,
  disabledAfter,
  placeholder = "Pick a date",
}: DateFieldProps) => {
  const [open, setOpen] = useState(false);
  const selected = parseLocalDate(value);

  return (
    <div className="flex min-w-[140px] flex-1 flex-col gap-1.5">
      <span className="font-mono text-[10px] font-normal uppercase tracking-[0.08em] text-[#9a978e]">
        {label}
      </span>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className={cn(
              "flex w-full items-center justify-between gap-2 border-b border-[#1a1a18]/12 pb-1.5 text-left font-archivo text-[14px] leading-none outline-none transition-colors",
              selected ? "text-[#1a1a18]" : "text-[#9a978e]"
            )}
          >
            <span>
              {selected ? format(selected, "MMM d, yyyy") : placeholder}
            </span>
            <CalendarIcon className="size-3.5 shrink-0 opacity-45" />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-auto border-[#ddd8cd] bg-[#fbfaf7] p-0 shadow-[0_14px_34px_rgba(30,26,18,0.16)]"
        >
          <Calendar
            mode="single"
            selected={selected}
            onSelect={(date) => {
              if (!date) return;
              onChange(toLocalDateString(date));
              setOpen(false);
            }}
            disabled={[
              ...(disabledBefore ? [{ before: disabledBefore }] : []),
              ...(disabledAfter ? [{ after: disabledAfter }] : []),
            ]}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};

const DateRangeFields = ({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  onClear,
}: Props) => {
  const hasRange = Boolean(dateFrom || dateTo);
  const fromDate = parseLocalDate(dateFrom);
  const toDate = parseLocalDate(dateTo);

  return (
    <div className="mt-3 flex flex-wrap items-end gap-x-4 gap-y-3 border-t border-dashed border-[#1a1a18]/12 pt-3">
      <DateField
        label="From"
        value={dateFrom}
        onChange={onDateFromChange}
        disabledAfter={toDate}
        placeholder="Start date"
      />
      <DateField
        label="To"
        value={dateTo}
        onChange={onDateToChange}
        disabledBefore={fromDate}
        placeholder="End date"
      />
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
