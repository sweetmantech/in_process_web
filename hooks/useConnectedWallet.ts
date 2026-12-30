import useAuthSession from "@/hooks/useAuthSession";

const useConnectedWallet = () => {
  const { wallets, walletsReady } = useAuthSession();
  const privyWallet =
    walletsReady && wallets
      ? wallets.find((wallet) => wallet.walletClientType === "privy")
      : null;
  const externalWallet =
    walletsReady && wallets
      ? wallets.find((wallet) => wallet.walletClientType !== "privy")
      : null;

  return {
    externalWallet,
    privyWallet,
    isPrivyReady: Boolean(walletsReady && wallets),
  };
};

export default useConnectedWallet;
