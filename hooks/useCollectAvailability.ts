import { IS_TESTNET } from "@/lib/consts";
import { isInProcessCollectable } from "@/lib/moment/isInProcessCollectable";
import { useMomentProvider } from "@/providers/MomentProvider";
import { useSmartAccountProvider } from "@/providers/SmartWalletAccountProvider";

const useCollectAvailability = () => {
  const { soldOut, isSaleActive, protocol, moment } = useMomentProvider();
  const { isLoading: isSmartWalletLoading } = useSmartAccountProvider();

  const isInProcessOnChain = isInProcessCollectable(protocol, moment.chainId);
  const effectiveSoldOut = IS_TESTNET ? false : soldOut;
  const isWalletLoading = isSmartWalletLoading;
  const isCollectDisabled =
    !isSaleActive || effectiveSoldOut || !isInProcessOnChain || isWalletLoading;
  const collectCtaLabel = effectiveSoldOut || !isInProcessOnChain ? "Sold out" : "Collect";

  return { isCollectDisabled, collectCtaLabel };
};

export default useCollectAvailability;
