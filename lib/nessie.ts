export async function api(path: string, init?: RequestInit) {
  // Use absolute URL for server-side fetches
  const baseUrl =
    typeof window === "undefined"
      ? process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
      : "";
  const url =
    baseUrl + "/api/nessie" + (path.startsWith("/") ? path : `/${path}`);
  const r = await fetch(url, { ...init, cache: "no-store" });
  if (!r.ok) {
    const t = await r.text().catch(() => "");
    throw new Error(`Nessie ${r.status} ${t.slice(0, 200)}`);
  }
  const ct = r.headers.get("content-type") || "";
  return ct.includes("application/json") ? r.json() : r.text();
}

export const getAccounts = () => api("/enterprise/accounts");
export const getAccount = (id: string) => api(`/enterprise/accounts/${id}`);
export const getPurchases = (id: string) =>
  api(`/enterprise/accounts/${id}/purchases`);
export const createPurchase = (
  id: string,
  body: {
    merchant_id: string;
    medium: "balance" | "rewards" | "balance_transfer";
    purchase_date: string;
    amount: number;
    description?: string;
  }
) =>
  api(`/enterprise/accounts/${id}/purchases`, {
    method: "POST",
    body: JSON.stringify(body),
  });
