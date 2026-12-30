import { useEffect, useRef } from "react";
import {
  useAuthSession,
  type ConnectWalletCallbacks,
} from "@/providers/AuthSessionProvider";

const useConnectWallet = (callbacks: ConnectWalletCallbacks = {}) => {
  const { connectWallet, setConnectWalletCallbacks } = useAuthSession();
  const callbacksRef = useRef(callbacks);
  callbacksRef.current = callbacks;

  useEffect(() => {
    setConnectWalletCallbacks({
      onSuccess: (args) => callbacksRef.current.onSuccess?.(args),
      onError: (error) => callbacksRef.current.onError?.(error),
    });
  }, [setConnectWalletCallbacks]);

  return { connectWallet };
};

export default useConnectWallet;
