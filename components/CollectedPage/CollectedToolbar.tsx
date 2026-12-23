"use client";

import type { ReactNode } from "react";
import FilterSelect from "@/components/ArtistPage/FilterSelect";
import ProfileViewTabs from "@/components/ArtistPage/ProfileViewTabs";
import { CONTENT_TYPE_FILTER_TABS } from "@/lib/timeline/timelineFilters";
import type { ContentTypeFilter } from "@/lib/timeline/timelineFilters";

type Props = {
  active: ContentTypeFilter;
  onChange: (type: ContentTypeFilter) => void;
  layoutToggle?: ReactNode;
};

const CollectedToolbar = ({ active, onChange, layoutToggle }: Props) => (
  <div className="flex w-full flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-[#1a1a18]/15">
    <ProfileViewTabs active="collected" />

    <div className="flex min-h-11 flex-wrap items-center gap-x-4 gap-y-2 pb-3">
      <FilterSelect
        label="Content"
        value={active}
        options={CONTENT_TYPE_FILTER_TABS}
        onChange={onChange}
      />
      {layoutToggle}
    </div>
  </div>
);

export default CollectedToolbar;
