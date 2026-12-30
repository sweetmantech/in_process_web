import { useState } from "react";
import { useMomentProvider } from "@/providers/MomentProvider";
import { toast } from "sonner";
import useAuthSession from "@/hooks/useAuthSession";
import { getAddress, Address } from "viem";
import { removeMomentAdmin } from "@/lib/moment/removeMomentAdmin";

const useRemoveMomentAdmin = () => {
  const { moment } = useMomentProvider();
  const [isRemoving, setIsRemoving] = useState(false);
  const { getAccessToken } = useAuthSession();

  const handleRemoveAdmin = async (adminAddresses: Address[]) => {
    try {
      setIsRemoving(true);

      const accessToken = await getAccessToken();
      if (!accessToken) {
        throw new Error("Authentication required");
      }

      for (const adminAddress of adminAddresses) {
        await removeMomentAdmin({
          moment,
          adminAddress: getAddress(adminAddress),
          accessToken,
        });
      }

      toast.success("Admin removed successfully");
    } catch (error: any) {
      console.error("Error removing admin:", error);
      toast.error(error?.message || "Failed to remove admin");
    }
  };

  return {
    handleRemoveAdmin,
    isRemoving,
  };
};

export default useRemoveMomentAdmin;
