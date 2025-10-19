"use client";

import { useState } from "react";

export default function PrivacyModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="text-[#0066a1] hover:text-[#004977] underline text-sm font-medium transition-colors"
      >
        View Our Privacy & Data Policy
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setIsOpen(false)}
        >
          {/* Modal Content */}
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#004977] to-[#0066a1] px-8 py-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Privacy & Data Policy
                </h2>
                <p className="text-blue-100 text-sm mt-1">
                  Last updated: January 19, 2025
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
                aria-label="Close modal"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto px-8 py-6 space-y-6 text-[#525252]">
              {/* Introduction */}
              <section>
                <p className="leading-relaxed">
                  At <strong className="text-[#004977]">Our Platform</strong>,
                  we value your privacy and are committed to transparency in how
                  we handle your information. This Privacy Policy describes our
                  practices regarding the collection, use, and disclosure of
                  information through our services. By using our platform, you
                  agree to the terms outlined herein.
                </p>
              </section>

              {/* Information We Collect */}
              <section>
                <h3 className="text-xl font-semibold text-[#004977] mb-3">
                  1. Information We May Collect
                </h3>
                <div className="space-y-3">
                  <p className="text-sm italic text-gray-600 mb-3">
                    We collect information necessary to provide our services,
                    which may include but is not limited to:
                  </p>
                  <div>
                    <h4 className="font-semibold text-[#004977] mb-2">
                      Account Information
                    </h4>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                      <li>
                        Basic profile data you provide during registration
                      </li>
                      <li>Contact details for service communications</li>
                      <li>Information necessary for account verification</li>
                      <li>Preferences and settings you configure</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#004977] mb-2">
                      Usage Information
                    </h4>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                      <li>Device and browser information for optimization</li>
                      <li>Log data and service interaction metrics</li>
                      <li>Performance and diagnostic data</li>
                      <li>Information from cookies and similar technologies</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#004977] mb-2">
                      Information from Third Parties
                    </h4>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                      <li>Data from our partners and service providers</li>
                      <li>Publicly available information</li>
                      <li>Analytics and marketing partners</li>
                      <li>Social media platforms when you connect accounts</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* How We Use Your Information */}
              <section>
                <h3 className="text-xl font-semibold text-[#004977] mb-3">
                  2. How We Use Your Information
                </h3>
                <p className="mb-2">
                  We may use the information we collect for various purposes,
                  including:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>
                    To provide, maintain, and improve our services and user
                    experience
                  </li>
                  <li>
                    To personalize content and features based on your
                    preferences
                  </li>
                  <li>
                    To communicate with you about products, services, and
                    promotional offers
                  </li>
                  <li>
                    For research and development, including analytics and
                    product enhancement
                  </li>
                  <li>
                    To ensure security and prevent fraud or unauthorized access
                  </li>
                  <li>
                    To comply with legal obligations and enforce our terms of
                    service
                  </li>
                  <li>
                    To deliver targeted advertising and measure campaign
                    effectiveness
                  </li>
                  <li>
                    For any other purpose with your consent or as permitted by
                    law
                  </li>
                </ul>
                <p className="mt-3 text-sm text-gray-600">
                  We may combine information from different sources to better
                  understand your needs and enhance our services.
                </p>
              </section>

              {/* Data Sharing */}
              <section>
                <h3 className="text-xl font-semibold text-[#004977] mb-3">
                  3. Information Sharing and Disclosure
                </h3>
                <p className="mb-2">
                  We may share information with third parties under certain
                  circumstances:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>
                    <strong>Business Partners:</strong> We work with various
                    partners and affiliates to deliver our services
                  </li>
                  <li>
                    <strong>Service Providers:</strong> Third-party vendors who
                    perform functions on our behalf
                  </li>
                  <li>
                    <strong>Advertising Partners:</strong> Companies that help
                    us deliver relevant advertisements
                  </li>
                  <li>
                    <strong>Analytics Providers:</strong> Partners who help us
                    understand how our services are used
                  </li>
                  <li>
                    <strong>Legal Compliance:</strong> When necessary to comply
                    with legal obligations or protect our rights
                  </li>
                  <li>
                    <strong>Business Transactions:</strong> In connection with
                    corporate transactions such as mergers or acquisitions
                  </li>
                  <li>
                    <strong>Aggregated Data:</strong> We may share anonymized or
                    aggregated information that does not identify you
                  </li>
                </ul>
                <p className="mt-3 text-sm text-gray-600">
                  These third parties may have their own privacy policies
                  governing how they use and disclose your information. We
                  encourage you to review their policies.
                </p>
              </section>

              {/* Data Security */}
              <section>
                <h3 className="text-xl font-semibold text-[#004977] mb-3">
                  4. Data Security
                </h3>
                <p className="mb-2">
                  We take reasonable measures to help protect your information
                  from unauthorized access, use, or disclosure. However, no
                  security system is impenetrable, and we cannot guarantee the
                  absolute security of your information.
                </p>
                <p className="mt-2 text-sm text-gray-600">
                  While we strive to use commercially acceptable means to
                  protect your data, transmission over the internet is never
                  completely secure. You use our services at your own risk.
                </p>
              </section>

              {/* Analytics & Cookies */}
              <section>
                <h3 className="text-xl font-semibold text-[#004977] mb-3">
                  5. Cookies and Tracking Technologies
                </h3>
                <p className="mb-2">
                  We and our partners use cookies, web beacons, pixels, and
                  other tracking technologies to collect information about your
                  browsing activities and preferences. This includes:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Persistent and session cookies</li>
                  <li>Local storage and similar technologies</li>
                  <li>Third-party tracking and analytics services</li>
                  <li>Advertising identifiers and tracking pixels</li>
                  <li>Cross-site tracking for advertising purposes</li>
                </ul>
                <p className="mt-3 text-sm text-gray-600">
                  Some of these technologies may track your activity across
                  other websites and services. You may adjust your browser
                  settings, but doing so may limit functionality. Note that our
                  partners may continue to collect information even if you opt
                  out.
                </p>
              </section>

              {/* Your Rights */}
              <section>
                <h3 className="text-xl font-semibold text-[#004977] mb-3">
                  6. Your Choices
                </h3>
                <p className="mb-2">
                  Depending on your location, you may have certain rights
                  regarding your information:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>
                    You may request access to information we maintain about you
                  </li>
                  <li>You may ask us to correct inaccurate information</li>
                  <li>
                    You may opt out of receiving promotional communications by
                    following unsubscribe instructions
                  </li>
                  <li>
                    You may disable cookies through your browser, though this
                    may affect functionality
                  </li>
                </ul>
                <p className="mt-3 text-sm text-gray-600">
                  To exercise these options, contact us at{" "}
                  <a
                    href="mailto:support@platform.com"
                    className="text-[#0066a1] hover:underline"
                  >
                    support@platform.com
                  </a>
                  . Please allow up to 30 days for us to respond. We may require
                  verification of your identity and may deny requests in certain
                  circumstances. Some information may be retained as required by
                  law or for legitimate business purposes.
                </p>
              </section>

              {/* Data Retention */}
              <section>
                <h3 className="text-xl font-semibold text-[#004977] mb-3">
                  7. Data Retention
                </h3>
                <p>
                  We retain information for as long as necessary to provide our
                  services, comply with legal obligations, resolve disputes, and
                  enforce our agreements. Retention periods vary based on the
                  type of information and how it is used. Even after you request
                  deletion, some information may be retained in backup systems
                  or as required by law.
                </p>
              </section>

              {/* International Transfers */}
              <section>
                <h3 className="text-xl font-semibold text-[#004977] mb-3">
                  8. International Data Transfers
                </h3>
                <p>
                  Your information may be transferred to, stored, and processed
                  in countries other than your own. These countries may have
                  different data protection laws. By using our services, you
                  consent to such transfers.
                </p>
              </section>

              {/* Children's Privacy */}
              <section>
                <h3 className="text-xl font-semibold text-[#004977] mb-3">
                  9. Children&apos;s Privacy
                </h3>
                <p>
                  Our services are intended for users 13 years and older. We do
                  not knowingly collect information from children under 13. If
                  you believe we have collected such information, please contact
                  us.
                </p>
              </section>

              {/* Changes to Policy */}
              <section>
                <h3 className="text-xl font-semibold text-[#004977] mb-3">
                  10. Changes to This Policy
                </h3>
                <p>
                  We may update this Privacy Policy at any time without prior
                  notice. Changes are effective immediately upon posting. We
                  encourage you to review this policy periodically. Your
                  continued use of our services constitutes acceptance of any
                  modifications.
                </p>
              </section>

              {/* Third-Party Links */}
              <section>
                <h3 className="text-xl font-semibold text-[#004977] mb-3">
                  11. Third-Party Services
                </h3>
                <p>
                  Our platform may contain links to third-party websites and
                  services. We are not responsible for their privacy practices
                  or content. We encourage you to review their privacy policies
                  before providing any information.
                </p>
              </section>

              {/* Contact */}
              <section className="bg-[#f0f7ff] rounded-lg p-6">
                <h3 className="text-xl font-semibold text-[#004977] mb-3">
                  Contact Information
                </h3>
                <p className="mb-3">
                  For questions about this Privacy Policy, please contact us:
                </p>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Email:</strong>{" "}
                    <a
                      href="mailto:support@platform.com"
                      className="text-[#0066a1] hover:underline"
                    >
                      support@platform.com
                    </a>
                  </p>
                  <p>
                    <strong>Online Form:</strong>{" "}
                    <span className="text-gray-600">
                      Available through your account settings
                    </span>
                  </p>
                </div>
                <p className="mt-3 text-xs text-gray-500">
                  Please note that response times may vary, and we cannot
                  guarantee a response to all inquiries.
                </p>
              </section>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 px-8 py-4 bg-gray-50 flex items-center justify-between">
              <p className="text-xs text-gray-600">
                © 2025 Generic Fintech Platform. All rights reserved.
              </p>
              <button
                onClick={() => setIsOpen(false)}
                className="btn-secondary text-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
