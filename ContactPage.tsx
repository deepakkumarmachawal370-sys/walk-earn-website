import { ArrowLeft, CheckCircle2, HelpCircle, Mail, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { APP_CONFIG, AppRoute } from '../config/appConfig';

interface ContactPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Step Tracking & Permissions');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!topic.trim()) {
      nextErrors.topic = 'Please choose a support topic.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please describe your question or issue (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('Step Tracking & Permissions');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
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
          <p className="text-sm font-semibold text-[#15803D]">Support &amp; Inquiries</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A2E1D] sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#475E52]">
            Need help with {APP_CONFIG.appName} step tracking, permissions, virtual coins, or
            privacy questions? Reach out using the support details or form below.
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#DCE9E1] bg-[#F7FAF8] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#15803D]">
                <Mail className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#0A2E1D]">
                Support Email
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475E52]">
                For direct user support, privacy requests, or publisher verification inquiries:
              </p>
              <p className="mt-3 rounded-lg border border-[#D4E4DA] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0A2E1D] break-all">
                {APP_CONFIG.supportEmail}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2ECE6] bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF5F1] text-[#15803D]">
                <HelpCircle className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#0A2E1D]">
                App-Related Support Information
              </h2>
              <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#475E52]">
                <li>
                  <strong className="text-[#0A2E1D]">Step Counting Issues:</strong> Verify that
                  physical activity permission is enabled and battery optimization is not blocking
                  sensor updates.
                </li>
                <li>
                  <strong className="text-[#0A2E1D]">Virtual Coins &amp; Rewards:</strong> Include
                  your Android device model and a description of the in-app activity when reporting
                  a display issue.
                </li>
                <li>
                  <strong className="text-[#0A2E1D]">Privacy &amp; Legal:</strong> Review our{' '}
                  <a
                    href="/privacy-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/privacy-policy');
                    }}
                    className="font-semibold text-[#15803D] underline underline-offset-4"
                  >
                    Privacy Policy
                  </a>{' '}
                  and{' '}
                  <a
                    href="/terms-and-conditions"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/terms-and-conditions');
                    }}
                    className="font-semibold text-[#15803D] underline underline-offset-4"
                  >
                    Terms &amp; Conditions
                  </a>
                  .
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E2ECE6] bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#0A2E1D]">
                Send a Support Message
              </h2>
              <p className="mt-1.5 text-sm text-[#475E52]">
                Complete the fields below to prepare your support inquiry for {APP_CONFIG.appName}.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#B7D4C4] bg-[#F4FAF6] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0A2E1D]">
                        Inquiry Validated &amp; Prepared
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#375244]">
                        Thank you, {name}. Your support message regarding{' '}
                        <span className="font-semibold text-[#0A2E1D]">{topic}</span> has been
                        validated. Please ensure your real support mailbox ({APP_CONFIG.supportEmail}
                        ) is connected on the published site or send your inquiry directly to that
                        address.
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-4 inline-flex items-center rounded-lg border border-[#0A2E1D] bg-white px-4 py-2 text-xs font-semibold text-[#0A2E1D] transition-colors hover:bg-[#EFF5F1]"
                      >
                        Prepare Another Message
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#0A2E1D]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="mt-1.5 w-full rounded-lg border border-[#D4E4DA] bg-white px-3.5 py-2.5 text-sm text-[#0A2E1D] placeholder:text-[#7E9689] focus:border-[#16A34A] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-[#B91C1C]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#0A2E1D]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-lg border border-[#D4E4DA] bg-white px-3.5 py-2.5 text-sm text-[#0A2E1D] placeholder:text-[#7E9689] focus:border-[#16A34A] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-[#B91C1C]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-semibold text-[#0A2E1D]"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#D4E4DA] bg-white px-3.5 py-2.5 text-sm text-[#0A2E1D] focus:border-[#16A34A] focus:outline-none"
                    >
                      <option value="Step Tracking & Permissions">Step Tracking &amp; Permissions</option>
                      <option value="Virtual Coins & Daily Bonus">Virtual Coins &amp; Daily Bonus</option>
                      <option value="Privacy & Data Inquiry">Privacy &amp; Data Inquiry</option>
                      <option value="Advertising & Publisher Inquiry">
                        Advertising &amp; Publisher Inquiry
                      </option>
                      <option value="General App Feedback">General App Feedback</option>
                    </select>
                    {errors.topic && (
                      <p className="mt-1.5 text-xs font-medium text-[#B91C1C]">{errors.topic}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#0A2E1D]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your question or issue with WALK EARN..."
                      className="mt-1.5 w-full rounded-lg border border-[#D4E4DA] bg-white px-3.5 py-2.5 text-sm text-[#0A2E1D] placeholder:text-[#7E9689] focus:border-[#16A34A] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-[#B91C1C]">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
