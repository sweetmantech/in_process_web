"use client";

import { useRouter } from "next/navigation";
import useAuthSession from "@/hooks/useAuthSession";
import { useWalletsProvider } from "@/providers/WalletsProvider";
import { useMiniAppProvider } from "@/providers/MiniAppProvider";
import { useUserProvider } from "@/providers/UserProvider";
import { useMobileDrawersProvider } from "@/providers/MobileDrawersProvider";
import truncated from "@/lib/utils/truncated";
import truncateAddress from "@/lib/utils/truncateAddress";

export const useMobileUserDrawer = () => {
  const { toggleDrawer, closeDrawer, isDrawerOpen } = useMobileDrawersProvider();
  const { push } = useRouter();
  const { logout, login } = useAuthSession();
  const { primaryWallet } = useWalletsProvider();
  const { isMiniApp } = useMiniAppProvider();
  const { username, runWhenPrepared } = useUserProvider();
  const displayName = primaryWallet
    ? truncated(username || "", 14) || truncateAddress(primaryWallet)
    : null;
  const isOpen = isDrawerOpen("user");

  const toggle = () => {
    if (isMiniApp) {
      if (!primaryWallet) {
        login();
        return;
      }
      toggleDrawer("user");
      return;
    }
    runWhenPrepared(() => toggleDrawer("user"));
  };

  const close = () => closeDrawer();

  const onTimeline = () => {
    close();
    push(primaryWallet ? `/${primaryWallet}` : "/");
  };

  const onManage = () => {
    close();
    push("/manage");
  };

  const onTopup = () => {
    close();
    push("/topup");
  };

  const onLogout = () => {
    close();
    logout();
  };

  return {
    isOpen,
    toggle,
    close,
    onTimeline,
    onManage,
    onTopup,
    onLogout,
    isMiniApp,
    displayName,
  };
};
