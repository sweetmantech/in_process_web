import { IN_PROCESS_API } from "@/lib/consts";

export const uploadUrlToArweave = async (
  url: string,
  authHeaders: HeadersInit
): Promise<string> => {
  const res = await fetch(`${IN_PROCESS_API}/upload`, {
    method: "POST",
    headers: { "content-type": "application/json", ...authHeaders },
    body: JSON.stringify({ url }),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body?.uri) {
    throw new Error(body?.message || `Arweave upload failed (HTTP ${res.status})`);
  }
  return body.uri;
};
