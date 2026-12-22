import type { ReactNode } from "react";
import type {
  ChainFilter,
  ContentTypeFilter,
  PeriodFilter,
  ProtocolFilter,
  SortFilter,
} from "@/lib/timeline/timelineFilters";

export type ProfileView = "timeline" | "collected";

export type ArtistFiltersProps = {
  view: ProfileView;
  protocol: ProtocolFilter;
  contentType: ContentTypeFilter;
  period: PeriodFilter;
  chain: ChainFilter;
  sort: SortFilter;
  dateFrom: string;
  dateTo: string;
  onProtocolChange: (value: ProtocolFilter) => void;
  onContentTypeChange: (value: ContentTypeFilter) => void;
  onPeriodChange: (value: PeriodFilter) => void;
  onChainChange: (value: ChainFilter) => void;
  onSortChange: (value: SortFilter) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onClearDateRange: () => void;
  onResetFilters: () => void;
  layoutToggle?: ReactNode;
};

export type ArtistFiltersPanelProps = Omit<
  ArtistFiltersProps,
  "view" | "sort" | "onSortChange" | "layoutToggle"
> & {
  activeFilterCount: number;
};

export type FilterSelectProps<T extends string> = {
  label: string;
  value: T;
  options: { label: T; displayLabel: string }[];
  onChange: (value: T) => void;
  withChainLogo?: boolean;
  active?: boolean;
};
