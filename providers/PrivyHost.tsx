"use client";

import { useEffect, type MutableRefObject } from "react";
import { useConnectWallet, usePrivy, useWallets } from "@privy-io/react-auth";
import PrivyProvider from "./PrivyProvider";
import type { AuthWallet, ConnectWalletCallbacks } from "./AuthSessionProvider";

type PrivyHostProps = {
  pendingLogin: MutableRefObject<boolean>;
  pendingConnect: MutableRefObject<boolean>;
  connectCallbacks: MutableRefObject<ConnectWalletCallbacks>;
  loginImpl: MutableRefObject<() => void>;
  logoutImpl: MutableRefObject<() => Promise<void>>;
  getAccessTokenImpl: MutableRefObject<() => Promise<string | null>>;
  connectWalletImpl: MutableRefObject<() => void>;
  setReady: (ready: boolean) => void;
  setWalletsReady: (ready: boolean) => void;
  setWallets: (wallets: AuthWallet[]) => void;
};

const PrivyBridge = ({
  pendingLogin,
  pendingConnect,
  connectCallbacks,
  loginImpl,
  logoutImpl,
  getAccessTokenImpl,
  connectWalletImpl,
  setReady,
  setWalletsReady,
  setWallets,
}: PrivyHostProps) => {
  const { ready, authenticated, login, logout, getAccessToken } = usePrivy();
  const { wallets, ready: walletsReady } = useWallets();
  const { connectWallet } = useConnectWallet({
    onSuccess: (args) => {
      void connectCallbacks.current.onSuccess?.({ wallet: args.wallet as AuthWallet });
    },
    onError: (error) => {
      connectCallbacks.current.onError?.(error);
    },
  });

  loginImpl.current = login;
  logoutImpl.current = logout;
  getAccessTokenImpl.current = getAccessToken;
  connectWalletImpl.current = () => {
    connectWallet();
  };

  useEffect(() => {
    setReady(ready);
  }, [ready, setReady]);

  useEffect(() => {
    setWalletsReady(walletsReady);
    setWallets(wallets as AuthWallet[]);
  }, [wallets, walletsReady, setWallets, setWalletsReady]);

  useEffect(() => {
    if (!ready || !walletsReady || !pendingLogin.current) return;
    pendingLogin.current = false;
    if (!authenticated) login();
  }, [ready, walletsReady, authenticated, login, pendingLogin]);

  useEffect(() => {
    if (!ready || !walletsReady || !pendingConnect.current) return;
    pendingConnect.current = false;
    connectWallet();
  }, [ready, walletsReady, connectWallet, pendingConnect]);

  return null;
};

const PrivyHost = (props: PrivyHostProps) => (
  <PrivyProvider>
    <PrivyBridge {...props} />
  </PrivyProvider>
);

export default PrivyHost;
