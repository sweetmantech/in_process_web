"use client";

import { useState } from "react";
import useMomentCreateParameters from "./useMomentCreateParameters";
import { useUserProvider } from "@/providers/UserProvider";
import { createMomentApi } from "@/lib/moment/createMomentApi";
import { toastCreateError } from "@/lib/moment/toastCreateError";
import { useMetadataFormProvider } from "@/providers/MetadataFormProvider";
import { useRouter } from "next/navigation";
import useTypeParam from "./useTypeParam";
import { useCollectionsProvider } from "@/providers/CollectionsProvider";
import { useWalletsProvider } from "@/providers/WalletsProvider";
import { useArtistProfile } from "./useArtistProfile";

export default function useMomentCreate() {
  const [creating, setCreating] = useState<boolean>(false);
  const [createdTokenId, setCreatedTokenId] = useState<string>("");
  const { fetchParameters } = useMomentCreateParameters();
  const { isPrepared, signedAddress } = useUserProvider();
  const { data: profile } = useArtistProfile(signedAddress);
  const { walletsReady, primaryWallet } = useWalletsProvider();
  const { setUploadProgress, setIsUploading } = useMetadataFormProvider();
  const { push } = useRouter();
  const type = useTypeParam();
  const { setSelectedCollection } = useCollectionsProvider();

  const create = async () => {
    try {
      if (!isPrepared()) return;
      if (!walletsReady) return;
      setCreating(true);
      setIsUploading(true);
      setUploadProgress(0);

      const parameters = await fetchParameters();
      if (!parameters) {
        throw new Error("Parameters not ready");
      }
      const result = await createMomentApi(parameters);
      setSelectedCollection(result.contractAddress);
      const INDEXER_SETTLE_MS = 3000;
      await new Promise((resolve) => setTimeout(resolve, INDEXER_SETTLE_MS));

      // Navigate while create-stage layout is still intact. Setting createdTokenId
      // or clearing upload state first shrinks MetadataCreation/Preview before success mounts.
      const typeParam = type ? `type=${type}&` : "";
      const collectionParam = `collection=${result.contractAddress}&`;
      push(`/create/success?${typeParam}${collectionParam}tokenId=${result.tokenId.toString()}`);
      setCreatedTokenId(result.tokenId.toString());
      setIsUploading(false);
      setUploadProgress(100);
      setCreating(false);
      return result;
    } catch (err) {
      setCreating(false);
      setIsUploading(false);
      setUploadProgress(0);
      toastCreateError({
        error: err,
        pendingMessage:
          "Your moment may still be creating. Check your timeline before trying again.",
        errorMessage: "We couldn't publish your moment. Please try again.",
        context: { flow: "single", wallet: primaryWallet, username: profile?.username },
        onVisitTimeline: primaryWallet ? () => push(`/${primaryWallet.toLowerCase()}`) : undefined,
      });
    }
  };

  return {
    createdTokenId,
    setCreatedTokenId,
    create,
    creating,
  };
}
