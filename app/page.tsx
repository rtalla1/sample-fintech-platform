export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f0f7ff] to-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          {/* Hero Section */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-[#004977] leading-tight">
              Modern Banking
              <span className="block text-[#0066a1]">Made Simple</span>
            </h1>
            <p className="text-xl text-[#525252] max-w-2xl mx-auto leading-relaxed">
              Experience the future of financial services with our intuitive
              platform powered by Capital One&apos;s innovative Nessie API.
            </p>
          </div>

          {/* CTA Section */}
          <div className="space-y-6">
            <a
              href="/dashboard"
              className="btn-primary text-lg px-8 py-4 inline-block"
            >
              Explore Your Accounts
            </a>
            <div className="flex items-center justify-center space-x-8 text-sm text-[#737373]">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[#10b981] rounded-full"></div>
                <span>Secure</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[#10b981] rounded-full"></div>
                <span>Real-time</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[#10b981] rounded-full"></div>
                <span>Innovative</span>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="card text-center space-y-4">
              <div className="w-12 h-12 bg-[#004977] rounded-lg flex items-center justify-center mx-auto">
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
              <h3 className="text-xl font-semibold text-[#004977]">
                Account Management
              </h3>
              <p className="text-[#737373]">
                View and manage all your accounts in one place with real-time
                balance updates.
              </p>
            </div>

            <div className="card text-center space-y-4">
              <div className="w-12 h-12 bg-[#004977] rounded-lg flex items-center justify-center mx-auto">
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
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#004977]">
                Transaction History
              </h3>
              <p className="text-[#737373]">
                Track all your transactions with detailed insights and
                categorization.
              </p>
            </div>

            <div className="card text-center space-y-4">
              <div className="w-12 h-12 bg-[#004977] rounded-lg flex items-center justify-center mx-auto">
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
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#004977]">
                Instant Payments
              </h3>
              <p className="text-[#737373]">
                Make secure payments and transfers with our advanced payment
                processing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
