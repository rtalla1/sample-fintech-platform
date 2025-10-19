export async function api(path: string, init?: RequestInit) {
  // Use absolute URL for server-side fetches
  // Try port 3001 first (common when 3000 is taken), then fall back to 3000
  const baseUrl =
    typeof window === "undefined"
      ? process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3001"
      : "";
  const url =
    baseUrl + "/api/nessie" + (path.startsWith("/") ? path : `/${path}`);

  try {
    const r = await fetch(url, { ...init, cache: "no-store" });
    if (!r.ok) {
      const t = await r.text().catch(() => "");
      throw new Error(`Nessie ${r.status} ${t.slice(0, 200)}`);
    }
    const ct = r.headers.get("content-type") || "";
    return ct.includes("application/json") ? r.json() : r.text();
  } catch (error) {
    console.error(`Fetch failed for URL: ${url}`);
    console.error(`Error:`, error);
    throw error;
  }
}

export const getAccounts = () => api("/enterprise/accounts");
export const getAccount = (id: string) => api(`/enterprise/accounts/${id}`);

// Enterprise endpoints for all transactions
export const getAllBills = () => api("/enterprise/bills");
export const getAllDeposits = () => api("/enterprise/deposits");
export const getAllTransfers = () => api("/enterprise/transfers");
export const getAllWithdrawals = () => api("/enterprise/withdrawals");

export const createDeposit = (
  id: string,
  body: {
    medium: "balance" | "rewards";
    transaction_date?: string;
    status?: "pending" | "cancelled" | "completed";
    amount: number;
    description?: string;
  }
) =>
  api(`/accounts/${id}/deposits`, {
    method: "POST",
    body: JSON.stringify(body),
  });

export const createWithdrawal = (
  id: string,
  body: {
    medium: "balance" | "rewards";
    transaction_date?: string;
    status?: "pending" | "cancelled" | "completed";
    amount: number;
    description?: string;
  }
) =>
  api(`/accounts/${id}/withdrawals`, {
    method: "POST",
    body: JSON.stringify(body),
  });
