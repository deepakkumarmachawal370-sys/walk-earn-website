import {
  Activity,
  ArrowDown,
  ArrowRight,
  Coins,
  Download,
  Footprints,
  Gift,
  Info,
  PlayCircle,
  RotateCw,
  ShieldCheck,
  Target,
  User,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PhoneMockup } from './PhoneMockup';
import { APP_CONFIG, AppRoute } from './appConfig';
import { AdvertisementSlot } from "./AdvertisementSlot";
interface HomePageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const FEATURES = [
  {
    id: 'step-tracking',
    title: 'Step Tracking',
    description:
      'Monitors daily step counts using your Android device motion and activity sensors so you can follow your movement throughout the day.',
    icon: Footprints,
    featured: true,
  },
  {
    id: 'daily-bonus',
    title: 'Daily Bonus',
    description:
      'Encourages regular check-ins with optional daily bonus virtual coin collections inside the application.',
    icon: Gift,
    featured: false,
  },
  {
    id: 'daily-walking-goals',
    title: 'Daily Walking Goals',
    description:
      'Set personal daily step targets and follow clear visual progress toward staying consistently active.',
    icon: Target,
    featured: false,
  },
  {
    id: 'virtual-coins',
    title: 'Virtual Coins',
    description:
      'Collect in-app virtual coins for eligible activities. Virtual coins are digital in-app rewards and do not guarantee cash payments.',
    icon: Coins,
    featured: false,
  },
  {
    id: 'rewarded-ads',
    title: 'Rewarded Advertisements',
    description:
      'Users may optionally view third-party rewarded advertisements when available to collect eligible virtual coin bonuses.',
    icon: PlayCircle,
    featured: false,
  },
  {
    id: 'spin-lucky-rewards',
    title: 'Spin and Lucky Rewards',
    description:
      'Interactive in-app spin activities offering variable virtual coin rewards subject to daily usage limits.',
    icon: RotateCw,
    featured: false,
  },
  {
    id: 'user-profile',
    title: 'User Profile',
    description:
      'Manage your personal walking preferences, activity goals, and application settings from one dedicated profile view.',
    icon: User,
    featured: false,
  },
  {
    id: 'activity-dashboard',
    title: 'Activity Dashboard',
    description:
      'Review your daily steps, goal progress, and virtual coin activity in a clear, structured Android dashboard.',
    icon: Activity,
    featured: true,
  },
];

const STEPS_FLOW = [
  {
    number: '01',
    title: 'Install WALK EARN.',
    detail: 'Install the WALK EARN application on your compatible Android device.',
  },
  {
    number: '02',
    title: 'Open the app and allow required activity permissions.',
    detail:
      'Grant physical activity permission so the app can read step counts accurately from your device sensors.',
  },
  {
    number: '03',
    title: 'Track your walking activity.',
    detail: 'Carry your phone during daily walks and monitor your step progress on the dashboard.',
  },
  {
    number: '04',
    title: 'Complete eligible in-app activities.',
    detail: 'Reach daily walking goals, check in for daily bonuses, or participate in optional in-app activities.',
  },
  {
    number: '05',
    title: 'Collect virtual coins.',
    detail: 'Accumulate virtual in-app coins in your balance according to applicable app rules.',
  },
];

const APP_HIGHLIGHTS = [
  {
    title: 'Daily Step Tracking',
    description: 'See your walking activity and follow your daily step count.',
    icon: Footprints,
  },
  {
    title: 'Personal Walking Goals',
    description: 'Set a daily target and monitor your progress toward it.',
    icon: Target,
  },
  {
    title: 'In-App Virtual Coins',
    description: 'Collect virtual coins through eligible app activities. They are not guaranteed cash.',
    icon: Coins,
  },
  {
    title: 'Activity Overview',
    description: 'Review your steps, goals, and reward activity in the app dashboard.',
    icon: Activity,
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const prefersReducedMotion = useReducedMotion();

  const scrollToFeatures = () => {
    const el = document.getElementById('features');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E2ECE6] bg-gradient-to-b from-[#F4FAF6] via-white to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-sm font-semibold tracking-wide text-[#15803D]">
                {APP_CONFIG.appName} · Android Application
              </p>

              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#0A2E1D] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] [text-wrap:balance]">
                {APP_CONFIG.tagline}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#375244] sm:text-lg">
                {APP_CONFIG.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToFeatures}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
                >
                  <span>Explore Features</span>
                  <ArrowDown className="h-4 w-4" />
                </button>

                {APP_CONFIG.downloadUrl && (
                  <a
                    href={APP_CONFIG.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#0A2E1D] bg-white px-6 py-3 text-sm font-semibold text-[#0A2E1D] whitespace-nowrap transition-colors hover:bg-[#F3F8F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download App</span>
                  </a>
                )}

                <a
                  href="/#how-it-works"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'how-it-works');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-semibold text-[#0A2E1D] underline-offset-4 hover:underline whitespace-nowrap"
                >
                  <span>How It Works</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#E2ECE6] pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-display text-sm font-bold text-[#0A2E1D]">Step & Goal Focus</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#475E52]">
                    Built around daily walking milestones and step-tracking visibility.
                  </p>
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#0A2E1D]">Virtual Coin System</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#475E52]">
                    In-app digital rewards with no promise of guaranteed cash payouts.
                  </p>
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#0A2E1D]">Android Permissions</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#475E52]">
                    Uses device activity recognition only when granted by the user.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <PhoneMockup />
            </motion.div>
          </div>
        </div>
      </section>
      <AdvertisementSlot type="banner" />

      {/* Features Section */}
      <section id="features" className="border-b border-[#E2ECE6] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#15803D]">Core Capabilities</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A2E1D] sm:text-4xl [text-wrap:balance]">
              Built to encourage consistent daily walking
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475E52]">
              WALK EARN combines Android step tracking with structured daily goals and optional
              in-app virtual coin activities.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.id}
                  className={`flex flex-col justify-between rounded-2xl border border-[#E2ECE6] p-6 transition-colors hover:border-[#B9D8C5] ${
                    feature.featured ? 'bg-[#F7FAF8] lg:col-span-2' : 'bg-white'
                  }`}
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#15803D]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#0A2E1D]">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475E52]">
                      {feature.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-[#CBE4D4] bg-[#F4FAF6] p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A2E1D] text-white">
                <Info className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#0A2E1D]">
                  Important Notice on Virtual Coins
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#375244]">
                  Coin rewards earned inside WALK EARN are in-app virtual rewards designed to
                  support user motivation and engagement. Virtual coins do not constitute currency,
                  do not automatically equal real money, and do not guarantee cash payments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <AdvertisementSlot type="native" />
    <a
  href="https://arwf.org/4/9e789e130b3178c448cc63bf1e536aed"
  target="_blank"
  rel="noopener noreferrer sponsored"
  className="inline-block rounded-lg bg-green-600 px-5 py-3 text-white"
>
  Sponsored Offers
</a>
      {/* How It Works */}
      <section id="how-it-works" className="border-b border-[#E2ECE6] bg-[#F7FAF8] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#15803D]">How It Works</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A2E1D] sm:text-4xl [text-wrap:balance]">
                Five clear steps from setup to daily tracking
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475E52]">
                Getting started with WALK EARN requires only an Android device and the standard
                activity permission needed to count your steps.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ol className="divide-y divide-[#DCE9E1] rounded-2xl border border-[#DCE9E1] bg-white">
                {STEPS_FLOW.map((step) => (
                  <li key={step.number} className="flex gap-5 p-6">
                    <span className="font-display text-lg font-extrabold text-[#16A34A] tabular-nums shrink-0">
                      {step.number}.
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0A2E1D]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#475E52]">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Advertisement Disclosure */}
      <section id="disclosure" className="border-b border-[#E2ECE6] bg-[#0A2E1D] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#86EFAC]">
                <ShieldCheck className="h-5 w-5" />
                <span>Advertisement Disclosure</span>
              </div>
              <p className="mt-4 font-display text-xl font-semibold leading-relaxed text-white sm:text-2xl">
                &ldquo;WALK EARN may display advertisements through third-party advertising
                partners. Advertisements help support the application. Ad availability and rewards
                are subject to advertiser policies and availability.&rdquo;
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#B7D4C4]">
                Viewing or interacting with advertisements is optional and does not guarantee fixed
                earnings, monetary payouts, or continuous ad inventory.
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="rounded-2xl border border-[#1E5338] bg-[#0E3A25] p-6">
                <p className="font-display text-sm font-bold text-white">
                  Policy Transparency
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#B7D4C4]">
                  Review how advertising SDKs, device identifiers, and activity permissions are
                  handled in our dedicated legal pages.
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-[#86EFAC]">
                  <a
                    href="/privacy-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/privacy-policy');
                    }}
                    className="underline underline-offset-4 hover:text-white"
                  >
                    Read Privacy Policy
                  </a>
                  <a
                    href="/terms-and-conditions"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/terms-and-conditions');
                    }}
                    className="underline underline-offset-4 hover:text-white"
                  >
                    Read Terms
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Highlights Section */}
      <section id="app-highlights" className="border-b border-[#E2ECE6] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#15803D]">Inside the App</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A2E1D] sm:text-4xl [text-wrap:balance]">
              A clear view of your walking routine
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475E52]">
              Explore the main activities available in WALK EARN. This overview describes app functions rather than showing sample screens as if they were real screenshots.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {APP_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-2xl border border-[#E2ECE6] bg-[#F7FAF8] p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#15803D]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold text-[#0A2E1D]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475E52]">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="bg-[#F7FAF8] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#15803D]">About WALK EARN</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A2E1D] sm:text-4xl [text-wrap:balance]">
                Encouraging everyday movement through simple activity tracking
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#375244]">
                WALK EARN is designed to encourage users to maintain an active lifestyle through
                walking activity and virtual rewards. By keeping step counts visible and pairing
                daily walking goals with optional virtual coin milestones, the app helps turn routine
                walking into a steady daily habit.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#375244]">
                We focus on clear disclosures, straightforward user controls, and transparent
                in-app reward mechanics without exaggerated earnings claims.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#DCE9E1] bg-white p-7">
                <h3 className="font-display text-lg font-bold text-[#0A2E1D]">
                  Publisher & User Information
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-[#475E52]">
                  <li className="flex items-start justify-between gap-4 border-b border-[#EEF4F0] pb-3">
                    <span className="font-medium text-[#0A2E1D]">Application Name</span>
                    <span>{APP_CONFIG.appName}</span>
                  </li>
                  <li className="flex items-start justify-between gap-4 border-b border-[#EEF4F0] pb-3">
                    <span className="font-medium text-[#0A2E1D]">Target Platform</span>
                    <span>{APP_CONFIG.platform}</span>
                  </li>
                  <li className="flex items-start justify-between gap-4 border-b border-[#EEF4F0] pb-3">
                    <span className="font-medium text-[#0A2E1D]">Reward Model</span>
                    <span className="text-right">In-App Virtual Coins</span>
                  </li>
                  <li className="flex items-start justify-between gap-4">
                    <span className="font-medium text-[#0A2E1D]">Support Contact</span>
                    <a
                      href="/contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/contact');
                      }}
                      className="font-semibold text-[#15803D] underline underline-offset-4 hover:text-[#0A2E1D]"
                    >
                      Contact Page
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
