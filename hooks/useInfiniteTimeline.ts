import { useInfiniteQuery } from "@tanstack/react-query";
import { useState } from "react";
import { fetchTimeline } from "@/lib/timeline/fetchTimeline";
import { UseTimelineParams } from "@/types/timeline";
import { parseCollectionAddress } from "@/lib/timeline/parseCollectionAddress";
import { infiniteTimelineKey } from "@/lib/react-query/queryKeys";
import { sortTimelineMoments } from "@/lib/timeline/sortTimelineMoments";

export function useInfiniteTimeline({
  page = 1,
  limit = 100,
  enabled = true,
  artistAddress,
  collection,
  includeHidden = false,
  type,
  chainId: chainIdParam,
  period,
  channel,
  contentType,
  protocol,
  curated = true,
  sortOrder = "created_at_desc",
  future = true,
  from,
  to,
}: UseTimelineParams = {}) {
  const [currentPage, setCurrentPage] = useState(page);

  const { chainId: collectionChainId, address: normalizedCollection } =
    parseCollectionAddress(collection);
  const chainId = chainIdParam ?? collectionChainId;

  const query = useInfiniteQuery({
    queryKey: infiniteTimelineKey({
      limit,
      artistAddress,
      collection,
      includeHidden,
      type,
      chainId,
      period,
      channel,
      contentType,
      protocol,
      curated,
      sortOrder,
      future,
      from,
      to,
    }),
    queryFn: ({ pageParam = 1 }) => {
      return fetchTimeline({
        page: pageParam,
        limit,
        artistAddress,
        collection: normalizedCollection,
        includeHidden,
        type,
        chainId,
        period,
        channel,
        contentType,
        protocol,
        curated,
        sortOrder,
        future,
        from,
        to,
      });
    },
    enabled,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    retry: (failureCount) => failureCount < 3,
    getNextPageParam: (lastPage) => {
      const { page, total_pages } = lastPage.pagination;
      return page < total_pages ? page + 1 : undefined;
    },
    initialPageParam: 1,
  });

  const moments = sortTimelineMoments(
    query.data?.pages.flatMap((page) => page.moments) ?? [],
    sortOrder
  );

  const pagination = query.data?.pages[query.data.pages.length - 1]?.pagination;

  const fetchMore = () => {
    if (query.hasNextPage && !query.isFetchingNextPage) {
      query.fetchNextPage();
    }
  };

  return {
    ...query,
    data: query.data
      ? {
          status: query.data.pages[0]?.status || "success",
          moments,
          pagination: pagination || { page: 1, limit, total_pages: 1 },
        }
      : undefined,
    setCurrentPage,
    currentPage,
    fetchMore,
  };
}
