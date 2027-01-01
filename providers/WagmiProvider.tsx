import { ReactNode } from "react";
import { createConfig, http, WagmiProvider as WProvider } from "wagmi";
import { CHAIN } from "@/lib/consts";
import { farcasterMiniApp } from "@farcaster/miniapp-wagmi-connector";

export const config = createConfig({
  chains: [CHAIN],
  connectors: [farcasterMiniApp()],
  transports: {
    8453: http(),
    84532: http(),
  },
});

const WagmiProvider = ({ children }: { children: ReactNode }) => (
  <WProvider config={config}>{children}</WProvider>
);

export { WagmiProvider };
