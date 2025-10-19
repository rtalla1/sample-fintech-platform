export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f0f7ff] to-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          {/* Hero Section */}
          <div className="space-y-6">
            {/* Demo Badge */}
            <div className="inline-flex items-center gap-2 bg-[#004977] text-white px-4 py-2 rounded-full text-sm font-medium">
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
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              Demo Account: John Doe
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-[#004977] leading-tight">
              Modern Banking
              <span className="block text-[#0066a1]">Made Simple</span>
            </h1>
            <p className="text-xl text-[#525252] max-w-2xl mx-auto leading-relaxed">
              Experience the future of financial services with our intuitive
              platform powered by Capital One&apos;s Nessie API.
            </p>

            {/* Customer Info Card */}
            <div className="bg-white border border-[#e5e5e5] rounded-xl p-6 max-w-md mx-auto text-left shadow-sm">
              <h3 className="text-sm font-semibold text-[#004977] mb-3 uppercase tracking-wide">
                Simulated Customer Profile
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#737373]">Name:</span>
                  <span className="font-medium text-[#004977]">John Doe</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#737373]">Location:</span>
                  <span className="font-medium text-[#004977]">
                    Lynch Station, VA
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#737373]">Accounts:</span>
                  <span className="font-medium text-[#10b981]">8 Active</span>
                </div>
              </div>
              <p className="mt-4 text-xs text-[#a3a3a3] italic">
                This is a demonstration using sandbox data from the Nessie API.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="space-y-6">
            <a
              href="/dashboard"
              className="btn-primary text-lg px-8 py-4 inline-block"
            >
              View John's Accounts →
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

          {/* Footer with Privacy Link */}
          <div className="mt-16 pt-8 border-t border-[#e5e5e5]">
            <div className="flex flex-col items-center space-y-4">
              <div className="flex items-center space-x-6 text-sm text-[#737373]">
                <span>© Generic Fintech Platform</span>
                <span>•</span>
                <a
                  href="/privacy-policy.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0066a1] hover:text-[#004977] underline font-medium transition-colors"
                >
                  Privacy & Data Policy
                </a>
              </div>
              <p className="text-xs text-[#a3a3a3] max-w-2xl">
                This is a demonstration platform powered by Capital One&apos;s
                Nessie API sandbox.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
