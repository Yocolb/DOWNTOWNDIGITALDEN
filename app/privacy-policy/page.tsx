import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Privacy Policy | Downtown Digital Den",
  description:
    "Privacy Policy for Downtown Digital Den, including how we handle Meta (Facebook) Platform data through our n8n automation services.",
}

const LAST_UPDATED = "July 13, 2026"

export default function PrivacyPolicyPage() {
  return (
    <>
      <main className="relative min-h-screen bg-black pt-28 pb-20">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-primary/10 to-transparent" />

        <div className="container relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-primary"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <header className="mb-12 border-b border-white/10 pb-8">
            <h1 className="text-4xl font-bold md:text-5xl">
              Privacy <span className="text-primary glow-text">Policy</span>
            </h1>
            <p className="mt-4 text-gray-400">Last updated: {LAST_UPDATED}</p>
          </header>

          <div className="legal-prose space-y-10 text-gray-300">
            <section>
              <p>
                Downtown Digital Den (&ldquo;<strong>Downtown Digital Den</strong>,&rdquo; &ldquo;<strong>we</strong>
                ,&rdquo; &ldquo;<strong>us</strong>,&rdquo; or &ldquo;<strong>our</strong>&rdquo;) respects your
                privacy. This Privacy Policy explains how we collect, use, store, share, and protect information in
                connection with:
              </p>
              <ul>
                <li>
                  our website at <strong>downtowndigitalden.com</strong> (the &ldquo;Site&rdquo;); and
                </li>
                <li>
                  our automation services, including a Meta (Facebook) content-posting application that we operate using{" "}
                  <strong>n8n</strong> workflow automation and the Meta Graph API (the &ldquo;Services&rdquo;).
                </li>
              </ul>
              <p>
                By using the Site or authorizing our application to connect to your Facebook or Instagram account, you
                agree to the practices described in this Privacy Policy.
              </p>
            </section>

            <section>
              <h2>1. Who we are</h2>
              <p>
                Downtown Digital Den is a limited liability company (LLC) organized in the State of North Dakota, USA.
                We are a digital agency that builds websites, automations, and AI agents, and we offer a membership
                program with free and paid tiers. For the purposes of applicable data protection laws, we act as the
                data controller for personal data processed through the Site and our membership, and as a service
                provider/processor when we operate automation workflows on behalf of our clients.
              </p>
              <p>
                <strong>Contact:</strong> 12 S Main St, Minot, ND 58701, USA &middot;{" "}
                <a href="mailto:downtowndigitalden@gmail.com">downtowndigitalden@gmail.com</a>
              </p>
            </section>

            <section>
              <h2>2. Information we collect</h2>

              <h3>2.1 Information you provide through the Site</h3>
              <p>
                When you submit our contact form or otherwise reach out about our services, we collect the{" "}
                <strong>name</strong>, <strong>email address</strong>, and <strong>message</strong> you provide (and any
                other details you choose to share) so that we can respond to and follow up on your inquiry. Because we
                offer digital services, we treat these submissions as potential sales inquiries.
              </p>

              <h3>2.2 Account, membership &amp; payment information</h3>
              <p>
                When you create an account or subscribe to a paid membership, we collect your <strong>name</strong>,{" "}
                <strong>email address</strong>, and authentication data. Passwords are stored in hashed form by our
                authentication provider (Supabase) and are never visible to us. If you purchase a membership, payment is
                processed by <strong>Stripe</strong>; we do <strong>not</strong> receive or store your full card number.
                We retain only limited billing information such as your Stripe customer ID, subscription status, plan,
                and renewal date.
              </p>

              <h3>2.3 Meta (Facebook &amp; Instagram) Platform data</h3>
              <p>
                Our automation application connects to Meta&rsquo;s platform through the Facebook Login and Graph API.
                When you (or a client on whose behalf we operate) authorize the application, we may access and process
                the following, strictly limited to the permissions you grant:
              </p>
              <ul>
                <li>
                  <strong>Basic account/profile information</strong> — the name and ID associated with the connecting
                  account, used to identify the authorizing user.
                </li>
                <li>
                  <strong>Facebook Page and Instagram account details</strong> — the Pages/accounts you manage, their
                  IDs, and metadata needed to publish on your behalf.
                </li>
                <li>
                  <strong>Page and user access tokens</strong> — the OAuth tokens issued by Meta that allow the
                  application to publish content to the Pages/accounts you authorize.
                </li>
                <li>
                  <strong>Content you schedule or publish</strong> — text, images, links, and media that you or your
                  automation workflow submit to be posted.
                </li>
                <li>
                  <strong>Publishing results and basic insights</strong> — the IDs and status of posts we create, and
                  limited engagement/insights data where you have granted the relevant permissions.
                </li>
              </ul>
              <p>
                We only request the minimum Meta permissions required to provide the posting functionality (for example,
                permissions such as <code>pages_manage_posts</code>, <code>pages_read_engagement</code>, and{" "}
                <code>pages_show_list</code>). We do not request access to private messages, friend lists, or data
                unrelated to publishing content.
              </p>

              <h3>2.4 Automatically collected information</h3>
              <p>
                Like most websites, our Site and hosting provider automatically collect limited technical data such as
                IP address, browser type, device information, and pages visited. We use Vercel Analytics to understand
                aggregate, privacy-friendly usage of the Site; it does not use cookies to track you across sites.
              </p>
            </section>

            <section>
              <h2>3. How we use information</h2>
              <ul>
                <li>To respond to inquiries you submit through the Site.</li>
                <li>
                  To create and manage your account and membership, process payments, and provide member-only content
                  and features.
                </li>
                <li>
                  To follow up about services you have expressed interest in, and — where permitted — to send occasional
                  updates about our services. You can opt out of marketing emails at any time via the unsubscribe link
                  or by contacting us.
                </li>
                <li>
                  To operate the automation Services — specifically, to publish and schedule content to the Facebook
                  Pages and Instagram accounts you have authorized.
                </li>
                <li>To maintain, secure, debug, and improve the Site and Services.</li>
                <li>To comply with legal obligations and enforce our terms.</li>
              </ul>
              <p>
                We do <strong>not</strong> sell your personal information or Meta Platform data, and we do{" "}
                <strong>not</strong> use Meta Platform data for advertising, profiling, or any purpose other than
                providing the publishing functionality you requested.
              </p>
            </section>

            <section>
              <h2>4. Use of Meta Platform data (Platform Terms compliance)</h2>
              <p>
                Our use and transfer of information received from the Meta APIs adhere to the{" "}
                <a
                  href="https://developers.facebook.com/terms/dfc_platform_terms/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Meta Platform Terms
                </a>{" "}
                and{" "}
                <a href="https://developers.facebook.com/devpolicy/" target="_blank" rel="noopener noreferrer">
                  Developer Policies
                </a>
                , including the Limited Use requirements. Meta Platform data is used solely to deliver and improve the
                posting features you authorize, is never sold or shared for advertising, and is retained only as long as
                needed for that purpose.
              </p>
            </section>

            <section>
              <h2>5. How we store and protect data</h2>
              <p>
                Automation workflows run on <strong>n8n</strong>, and application/account data (such as access tokens
                and configuration) is stored in a secured <strong>Supabase</strong> (PostgreSQL) database. Access tokens
                and other sensitive credentials are stored with access restricted to authorized administrators.
              </p>
              <p>
                Payments and subscription billing are handled by <strong>Stripe</strong>, a PCI-DSS compliant payment
                processor; card details are stored by Stripe, not by us.
              </p>
              <p>
                We apply reasonable technical and organizational safeguards — including encryption in transit (HTTPS),
                access controls, Row Level Security on our database, and administrator authentication — to protect data
                against unauthorized access, loss, or disclosure. No method of transmission or storage is 100% secure,
                and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2>6. How we share information</h2>
              <p>We share information only in the following limited circumstances:</p>
              <ul>
                <li>
                  <strong>Service providers</strong> that help us operate the Site and Services, including{" "}
                  <strong>Meta Platforms</strong> (to publish content), <strong>Stripe</strong> (payment processing and
                  subscription billing), <strong>Supabase</strong> (authentication and database), <strong>Vercel</strong>{" "}
                  (hosting and analytics), <strong>n8n</strong> (workflow automation), and <strong>Resend</strong>{" "}
                  (transactional email for the contact form). These providers process data on our behalf under their own
                  terms.
                </li>
                <li>
                  <strong>Legal reasons</strong> — when required by law, regulation, legal process, or governmental
                  request, or to protect the rights, property, or safety of Downtown Digital Den, our users, or others.
                </li>
                <li>
                  <strong>Business transfers</strong> — in connection with a merger, acquisition, or sale of assets, in
                  which case we will require the recipient to honor this Privacy Policy.
                </li>
              </ul>
            </section>

            <section>
              <h2>7. Data retention and deletion</h2>
              <p>
                We retain personal data and Meta Platform data only for as long as necessary to provide the Services or
                as required by law. Access tokens are deleted when you disconnect the application, revoke access, or
                request deletion.
              </p>
              <p>
                <strong>You can revoke our application&rsquo;s access at any time</strong> from your Facebook settings
                under <em>Settings &amp; Privacy → Settings → Business Integrations</em>, which immediately stops our
                ability to publish on your behalf.
              </p>
              <h3 id="data-deletion">How to request deletion of your data</h3>
              <p>
                To request deletion of the data associated with your account, email{" "}
                <a href="mailto:downtowndigitalden@gmail.com">downtowndigitalden@gmail.com</a> with the subject line{" "}
                <strong>&ldquo;Data Deletion Request&rdquo;</strong> and include the Facebook Page or account name
                connected to the application. We will delete the associated access tokens and stored Platform data
                within 30 days and confirm once completed.
              </p>
            </section>

            <section>
              <h2>8. Your rights</h2>
              <p>
                Depending on your location, you may have rights to access, correct, delete, or restrict the processing
                of your personal data, and to object to certain processing or withdraw consent. To exercise these
                rights, contact us at{" "}
                <a href="mailto:downtowndigitalden@gmail.com">downtowndigitalden@gmail.com</a>. We will respond in
                accordance with applicable law.
              </p>
            </section>

            <section>
              <h2>9. Children&rsquo;s privacy</h2>
              <p>
                Our Site and Services are not directed to children under 13 (or the minimum age required in your
                jurisdiction), and we do not knowingly collect personal data from children. If you believe a child has
                provided us personal data, please contact us and we will delete it.
              </p>
            </section>

            <section>
              <h2>10. Governing law &amp; international users</h2>
              <p>
                This Privacy Policy and any dispute relating to it are governed by the laws of the State of North
                Dakota, USA, without regard to its conflict-of-laws principles.
              </p>
              <p>
                We are based in the United States and process data there. If you access the Services from outside the
                United States, you understand that your information may be transferred to and processed in the United
                States, which may have different data protection rules than your country.
              </p>
            </section>

            <section>
              <h2>11. Changes to this policy</h2>
              <p>
                We may update this Privacy Policy from time to time. When we do, we will revise the &ldquo;Last
                updated&rdquo; date above and, where appropriate, provide additional notice. Your continued use of the
                Site or Services after changes take effect constitutes acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2>12. Contact us</h2>
              <p>If you have questions or requests regarding this Privacy Policy or your data, contact us at:</p>
              <p>
                <strong>Downtown Digital Den</strong>
                <br />
                12 S Main St, Minot, ND 58701, USA
                <br />
                <a href="mailto:downtowndigitalden@gmail.com">downtowndigitalden@gmail.com</a>
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
