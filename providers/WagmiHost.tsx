"use client";

import { useEffect, type Dispatch, type MutableRefObject, type SetStateAction } from "react";
import {
  useChainId,
  useConnect,
  useConnection,
  usePublicClient,
  useSendTransaction,
  useSwitchChain,
  useWalletClient,
  useWriteContract,
} from "wagmi";
import { Address } from "viem";
import { CHAIN_ID } from "@/lib/consts";
import { config, WagmiProvider } from "./WagmiProvider";
import type {
  FarcasterPublicClient,
  FarcasterWalletClient,
  FarcasterWalletValue,
} from "./FarcasterWalletProvider";

type WagmiHostProps = {
  pendingConnect: MutableRefObject<boolean>;
  connectImpl: MutableRefObject<() => void>;
  sendTransactionImpl: MutableRefObject<FarcasterWalletValue["sendTransactionAsync"]>;
  writeContractImpl: MutableRefObject<FarcasterWalletValue["writeContractAsync"]>;
  switchChainImpl: MutableRefObject<FarcasterWalletValue["switchChainAsync"]>;
  setReady: Dispatch<SetStateAction<boolean>>;
  setIsConnected: Dispatch<SetStateAction<boolean>>;
  setAddress: Dispatch<SetStateAction<Address | undefined>>;
  setWalletClient: Dispatch<SetStateAction<FarcasterWalletClient | undefined>>;
  setPublicClient: Dispatch<SetStateAction<FarcasterPublicClient | undefined>>;
  setChainId: Dispatch<SetStateAction<number | undefined>>;
};

const WagmiBridge = ({
  pendingConnect,
  connectImpl,
  sendTransactionImpl,
  writeContractImpl,
  switchChainImpl,
  setReady,
  setIsConnected,
  setAddress,
  setWalletClient,
  setPublicClient,
  setChainId,
}: WagmiHostProps) => {
  const { address, isConnected } = useConnection();
  const { connect } = useConnect();
  const { data: walletClient } = useWalletClient();
  const publicClient = usePublicClient({ chainId: CHAIN_ID });
  const chainId = useChainId();
  const { mutateAsync: sendTransactionAsync } = useSendTransaction();
  const { mutateAsync: writeContractAsync } = useWriteContract();
  const { mutateAsync: switchChainAsync } = useSwitchChain();

  connectImpl.current = () => {
    connect({ connector: config.connectors[0] });
  };
  sendTransactionImpl.current = (args) => sendTransactionAsync(args);
  writeContractImpl.current = (args) =>
    writeContractAsync(args as Parameters<typeof writeContractAsync>[0]);
  switchChainImpl.current = (args) => switchChainAsync(args);

  useEffect(() => {
    setReady(true);
  }, [setReady]);

  useEffect(() => {
    setIsConnected(isConnected);
    setAddress(address);
  }, [address, isConnected, setAddress, setIsConnected]);

  useEffect(() => {
    setWalletClient(
      walletClient
        ? {
            signMessage: ({ message }) => walletClient.signMessage({ message }),
          }
        : undefined
    );
  }, [setWalletClient, walletClient]);

  useEffect(() => {
    setPublicClient(
      publicClient
        ? {
            waitForTransactionReceipt: ({ hash }) =>
              publicClient.waitForTransactionReceipt({ hash }),
          }
        : undefined
    );
  }, [publicClient, setPublicClient]);

  useEffect(() => {
    setChainId(chainId);
  }, [chainId, setChainId]);

  useEffect(() => {
    if (!pendingConnect.current) return;
    pendingConnect.current = false;
    connect({ connector: config.connectors[0] });
  }, [connect, pendingConnect]);

  return null;
};

const WagmiHost = (props: WagmiHostProps) => (
  <WagmiProvider>
    <WagmiBridge {...props} />
  </WagmiProvider>
);

export default WagmiHost;
