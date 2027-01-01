"use client";

import dynamic from "next/dynamic";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Address } from "viem";
import { useMiniAppProvider } from "./MiniAppProvider";

export type FarcasterWalletClient = {
  signMessage: (args: { message: string }) => Promise<`0x${string}`>;
};

export type FarcasterPublicClient = {
  waitForTransactionReceipt: (args: {
    hash: `0x${string}`;
  }) => Promise<{ status: string }>;
};

export type SendTransactionArgs = {
  to: Address;
  data: `0x${string}`;
  value?: bigint;
  chainId: number;
};

export type WriteContractArgs = {
  address: Address;
  abi: unknown;
  functionName: string;
  args: readonly unknown[];
  chainId: number;
};

export type FarcasterWalletValue = {
  ready: boolean;
  isConnected: boolean;
  address?: Address;
  connect: () => void;
  walletClient?: FarcasterWalletClient;
  publicClient?: FarcasterPublicClient;
  chainId?: number;
  sendTransactionAsync: (args: SendTransactionArgs) => Promise<`0x${string}`>;
  writeContractAsync: (args: WriteContractArgs) => Promise<`0x${string}`>;
  switchChainAsync: (args: { chainId: number }) => Promise<unknown>;
};

const FarcasterWalletContext = createContext<FarcasterWalletValue | null>(null);

const WagmiHost = dynamic(() => import("./WagmiHost"), { ssr: false });

const notReady = async () => {
  throw new Error("Farcaster wallet is not ready");
};

export const FarcasterWalletProvider = ({ children }: { children: ReactNode }) => {
  const { isMiniApp, miniAppReady } = useMiniAppProvider();
  const [ready, setReady] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState<Address | undefined>();
  const [walletClient, setWalletClient] = useState<FarcasterWalletClient | undefined>();
  const [publicClient, setPublicClient] = useState<FarcasterPublicClient | undefined>();
  const [chainId, setChainId] = useState<number | undefined>();
  const connectImpl = useRef<() => void>(() => {});
  const sendTransactionImpl = useRef<FarcasterWalletValue["sendTransactionAsync"]>(
    notReady as FarcasterWalletValue["sendTransactionAsync"]
  );
  const writeContractImpl = useRef<FarcasterWalletValue["writeContractAsync"]>(
    notReady as FarcasterWalletValue["writeContractAsync"]
  );
  const switchChainImpl = useRef<FarcasterWalletValue["switchChainAsync"]>(
    notReady as FarcasterWalletValue["switchChainAsync"]
  );
  const pendingConnect = useRef(false);

  const connect = useCallback(() => {
    if (!ready) {
      pendingConnect.current = true;
      return;
    }
    connectImpl.current();
  }, [ready]);

  const sendTransactionAsync = useCallback(
    (args: SendTransactionArgs) => sendTransactionImpl.current(args),
    []
  );
  const writeContractAsync = useCallback(
    (args: WriteContractArgs) => writeContractImpl.current(args),
    []
  );
  const switchChainAsync = useCallback(
    (args: { chainId: number }) => switchChainImpl.current(args),
    []
  );

  const value = useMemo(
    () => ({
      ready,
      isConnected,
      address,
      connect,
      walletClient,
      publicClient,
      chainId,
      sendTransactionAsync,
      writeContractAsync,
      switchChainAsync,
    }),
    [
      ready,
      isConnected,
      address,
      connect,
      walletClient,
      publicClient,
      chainId,
      sendTransactionAsync,
      writeContractAsync,
      switchChainAsync,
    ]
  );

  return (
    <FarcasterWalletContext.Provider value={value}>
      {miniAppReady && isMiniApp && (
        <WagmiHost
          pendingConnect={pendingConnect}
          connectImpl={connectImpl}
          sendTransactionImpl={sendTransactionImpl}
          writeContractImpl={writeContractImpl}
          switchChainImpl={switchChainImpl}
          setReady={setReady}
          setIsConnected={setIsConnected}
          setAddress={setAddress}
          setWalletClient={setWalletClient}
          setPublicClient={setPublicClient}
          setChainId={setChainId}
        />
      )}
      {children}
    </FarcasterWalletContext.Provider>
  );
};

export const useFarcasterWallet = () => {
  const context = useContext(FarcasterWalletContext);
  if (!context) {
    throw new Error("useFarcasterWallet must be used within a FarcasterWalletProvider");
  }
  return context;
};
