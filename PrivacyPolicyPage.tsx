import { ArrowLeft } from 'lucide-react';
import { APP_CONFIG, AppRoute } from '../config/appConfig';

interface PrivacyPolicyPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function PrivacyPolicyPage({ onNavigate }: PrivacyPolicyPageProps) {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803D] hover:text-[#0A2E1D] hover:underline underline-offset-4"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </a>

        <header className="mt-6 border-b border-[#E2ECE6] pb-8">
          <p className="text-sm font-semibold text-[#15803D]">Legal Documentation</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A2E1D] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-[#5B7466]">
            Application: {APP_CONFIG.appName} ({APP_CONFIG.platform}) · Last Updated:{' '}
            {APP_CONFIG.policyEffectiveDate}
          </p>
        </header>

        <div className="mt-10 space-y-10 text-base leading-relaxed text-[#375244]">
          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              1. Overview
            </h2>
            <p className="mt-3">
              This Privacy Policy explains how {APP_CONFIG.appName} handles information when you
              install and use our Android application. By using {APP_CONFIG.appName}, you
              acknowledge the practices described below regarding activity permissions, app usage
              information, and third-party advertising services.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              2. Activity and Step Data Permissions
            </h2>
            <p className="mt-3">
              To provide core step-tracking and daily walking goal functionality,{' '}
              {APP_CONFIG.appName} requests access to Android physical activity recognition
              permissions (such as <code className="rounded bg-[#EFF5F1] px-1.5 py-0.5 text-sm text-[#0A2E1D]">ACTIVITY_RECOGNITION</code>)
              and device step-counter sensors.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                Step and movement sensor data is used solely to calculate your daily steps, track
                progress toward walking goals, and display your Activity Dashboard.
              </li>
              <li>
                Activity permissions are optional at the operating-system level, though step
                counting cannot function accurately if the permission is denied or revoked.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              3. Information Collected by the Application
            </h2>
            <p className="mt-3">
              Depending on the features you interact with inside {APP_CONFIG.appName}, the
              application may process:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Profile &amp; Preference Data:</strong> Display name, optional contact
                details if you create a profile or contact support, and your selected daily step
                targets.
              </li>
              <li>
                <strong>Activity &amp; Rewards Records:</strong> Daily step counts, goal completion
                status, daily bonus check-ins, spin activity records, and virtual coin balances.
              </li>
              <li>
                <strong>Technical &amp; Diagnostic Data:</strong> Basic app version, crash reports,
                and error diagnostics used to maintain application stability.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              4. Advertising SDKs and Third-Party Advertising Partners
            </h2>
            <p className="mt-3">
              {APP_CONFIG.appName} may integrate third-party advertising SDKs, including Start.io and
              other advertising partners, to display banner, interstitial, or optional rewarded
              advertisements that help support the application.
            </p>
            <p className="mt-3">
              Third-party advertising partners may collect and process limited technical signals
              automatically when ads are requested or displayed, in accordance with their own
              privacy policies and applicable law. We do not control the independent data practices
              of external advertising networks.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              5. Device Information and Advertising Identifiers
            </h2>
            <p className="mt-3">
              Where applicable and permitted by your Android device settings, the app and its
              advertising partners may access:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Android Advertising ID (AAID) or similar resettable device identifiers.</li>
              <li>Device manufacturer, model, Android OS version, screen size, and language.</li>
              <li>
                General network connection type and approximate region derived from IP address for
                ad delivery, fraud prevention, and regional compliance.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              6. Data Storage and Security
            </h2>
            <p className="mt-3">
              We apply reasonable administrative and technical safeguards designed to protect
              information processed by the application against unauthorized access, alteration, or
              loss. However, no mobile transmission or electronic storage system can be guaranteed
              to be completely secure.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              7. User Choices and Permissions
            </h2>
            <p className="mt-3">You remain in control of your device permissions and ad settings:</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Activity Permissions:</strong> You can grant or revoke physical activity
                permissions at any time through your Android system settings under Apps &gt;{' '}
                {APP_CONFIG.appName} &gt; Permissions.
              </li>
              <li>
                <strong>Advertising Identifier Controls:</strong> You may reset or delete your
                Android Advertising ID or limit personalized advertising in your device&apos;s
                Google/Privacy settings.
              </li>
              <li>
                <strong>Support &amp; Deletion Requests:</strong> You can contact us to ask
                questions about your data or request deletion of support or profile records.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              8. Children&apos;s Privacy
            </h2>
            <p className="mt-3">
              {APP_CONFIG.appName} is not intended for children under the minimum age required by
              applicable local laws without appropriate parental consent. If you believe a child has
              submitted personal information to us, please reach out so we can review and remove it.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              9. Updates to This Policy
            </h2>
            <p className="mt-3">
              We may update this Privacy Policy periodically to reflect changes in app features,
              advertising partners, or legal requirements. Updated versions will be posted on this
              page with a revised effective date.
            </p>
          </section>

          <section className="rounded-2xl border border-[#DCE9E1] bg-[#F7FAF8] p-6">
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              10. Contact Information
            </h2>
            <p className="mt-2 text-sm text-[#375244]">
              For privacy questions, permission inquiries, or data requests regarding{' '}
              {APP_CONFIG.appName}, please contact us at{' '}
              <span className="font-semibold text-[#0A2E1D]">{APP_CONFIG.supportEmail}</span> or
              visit our{' '}
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="font-semibold text-[#15803D] underline underline-offset-4 hover:text-[#0A2E1D]"
              >
                Contact Us page
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
