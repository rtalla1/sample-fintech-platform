import { getAccount, getPurchases } from "@/lib/nessie";
import CreatePurchase from "./create-purchase";
import Link from "next/link";

export const dynamic = "force-dynamic";

interface Account {
  _id: string;
  nickname?: string;
  type?: string;
  balance?: number;
}

interface Purchase {
  _id: string;
  purchase_date?: string;
  transaction_date?: string;
  amount?: number;
  description?: string;
  merchant?: string;
  type?: string;
}

export default async function TransactionsPage({
  params,
}: {
  params: { accountId: string };
}) {
  // Use real Nessie API
  let account: Account;
  let purchases: Purchase[] = [];

  try {
    const [accountResponse, purchasesResponse] = await Promise.all([
      getAccount(params.accountId),
      getPurchases(params.accountId).catch(() => []), // Handle missing endpoint gracefully
    ]);

    account = accountResponse;
    purchases = purchasesResponse.results || purchasesResponse || [];
  } catch (error) {
    console.error("Failed to fetch account data:", error);
    // Fallback account data
    account = {
      _id: params.accountId,
      nickname: "Account",
      type: "Unknown",
      balance: 0,
    };
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f0f7ff] to-white">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-[#004977] mb-2">
                {account.nickname ?? account.type ?? "Account"}
              </h1>
              <p className="text-[#737373] text-lg">
                Account ID: {account._id.slice(-8)}
              </p>
            </div>
            <Link
              href="/dashboard"
              className="btn-secondary flex items-center space-x-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              <span>Back to Accounts</span>
            </Link>
          </div>

          {/* Account Summary Card */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e5e5] mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-sm text-[#737373] mb-1">Account Type</div>
                <div className="text-lg font-semibold text-[#004977]">
                  {account.type ?? "Standard"}
                </div>
              </div>
              <div>
                <div className="text-sm text-[#737373] mb-1">
                  Available Balance
                </div>
                <div className="text-2xl font-bold text-[#10b981]">
                  ${account.balance?.toLocaleString() ?? "0.00"}
                </div>
              </div>
              <div>
                <div className="text-sm text-[#737373] mb-1">
                  Transaction Count
                </div>
                <div className="text-lg font-semibold text-[#0066a1]">
                  {purchases.length}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-[#004977] mb-4">
            Quick Actions
          </h2>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e5e5]">
            <CreatePurchase accountId={params.accountId} />
          </div>
        </div>

        {/* Transactions Table */}
        <section className="bg-white rounded-xl shadow-sm border border-[#e5e5e5] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e5e5e5]">
            <h2 className="text-xl font-semibold text-[#004977]">
              Transaction History
            </h2>
            <p className="text-sm text-[#737373] mt-1">
              All transactions for this account
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#f0f7ff]">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-[#004977]">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-[#004977]">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-[#004977]">
                    Description
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-[#004977]">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5e5]">
                {purchases.map((transaction, index) => (
                  <tr
                    key={transaction._id}
                    className="hover:bg-[#fafafa] transition-colors animate-slide-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <td className="px-6 py-4 text-sm text-[#737373]">
                      {new Date(
                        transaction.transaction_date ?? Date.now()
                      ).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          transaction.type === "deposit"
                            ? "bg-[#d1fae5] text-[#065f46]"
                            : transaction.type === "withdrawal"
                            ? "bg-[#fee2e2] text-[#991b1b]"
                            : "bg-[#e0efff] text-[#004977]"
                        }`}
                      >
                        {transaction.type || "Purchase"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-[#004977]">
                        {transaction.description || "Transaction"}
                      </div>
                      {transaction.merchant && (
                        <div className="text-xs text-[#737373]">
                          {transaction.merchant}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`text-sm font-semibold ${
                          transaction.type === "deposit"
                            ? "text-[#10b981]"
                            : "text-[#ef4444]"
                        }`}
                      >
                        {transaction.type === "deposit" ? "+" : "-"}$
                        {Number(transaction.amount ?? 0).toFixed(2)}
                      </span>
                    </td>
                  </tr>
                ))}
                {purchases.length === 0 && (
                  <tr>
                    <td className="px-6 py-12 text-center" colSpan={4}>
                      <div className="flex flex-col items-center space-y-4">
                        <div className="w-16 h-16 bg-[#f0f7ff] rounded-full flex items-center justify-center">
                          <svg
                            className="w-8 h-8 text-[#004977]"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-[#004977] mb-1">
                            No Transactions Yet
                          </h3>
                          <p className="text-[#737373]">
                            This account doesn&apos;t have any transactions yet.
                          </p>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
