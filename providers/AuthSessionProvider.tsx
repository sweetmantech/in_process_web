"use client";

import dynamic from "next/dynamic";
import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import hasPrivySessionHint from "@/lib/auth/hasPrivySessionHint";

export type AuthWallet = {
  address: string;
  type?: string;
  walletClientType: string;
  switchChain: (chainId: string | number) => Promise<void>;
  getEthereumProvider: () => Promise<any>;
};

export type ConnectWalletCallbacks = {
  onSuccess?: (args: { wallet: AuthWallet }) => void | Promise<void>;
  onError?: (error: unknown) => void;
};

export type AuthSessionValue = {
  ready: boolean;
  walletsReady: boolean;
  wallets: AuthWallet[];
  sessionHint: boolean;
  login: () => void;
  logout: () => Promise<void>;
  getAccessToken: () => Promise<string | null>;
  connectWallet: () => void;
  setConnectWalletCallbacks: (callbacks: ConnectWalletCallbacks) => void;
};

const AuthSessionContext = createContext<AuthSessionValue | null>(null);

const PrivyHost = dynamic(() => import("./PrivyHost"), { ssr: false });

const emptyLogout = async () => {};
const emptyAccessToken = async () => null;

export const AuthSessionProvider = ({ children }: { children: ReactNode }) => {
  const [ready, setReady] = useState(false);
  const [walletsReady, setWalletsReady] = useState(false);
  const [wallets, setWallets] = useState<AuthWallet[]>([]);
  const [sessionHint, setSessionHint] = useState(false);
  const loginImpl = useRef<() => void>(() => {});
  const logoutImpl = useRef<() => Promise<void>>(emptyLogout);
  const getAccessTokenImpl = useRef<() => Promise<string | null>>(emptyAccessToken);
  const connectWalletImpl = useRef<() => void>(() => {});
  const pendingLogin = useRef(false);
  const pendingConnect = useRef(false);
  const connectCallbacks = useRef<ConnectWalletCallbacks>({});

  useLayoutEffect(() => {
    setSessionHint(hasPrivySessionHint());
  }, []);

  const login = useCallback(() => {
    if (!ready || !walletsReady) {
      pendingLogin.current = true;
      return;
    }
    loginImpl.current();
  }, [ready, walletsReady]);

  const logout = useCallback(() => logoutImpl.current(), []);
  const getAccessToken = useCallback(() => getAccessTokenImpl.current(), []);

  const connectWallet = useCallback(() => {
    if (!ready || !walletsReady) {
      pendingConnect.current = true;
      return;
    }
    connectWalletImpl.current();
  }, [ready, walletsReady]);

  const setConnectWalletCallbacks = useCallback((callbacks: ConnectWalletCallbacks) => {
    connectCallbacks.current = callbacks;
  }, []);

  const value = useMemo(
    () => ({
      ready,
      walletsReady,
      wallets,
      sessionHint,
      login,
      logout,
      getAccessToken,
      connectWallet,
      setConnectWalletCallbacks,
    }),
    [
      ready,
      walletsReady,
      wallets,
      sessionHint,
      login,
      logout,
      getAccessToken,
      connectWallet,
      setConnectWalletCallbacks,
    ]
  );

  return (
    <AuthSessionContext.Provider value={value}>
      <PrivyHost
        pendingLogin={pendingLogin}
        pendingConnect={pendingConnect}
        connectCallbacks={connectCallbacks}
        loginImpl={loginImpl}
        logoutImpl={logoutImpl}
        getAccessTokenImpl={getAccessTokenImpl}
        connectWalletImpl={connectWalletImpl}
        setReady={setReady}
        setWalletsReady={setWalletsReady}
        setWallets={setWallets}
      />
      {children}
    </AuthSessionContext.Provider>
  );
};

export const useAuthSession = () => {
  const context = useContext(AuthSessionContext);
  if (!context) {
    throw new Error("useAuthSession must be used within an AuthSessionProvider");
  }
  return context;
};
