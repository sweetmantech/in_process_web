import { Address } from "viem";
import { REFERRAL_RECIPIENT } from "@/lib/consts";
import buildSalesConfig from "@/lib/zora/buildSalesConfig";
import resolvePayoutRecipient from "@/lib/wallets/resolvePayoutRecipient";
import { useWalletsProvider } from "@/providers/WalletsProvider";
import { useMiniAppProvider } from "@/providers/MiniAppProvider";
import { useMetadataFormProvider } from "@/providers/MetadataFormProvider";
import { useMetadataUploadProvider } from "@/providers/MetadataUploadProvider";
import { useSmartAccountProvider } from "@/providers/SmartWalletAccountProvider";
import { useCollectionsProvider } from "@/providers/CollectionsProvider";
import { withUploadErrorMessage } from "@/lib/metadata/withUploadErrorMessage";
import { useUserProvider } from "@/providers/UserProvider";
import { useArtistProfile } from "./useArtistProfile";

const useMomentCreateParameters = () => {
  const { isMiniApp } = useMiniAppProvider();
  const { primaryWallet, hasEOA } = useWalletsProvider();
  const { smartWallet } = useSmartAccountProvider();
  const { form, priceUnit, price, startDate, name, mimeType, imageFile, animationFile } =
    useMetadataFormProvider();
  const { generateMetadataUri } = useMetadataUploadProvider();
  const { selectedCollection: collection } = useCollectionsProvider();
  const { signedAddress } = useUserProvider();
  const { data: profile } = useArtistProfile(signedAddress);

  const fetchParameters = async () => {
    const payoutRecipient = resolvePayoutRecipient(isMiniApp, hasEOA, primaryWallet, smartWallet);
    if (!payoutRecipient) throw new Error("Wallet not ready. Please try again.");

    const momentMetadataUri = await withUploadErrorMessage(() => generateMetadataUri(), {
      flow: "single",
      mimeType,
      fileSize: (animationFile ?? imageFile)?.size,
      wallet: primaryWallet,
      username: profile?.username,
    });
    if (!name) return;
    const salesConfig = buildSalesConfig(priceUnit, price, startDate);

    const formSplits = form.getValues("splits");
    const splitsData = formSplits && formSplits.length > 0 ? formSplits : undefined;
    const totalSupply = form.getValues("totalSupply");

    const contract = collection
      ? {
          address: collection,
        }
      : {
          name: name,
          uri: momentMetadataUri,
        };

    return {
      contract,
      token: {
        tokenMetadataURI: momentMetadataUri,
        createReferral: REFERRAL_RECIPIENT,
        salesConfig,
        mintToCreatorCount: 1,
        payoutRecipient,
        ...(totalSupply !== undefined && { maxSupply: totalSupply }),
      },
      account: primaryWallet as Address,
      ...(splitsData && { splits: splitsData }),
    };
  };

  return { fetchParameters };
};

export default useMomentCreateParameters;
