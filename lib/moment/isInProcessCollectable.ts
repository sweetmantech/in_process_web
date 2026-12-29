import { CHAIN_ID } from "@/lib/consts";
import { Protocol } from "@/types/moment";

export const isInProcessCollectable = (
  protocol: Protocol | null | undefined,
  chainId: number | null | undefined
): boolean => protocol === Protocol.InProcess && chainId === CHAIN_ID;
