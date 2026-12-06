
import React from "react";
import Link from "next/link";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";

const sections = [
  { id: "overview", title: "1. Privacy Overview" },
  { id: "information", title: "2. Information We Collect" },
  { id: "collection", title: "3. How We Collect Information" },
  { id: "usage", title: "4. How We Use Information" },
  { id: "affiliate", title: "5. Affiliate Information" },
  { id: "payments", title: "6. Payments & Transactions" },
  { id: "sharing", title: "7. Information Sharing" },
  { id: "cookies", title: "8. Cookies & Tracking" },
  { id: "security", title: "9. Data Security" },
  { id: "retention", title: "10. Data Retention" },
  { id: "rights", title: "11. Your Privacy Rights" },
  { id: "children", title: "12. Children's Privacy" },
  { id: "thirdparty", title: "13. Third-Party Services" },
  { id: "updates", title: "14. Policy Updates" },
  { id: "contact", title: "15. Contact Us" },
];

function PrivacySection({ id, title, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-b border-gray-100 pb-8 mb-8 last:border-0"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-[#173B2B] mb-4">
        {title}
      </h2>
      <div className="text-gray-600 text-sm sm:text-base leading-8 space-y-4">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#FAF9F2] min-h-screen pb-20">

        {/* Page Header */}
        <div className="bg-[#14583C] text-white relative overflow-hidden">
          <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full border-[55px] border-white/5" />

          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 relative z-10">
            <p className="text-[#F5C542] text-sm font-bold tracking-[0.2em] uppercase">
              Your Data. Your Privacy.
            </p>

            <h1 className="text-4xl sm:text-5xl font-bold mt-4">
              Privacy Policy
            </h1>

            <p className="text-white/70 max-w-2xl mt-5 leading-7">
              Your trust matters to us. Learn how we collect, use, store,
              and protect your personal information when you use our platform.
            </p>

            <p className="text-white/50 text-sm mt-6">
              Last Updated: December 6, 2026
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-12">
          <div className="grid lg:grid-cols-[280px_1fr] gap-8 items-start">

            {/* Sidebar Navigation */}
            <aside className="lg:sticky lg:top-8">
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h3 className="text-[#173B2B] font-bold text-lg mb-5">
                  On This Page
                </h3>

                <nav className="space-y-1">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block text-sm text-gray-500 hover:text-[#278453] hover:bg-[#278453]/5 px-3 py-2 rounded-lg transition"
                    >
                      {section.title}
                    </a>
                  ))}
                </nav>

                <div className="mt-6 pt-5 border-t border-gray-100">
                  <p className="text-sm text-gray-500 mb-3">
                    Want to understand our platform rules?
                  </p>
                  <Link
                    href="/pages/terms"
                    className="text-sm font-bold text-[#278453] hover:underline"
                  >
                    Read Terms & Conditions →
                  </Link>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <article className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-10 lg:p-12">

              <div className="bg-[#FAF9F2] border-l-4 border-[#278453] rounded-r-xl p-5 mb-10">
                <p className="text-sm leading-7 text-[#315642]">
                  At Start Network Marketing, we respect your privacy.
                  This policy describes the types of personal information
                  that may be collected through our website and services,
                  why we use it, and the choices available to you.
                </p>
              </div>

              <PrivacySection id="overview" title="1. Privacy Overview">
                <p>
                  This Privacy Policy applies to visitors, registered
                  customers, affiliates, and other individuals who interact
                  with Start Network Marketing ("we", "our", or "us").
                </p>
                <p>
                  We aim to handle personal information responsibly and
                  in accordance with applicable privacy and data protection
                  laws.
                </p>
                <p>
                  By using our platform, you acknowledge that you have
                  reviewed this policy. Where consent is legally required,
                  we will request it separately.
                </p>
              </PrivacySection>

              <PrivacySection id="information" title="2. Information We Collect">
                <p>
                  Depending on how you use our platform, we may collect
                  the following categories of information:
                </p>

                <div className="space-y-4">
                  <div className="bg-[#FAF9F2] rounded-xl p-5">
                    <h3 className="font-bold text-[#173B2B]">
                      Personal Information
                    </h3>
                    <ul className="list-disc pl-5 mt-3 space-y-1">
                      <li>Full name</li>
                      <li>Email address</li>
                      <li>Phone number</li>
                      <li>Account registration details</li>
                    </ul>
                  </div>

                  <div className="bg-[#FAF9F2] rounded-xl p-5">
                    <h3 className="font-bold text-[#173B2B]">
                      Order & Transaction Information
                    </h3>
                    <ul className="list-disc pl-5 mt-3 space-y-1">
                      <li>Products purchased</li>
                      <li>Order history and transaction references</li>
                      <li>Billing and delivery information</li>
                      <li>Payment status and refund records</li>
                    </ul>
                  </div>

                  <div className="bg-[#FAF9F2] rounded-xl p-5">
                    <h3 className="font-bold text-[#173B2B]">
                      Affiliate Information
                    </h3>
                    <ul className="list-disc pl-5 mt-3 space-y-1">
                      <li>Affiliate account details</li>
                      <li>Referral identifiers and referral activity</li>
                      <li>Eligible sales and commission records</li>
                      <li>Program participation information</li>
                    </ul>
                  </div>

                  <div className="bg-[#FAF9F2] rounded-xl p-5">
                    <h3 className="font-bold text-[#173B2B]">
                      Technical Information
                    </h3>
                    <ul className="list-disc pl-5 mt-3 space-y-1">
                      <li>IP address</li>
                      <li>Browser and device information</li>
                      <li>Website usage and interaction data</li>
                      <li>Cookies and similar tracking information</li>
                    </ul>
                  </div>
                </div>

                <p>
                  We collect only information that is relevant to the
                  purposes described in this policy, subject to applicable law.
                </p>
              </PrivacySection>

              <PrivacySection id="collection" title="3. How We Collect Information">
                <p>Information may be collected through:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Account registration and profile forms.</li>
                  <li>Product purchases and checkout processes.</li>
                  <li>Affiliate program registration and activities.</li>
                  <li>Customer support requests and communications.</li>
                  <li>Cookies and website analytics technologies.</li>
                  <li>Service providers that support our platform.</li>
                </ul>
                <p>
                  We may also receive information from third parties where
                  permitted by law and relevant to the services we provide.
                </p>
              </PrivacySection>

              <PrivacySection id="usage" title="4. How We Use Information">
                <p>We may use personal information to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Create and manage customer and affiliate accounts.</li>
                  <li>Process orders, payments, returns, and deliveries.</li>
                  <li>Manage affiliate referrals and commission records.</li>
                  <li>Provide customer service and technical support.</li>
                  <li>Send important account and order notifications.</li>
                  <li>Improve our website, products, and user experience.</li>
                  <li>Prevent fraud and protect platform security.</li>
                  <li>Meet applicable legal and regulatory obligations.</li>
                  <li>Send promotional communications where permitted.</li>
                </ul>
                <p>
                  You may opt out of marketing communications using the
                  available unsubscribe options, where applicable.
                </p>
              </PrivacySection>

              <PrivacySection id="affiliate" title="5. Affiliate Information">
                <p>
                  If you join our affiliate program, we may process
                  additional information necessary to operate the program.
                </p>
                <p>This may include:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Your affiliate identification or referral code.</li>
                  <li>Referral and qualifying transaction records.</li>
                  <li>Commission calculations and payment status.</li>
                  <li>Affiliate account activity and program compliance.</li>
                </ul>
                <p>
                  This information helps us attribute eligible referrals,
                  calculate commissions, detect suspicious activity, and
                  administer the affiliate program.
                </p>
                <p>
                  Affiliate information is handled in accordance with
                  applicable privacy requirements and our affiliate program
                  rules.
                </p>
              </PrivacySection>

              <PrivacySection id="payments" title="6. Payments & Transactions">
                <p>
                  Payments may be processed through third-party payment
                  providers. When you make a payment, the relevant provider
                  may collect and process payment information under its
                  own privacy policy.
                </p>
                <p>
                  We may receive transaction details such as payment status,
                  transaction references, amounts, and related order records.
                </p>
                <p>
                  We do not claim to store full payment card details unless
                  our actual payment infrastructure and security practices
                  specifically support that activity.
                </p>
              </PrivacySection>

              <PrivacySection id="sharing" title="7. Information Sharing">
                <p>
                  We do not sell personal information as part of our
                  ordinary business practices.
                </p>
                <p>We may share relevant information with:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Service Providers:</strong> Companies that help
                    operate our website, hosting, analytics, and customer support.
                  </li>
                  <li>
                    <strong>Payment Providers:</strong> Providers that
                    facilitate transactions and payment processing.
                  </li>
                  <li>
                    <strong>Delivery Partners:</strong> Services responsible
                    for delivering purchased products.
                  </li>
                  <li>
                    <strong>Legal Authorities:</strong> Where disclosure
                    is required or legally permitted.
                  </li>
                  <li>
                    <strong>Business Transfers:</strong> In connection with
                    a merger, acquisition, restructuring, or sale of assets,
                    subject to applicable law.
                  </li>
                </ul>
                <p>
                  We aim to limit shared information to what is reasonably
                  necessary for the relevant purpose.
                </p>
              </PrivacySection>

              <PrivacySection id="cookies" title="8. Cookies & Tracking">
                <p>
                  Our website may use cookies and similar technologies to
                  improve website functionality and understand how visitors
                  interact with our platform.
                </p>
                <p>These technologies may help us:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Remember user preferences.</li>
                  <li>Maintain essential website functionality.</li>
                  <li>Understand website traffic and performance.</li>
                  <li>Improve the overall browsing experience.</li>
                </ul>
                <p>
                  You may manage cookies through your browser settings.
                  Some website features may not function correctly if
                  certain cookies are disabled.
                </p>
                <p>
                  Where required, we will request consent before using
                  non-essential cookies or tracking technologies.
                </p>
              </PrivacySection>

              <PrivacySection id="security" title="9. Data Security">
                <p>
                  We take reasonable technical and organizational measures
                  designed to protect personal information from unauthorized
                  access, misuse, alteration, disclosure, or loss.
                </p>
                <p>
                  However, no online platform or electronic transmission
                  method can be guaranteed to be completely secure.
                </p>
                <p>
                  Users should also protect their passwords and notify us
                  if they suspect unauthorized access to their accounts.
                </p>
              </PrivacySection>

              <PrivacySection id="retention" title="10. Data Retention">
                <p>
                  We retain personal information for as long as reasonably
                  necessary to fulfill the purposes described in this policy.
                </p>
                <p>
                  Retention periods may depend on account activity,
                  transaction records, customer support requirements,
                  legal obligations, dispute resolution, and security needs.
                </p>
                <p>
                  When information is no longer needed, we will take
                  appropriate steps to delete or anonymize it where
                  reasonably possible and legally permitted.
                </p>
              </PrivacySection>

              <PrivacySection id="rights" title="11. Your Privacy Rights">
                <p>
                  Depending on your location and applicable privacy laws,
                  you may have rights regarding your personal information,
                  including:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Requesting access to personal information.</li>
                  <li>Requesting correction of inaccurate information.</li>
                  <li>Requesting deletion of eligible personal information.</li>
                  <li>Objecting to or restricting certain processing.</li>
                  <li>Withdrawing consent where processing relies on consent.</li>
                  <li>Requesting a copy of certain personal information.</li>
                  <li>Opting out of marketing communications.</li>
                </ul>
                <p>
                  Some requests may be limited by legal obligations,
                  security requirements, or other applicable exceptions.
                </p>
                <p>
                  To make a privacy request, contact us using the
                  information provided below.
                </p>
              </PrivacySection>

              <PrivacySection id="children" title="12. Children's Privacy">
                <p>
                  Our platform is not intended for individuals who are
                  below the minimum age required to use our services
                  under applicable law.
                </p>
                <p>
                  We do not knowingly collect personal information from
                  children in violation of applicable legal requirements.
                </p>
                <p>
                  If you believe a child has provided personal information
                  without appropriate authorization, please contact us.
                </p>
              </PrivacySection>

              <PrivacySection id="thirdparty" title="13. Third-Party Services">
                <p>
                  Our website may contain links to third-party websites,
                  payment services, or other external platforms.
                </p>
                <p>
                  These third parties operate under their own privacy
                  policies and practices. We encourage you to review
                  their policies before providing personal information.
                </p>
                <p>
                  We are not responsible for the privacy practices of
                  independent third-party websites.
                </p>
              </PrivacySection>

              <PrivacySection id="updates" title="14. Policy Updates">
                <p>
                  We may update this Privacy Policy to reflect changes
                  in our services, technology, business operations,
                  or applicable legal requirements.
                </p>
                <p>
                  Any revised version will be published on this page
                  with an updated revision date.
                </p>
                <p>
                  Where required by law, we will provide additional
                  notice or request consent for material changes.
                </p>
              </PrivacySection>

              <PrivacySection id="contact" title="15. Contact Us">
                <p>
                  If you have questions, concerns, or requests regarding
                  this Privacy Policy or the handling of your personal
                  information, please contact us.
                </p>

                <div className="bg-[#FAF9F2] rounded-xl p-5 space-y-2">
                  <p className="font-bold text-[#173B2B]">
                    Start Network Marketing
                  </p>
                  <p>
                    Email:{" "}
                    <a
                      href="mailto:YOUR_SUPPORT_EMAIL"
                      className="text-[#278453] font-semibold"
                    >
                      YOUR_SUPPORT_EMAIL
                    </a>
                  </p>
                  <p>Address: YOUR_BUSINESS_ADDRESS</p>
                </div>
              </PrivacySection>

              <div className="bg-[#14583C] rounded-2xl p-6 sm:p-8 text-white mt-8">
                <h3 className="text-xl font-bold">
                  Thank You for Trusting Us
                </h3>
                <p className="text-white/70 text-sm mt-2 leading-6">
                  We appreciate being part of your journey. Your trust
                  and privacy are important to our community.
                </p>
                <Link
                  href="/pages/terms"
                  className="inline-flex mt-5 bg-[#F5C542] text-[#173B2B] px-5 py-3 rounded-lg font-bold text-sm hover:bg-white transition"
                >
                  View Terms & Conditions →
                </Link>
              </div>

            </article>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
