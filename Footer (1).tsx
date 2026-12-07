import { APP_CONFIG, AppRoute } from '../config/appConfig';

interface FooterProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#082416] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-display text-xl font-extrabold tracking-tight text-white"
            >
              {APP_CONFIG.appName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#B7D4C4]">
              {APP_CONFIG.description}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#8EB49F]">
              In-app virtual coins are designed for activity engagement within WALK EARN and do not
              guarantee cash payments or real-world monetary value.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B7D4C4]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'about');
                  }}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/#features"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'features');
                  }}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Features
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Legal & Support
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B7D4C4]">
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/privacy-policy');
                  }}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-and-conditions"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/terms-and-conditions');
                  }}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Contact Us
                </a>
              </li>
            </ul>
            <p className="mt-5 text-xs text-[#8EB49F]">
              Support: <span className="text-[#D4EAE0]">{APP_CONFIG.supportEmail}</span>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#18442E] pt-8 text-xs text-[#8EB49F] sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {APP_CONFIG.appName}. Official Android application website.</p>
          <p>Platform: Android · Activity & Virtual Rewards Utility</p>
        </div>
      </div>
    </footer>
  );
}
