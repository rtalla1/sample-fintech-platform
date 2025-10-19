import { getAccounts } from "@/lib/nessie";
import Link from "next/link";

export const dynamic = "force-dynamic";

interface Account {
  _id: string;
  nickname?: string;
  type?: string;
  balance?: number;
  customer_id?: string;
}

// Filter to specific customer
const TARGET_CUSTOMER_ID = "56c66be5a73e492741507273";

export default async function Dashboard() {
  // Use real Nessie API and filter by customer ID
  let accounts: Account[] = [];
  let totalAccounts = 0;
  try {
    // Fetch accounts
    const response = await getAccounts();
    const allAccounts = response.results || response;

    // Filter by customer ID
    const filteredAccounts = Array.isArray(allAccounts)
      ? allAccounts.filter(
          (account: Account) => account.customer_id === TARGET_CUSTOMER_ID
        )
      : [];

    totalAccounts = filteredAccounts.length;
    accounts = filteredAccounts;
  } catch (error) {
    console.error("Failed to fetch accounts:", error);
    // Fallback to empty array to show error state
  }
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f0f7ff] to-white">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-[#004977] mb-2">
                John's Accounts
              </h1>
              <p className="text-[#737373] text-lg">
                {totalAccounts} active account{totalAccounts !== 1 ? "s" : ""} •
                Lynch Station, VA
              </p>
            </div>
            <Link
              href="/"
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
              <span>Back to Home</span>
            </Link>
          </div>

          {/* Stats Bar */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e5e5]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#004977]">
                  {totalAccounts.toLocaleString()}
                </div>
                <div className="text-sm text-[#737373]">Total Accounts</div>
                <div className="text-xs text-[#737373] mt-1">
                  Showing {accounts.length} of {totalAccounts.toLocaleString()}
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#10b981]">
                  $
                  {(() => {
                    const total = accounts.reduce((sum, acc) => {
                      const balance = acc.balance || 0;
                      // Cap individual account balance to prevent huge numbers
                      return sum + Math.min(balance, 1000000);
                    }, 0);
                    return total.toLocaleString();
                  })()}
                </div>
                <div className="text-sm text-[#737373]">Total Balance</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#0066a1]">
                  Real-time
                </div>
                <div className="text-sm text-[#737373]">Data Sync</div>
              </div>
            </div>
          </div>
        </header>

        {/* Accounts Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {accounts.map((account) => (
            <div key={account._id} className="card group cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#004977] to-[#0066a1] rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                    />
                  </svg>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[#737373] uppercase tracking-wide">
                    Account Type
                  </div>
                  <div className="text-sm font-medium text-[#004977]">
                    {account.type ?? "Standard"}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="text-xl font-semibold text-[#004977] mb-1">
                    {account.nickname ?? account.type ?? "Account"}
                  </h3>
                  <p className="text-sm text-[#737373]">
                    Account ID: {account._id.slice(-8)}
                  </p>
                </div>

                <div className="bg-[#f0f7ff] rounded-lg p-4">
                  <div className="text-sm text-[#737373] mb-1">
                    Available Balance
                  </div>
                  <div className="text-2xl font-bold text-[#004977]">
                    ${account.balance?.toLocaleString() ?? "0.00"}
                  </div>
                </div>

                <Link
                  href={`/transactions/${account._id}`}
                  className="btn-primary w-full text-center block"
                >
                  View Transactions
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {accounts.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-[#f0f7ff] rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-12 h-12 text-[#004977]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#004977] mb-2">
              No Accounts Found
            </h3>
            <p className="text-[#737373] mb-6">
              It looks like there are no accounts available at the moment.
            </p>
            <button className="btn-primary">Refresh Accounts</button>
          </div>
        )}
      </div>
    </main>
  );
}
