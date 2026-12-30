import { useEffect, useRef } from "react";
import useAuthSession from "@/hooks/useAuthSession";
import useConnectedWallet from "./useConnectedWallet";
import { useMiniAppProvider } from "@/providers/MiniAppProvider";
import { useConnection, useConnect } from "wagmi";
import { config } from "@/providers/WagmiProvider";
import useProfile from "./useProfile";
import { Address } from "viem";

const useUser = () => {
  const { login } = useAuthSession();
  const { privyWallet, isPrivyReady } = useConnectedWallet();
  const { isMiniApp } = useMiniAppProvider();
  const { isConnected, address: farcasterAddress } = useConnection();
  const { mutate: connect } = useConnect();
  const pendingAction = useRef<(() => void) | null>(null);

  const signedAddress = (isMiniApp ? farcasterAddress : privyWallet?.address) as
    | Address
    | undefined;

  const authReady = isMiniApp ? Boolean(farcasterAddress) : isPrivyReady;

  const profile = useProfile(signedAddress);
  const userReady = authReady && !profile.isLoading;
  const isPrepared = () => {
    if (isMiniApp) {
      if (!isConnected) connect({ connector: config.connectors[0] });
      return isConnected;
    }
    if (!isPrivyReady) return false;
    if (!privyWallet) {
      login();
      return false;
    }
    return true;
  };

  const runWhenPrepared = (action: () => void) => {
    if (!isMiniApp && !isPrivyReady) {
      pendingAction.current = action;
      return;
    }
    if (isPrepared()) action();
  };

  useEffect(() => {
    if (isMiniApp || !isPrivyReady || !pendingAction.current) return;
    const action = pendingAction.current;
    pendingAction.current = null;
    if (privyWallet) action();
    else login();
  }, [isMiniApp, isPrivyReady, privyWallet, login]);

  return {
    ...profile,
    isPrepared,
    runWhenPrepared,
    signedAddress,
    userReady,
    refetchUser: profile.refetch,
  };
};

export default useUser;
