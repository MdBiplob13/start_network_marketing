
import React from "react";
import Link from "next/link";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";

const sections = [
  { id: "introduction", title: "1. Introduction" },
  { id: "eligibility", title: "2. Eligibility" },
  { id: "accounts", title: "3. Account Registration" },
  { id: "products", title: "4. Products & Orders" },
  { id: "payments", title: "5. Payments & Pricing" },
  { id: "affiliate", title: "6. Affiliate Program" },
  { id: "commissions", title: "7. Commissions & Earnings" },
  { id: "conduct", title: "8. User Responsibilities" },
  { id: "intellectual", title: "9. Intellectual Property" },
  { id: "returns", title: "10. Returns & Refunds" },
  { id: "termination", title: "11. Account Termination" },
  { id: "liability", title: "12. Limitation of Liability" },
  { id: "changes", title: "13. Changes to Terms" },
  { id: "contact", title: "14. Contact Information" },
];

function LegalSection({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-28 border-b border-gray-100 pb-8 mb-8 last:border-0">
      <h2 className="text-xl sm:text-2xl font-bold text-[#173B2B] mb-4">
        {title}
      </h2>
      <div className="text-gray-600 text-sm sm:text-base leading-8 space-y-4">
        {children}
      </div>
    </section>
  );
}

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#FAF9F2] min-h-screen pb-20">
        {/* Page Header */}
        <div className="bg-[#14583C] text-white relative overflow-hidden">
          <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full border-[55px] border-white/5" />
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 relative z-10">
            <p className="text-[#F5C542] text-sm font-bold tracking-[0.2em] uppercase">
              Legal Information
            </p>

            <h1 className="text-4xl sm:text-5xl font-bold mt-4">
              Terms & Conditions
            </h1>

            <p className="text-white/70 max-w-2xl mt-5 leading-7">
              Please read these terms carefully before using our platform,
              purchasing products, or participating in our affiliate program.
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
                    Looking for our privacy practices?
                  </p>
                  <Link
                    href="/pages/privacy"
                    className="text-sm font-bold text-[#278453] hover:underline"
                  >
                    Read Privacy Policy →
                  </Link>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <article className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-10 lg:p-12">

              <div className="bg-[#FAF9F2] border-l-4 border-[#278453] rounded-r-xl p-5 mb-10">
                <p className="text-sm leading-7 text-[#315642]">
                  Welcome to Start Network Marketing. These Terms & Conditions
                  govern your access to and use of our website, services,
                  products, and affiliate features. By using our platform,
                  you acknowledge that you have read and understood these terms.
                </p>
              </div>

              <LegalSection id="introduction" title="1. Introduction">
                <p>
                  Welcome to Start Network Marketing ("we", "our", or "us").
                  These Terms & Conditions establish the rules and guidelines
                  for using our website, shopping platform, and related services.
                </p>
                <p>
                  By accessing our website, creating an account, purchasing
                  products, or joining our affiliate program, you agree to
                  comply with these terms.
                </p>
                <p>
                  If you do not agree with these terms, please discontinue
                  using our services.
                </p>
              </LegalSection>

              <LegalSection id="eligibility" title="2. Eligibility">
                <p>
                  You must meet the legal age and other eligibility requirements
                  applicable in your jurisdiction to create an account or
                  participate in our services.
                </p>
                <p>
                  You are responsible for ensuring that your use of our
                  platform complies with applicable laws and regulations.
                </p>
                <p>
                  We reserve the right to restrict access where participation
                  is not legally permitted.
                </p>
              </LegalSection>

              <LegalSection id="accounts" title="3. Account Registration">
                <p>
                  Certain features require you to create a personal account.
                  During registration, you agree to provide accurate,
                  complete, and up-to-date information.
                </p>
                <p>
                  You are responsible for maintaining the confidentiality
                  of your login credentials and for activities conducted
                  through your account.
                </p>
                <p>
                  Please notify us promptly if you suspect unauthorized
                  access to your account.
                </p>
                <p>
                  Accounts must not be created using false identities or
                  another person's information without authorization.
                </p>
              </LegalSection>

              <LegalSection id="products" title="4. Products & Orders">
                <p>
                  Our platform may offer products from different categories
                  for customers to browse and purchase.
                </p>
                <p>
                  We make reasonable efforts to display accurate product
                  descriptions, photographs, availability, and pricing.
                  However, minor differences in product appearance or
                  presentation may occur.
                </p>
                <p>
                  All orders are subject to product availability and order
                  confirmation. We reserve the right to cancel or reject
                  orders where necessary, subject to applicable consumer
                  protection laws.
                </p>
                <p>
                  Customers are responsible for providing accurate delivery
                  information when placing orders.
                </p>
              </LegalSection>

              <LegalSection id="payments" title="5. Payments & Pricing">
                <p>
                  Product prices, applicable taxes, shipping charges, and
                  other fees will be presented during the purchasing process
                  where applicable.
                </p>
                <p>
                  Available payment methods will be displayed at checkout.
                  Customers must use valid and authorized payment methods.
                </p>
                <p>
                  We reserve the right to correct pricing errors and update
                  product prices, subject to applicable law and any confirmed
                  order obligations.
                </p>
              </LegalSection>

              <LegalSection id="affiliate" title="6. Affiliate Program">
                <p>
                  Our platform may offer an affiliate program that allows
                  eligible members to promote products and refer potential
                  customers.
                </p>
                <p>
                  Affiliate participation may be subject to additional
                  program rules, verification requirements, and eligibility
                  conditions.
                </p>
                <p>
                  Affiliates must promote products honestly and must not
                  make misleading claims about product benefits, company
                  services, or potential earnings.
                </p>
                <p>
                  Affiliates must not use spam, deceptive advertising,
                  unauthorized account access, or other prohibited
                  promotional practices.
                </p>
                <p>
                  We may suspend or remove affiliate privileges when an
                  affiliate violates these terms or applicable program rules.
                </p>
              </LegalSection>

              <LegalSection id="commissions" title="7. Commissions & Earnings">
                <p>
                  Affiliate commissions, where offered, are determined
                  according to the applicable affiliate compensation plan.
                </p>
                <p>
                  Commission eligibility may depend on qualifying purchases,
                  verified transactions, payment completion, and other
                  program requirements.
                </p>
                <p>
                  Returns, refunds, chargebacks, fraudulent transactions,
                  and cancelled orders may affect commission eligibility
                  or previously credited amounts, as described in the
                  applicable compensation plan.
                </p>
                <p>
                  No income or earnings are guaranteed. Individual results
                  may vary based on effort, experience, market conditions,
                  customer demand, and other factors.
                </p>
                <p>
                  Members should not interpret participation in the
                  affiliate program as a promise of employment, guaranteed
                  profit, or financial return.
                </p>
              </LegalSection>

              <LegalSection id="conduct" title="8. User Responsibilities">
                <p>When using our platform, you agree not to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Use our services for unlawful or fraudulent activities.</li>
                  <li>Provide false, misleading, or inaccurate information.</li>
                  <li>Attempt to access another user's account without permission.</li>
                  <li>Disrupt, damage, or interfere with our website or systems.</li>
                  <li>Publish misleading product or earnings claims.</li>
                  <li>Violate the rights of other users or third parties.</li>
                  <li>Use unauthorized methods to manipulate orders or commissions.</li>
                </ul>
              </LegalSection>

              <LegalSection id="intellectual" title="9. Intellectual Property">
                <p>
                  Website content, branding, graphics, logos, text,
                  design elements, and other materials may be protected
                  by intellectual property laws.
                </p>
                <p>
                  Unless otherwise stated, these materials belong to
                  Start Network Marketing or their respective rights holders.
                </p>
                <p>
                  You may not reproduce, distribute, modify, or commercially
                  exploit protected materials without appropriate permission.
                </p>
              </LegalSection>

              <LegalSection id="returns" title="10. Returns & Refunds">
                <p>
                  Product returns, exchanges, cancellations, and refunds
                  are handled according to our applicable return and refund
                  policy and the consumer protection laws of the relevant
                  jurisdiction.
                </p>
                <p>
                  Specific return periods, eligibility requirements,
                  product exclusions, and refund processing methods should
                  be reviewed in the applicable policy before making a purchase.
                </p>
                <p>
                  Nothing in these terms is intended to limit any
                  non-excludable consumer rights.
                </p>
              </LegalSection>

              <LegalSection id="termination" title="11. Account Termination">
                <p>
                  We may suspend or terminate accounts that violate these
                  terms, misuse our services, engage in fraudulent activities,
                  or create risks for our platform or community.
                </p>
                <p>
                  Users may request account closure by contacting our support
                  team. Certain information may need to be retained where
                  required by law or for legitimate business purposes.
                </p>
              </LegalSection>

              <LegalSection id="liability" title="12. Limitation of Liability">
                <p>
                  To the extent permitted by applicable law, we are not
                  responsible for indirect, incidental, special, or
                  consequential losses arising from the use of our platform.
                </p>
                <p>
                  We do not guarantee uninterrupted or error-free access
                  to our website and services.
                </p>
                <p>
                  Nothing in these terms excludes or limits liability
                  that cannot legally be excluded or limited.
                </p>
              </LegalSection>

              <LegalSection id="changes" title="13. Changes to Terms">
                <p>
                  We may update these Terms & Conditions from time to time
                  to reflect changes in our services, business practices,
                  or applicable legal requirements.
                </p>
                <p>
                  Updated terms will be published on this page with a revised
                  update date. Continued use of our services after changes
                  take effect constitutes acceptance where legally permitted.
                </p>
              </LegalSection>

              <LegalSection id="contact" title="14. Contact Information">
                <p>
                  If you have questions about these Terms & Conditions,
                  please contact our support team.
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
              </LegalSection>

              <div className="bg-[#14583C] rounded-2xl p-6 sm:p-8 text-white mt-8">
                <h3 className="text-xl font-bold">
                  Your Privacy Matters
                </h3>
                <p className="text-white/70 text-sm mt-2 leading-6">
                  Learn how we collect, use, and protect your personal
                  information when you use our platform.
                </p>
                <Link
                  href="/pages/privacy"
                  className="inline-flex mt-5 bg-[#F5C542] text-[#173B2B] px-5 py-3 rounded-lg font-bold text-sm hover:bg-white transition"
                >
                  Read Privacy Policy →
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
