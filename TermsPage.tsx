import { ArrowLeft } from 'lucide-react';
import { APP_CONFIG, AppRoute } from '../config/appConfig';

interface TermsPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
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
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-[#5B7466]">
            Application: {APP_CONFIG.appName} ({APP_CONFIG.platform}) · Last Updated:{' '}
            {APP_CONFIG.policyEffectiveDate}
          </p>
        </header>

        <div className="mt-10 space-y-10 text-base leading-relaxed text-[#375244]">
          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              1. Application Usage
            </h2>
            <p className="mt-3">
              These Terms &amp; Conditions govern your access to and use of the{' '}
              {APP_CONFIG.appName} Android application and its official website. By installing or
              using {APP_CONFIG.appName}, you agree to follow these terms and all applicable laws.
            </p>
            <p className="mt-3">
              {APP_CONFIG.appName} is provided for personal, non-commercial lifestyle and step
              tracking use on compatible Android devices. It is not a medical device and should not
              be relied upon for clinical health, fitness diagnosis, or emergency monitoring.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              2. Virtual Coins and Rewards
            </h2>
            <p className="mt-3">
              Users may collect virtual coins through eligible in-app activities such as step
              tracking milestones, daily bonuses, spin and lucky rewards, or optional rewarded
              advertisements.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>No Automatic Monetary Value:</strong> Virtual coins are in-app digital
                units and are <strong>not automatically equivalent to real money</strong>, legal
                tender, or guaranteed cash payouts.
              </li>
              <li>
                <strong>Subject to Rules &amp; Changes:</strong> Virtual coin rates, daily limits,
                eligibility criteria, and available in-app reward features may be modified, paused,
                or discontinued at any time without prior notice.
              </li>
              <li>
                <strong>Non-Transferable:</strong> Virtual coins have no value outside the
                application and cannot be sold, bartered, or transferred between users.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              3. Advertisement Availability
            </h2>
            <p className="mt-3">
              {APP_CONFIG.appName} displays advertisements served by third-party advertising
              networks to support ongoing maintenance and operation of the app.
            </p>
            <p className="mt-3">
              Ad inventory, rewarded video availability, and any virtual coin bonuses linked to
              rewarded advertisements depend on third-party advertiser policies, geographic
              availability, and technical connectivity. We do not guarantee that advertisements or
              ad-based rewards will always be available.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              4. Fair Usage
            </h2>
            <p className="mt-3">
              To keep {APP_CONFIG.appName} fair and reliable for all users, you agree not to:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                Use emulators, automated scripts, bots, step-simulating devices, or modified APKs to
                artificially inflate step counts or virtual coin balances.
              </li>
              <li>
                Attempt to bypass ad-partner controls, manipulate rewarded ad callbacks, or exploit
                bugs in daily bonuses or spin activities.
              </li>
              <li>Reverse-engineer, decompile, or interfere with the application&apos;s security.</li>
            </ul>
            <p className="mt-3">
              Accounts or devices found engaging in abusive or automated behavior may have virtual
              coin balances adjusted or access restricted.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              5. Account Responsibilities
            </h2>
            <p className="mt-3">
              You are responsible for maintaining accurate profile details, keeping your device
              secure, and managing Android permissions appropriately. Activity tracking accuracy may
              vary depending on your device hardware sensors, battery-optimization settings, and
              how the phone is carried during movement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              6. Limitation of Liability
            </h2>
            <p className="mt-3">
              To the maximum extent permitted by applicable law, {APP_CONFIG.appName} is provided on
              an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any
              kind, whether express or implied.
            </p>
            <p className="mt-3">
              We are not liable for any indirect, incidental, consequential, or special damages,
              including loss of virtual coin balances, service interruptions, sensor inaccuracies,
              or third-party advertisement content arising from your use of the application.
            </p>
          </section>

          <section className="rounded-2xl border border-[#DCE9E1] bg-[#F7FAF8] p-6">
            <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
              7. Questions &amp; Contact
            </h2>
            <p className="mt-2 text-sm text-[#375244]">
              If you have questions regarding these Terms &amp; Conditions, contact{' '}
              <span className="font-semibold text-[#0A2E1D]">{APP_CONFIG.supportEmail}</span> or
              submit an inquiry via our{' '}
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
