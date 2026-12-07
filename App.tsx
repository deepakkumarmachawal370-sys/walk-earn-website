/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { APP_CONFIG, AppRoute } from './config/appConfig';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

function resolveRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/privacy-policy') return '/privacy-policy';
  if (clean === '/terms-and-conditions') return '/terms-and-conditions';
  if (clean === '/contact') return '/contact';
  return '/';
}

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': `${APP_CONFIG.appName} – ${APP_CONFIG.tagline}`,
  '/privacy-policy': `Privacy Policy – ${APP_CONFIG.appName}`,
  '/terms-and-conditions': `Terms & Conditions – ${APP_CONFIG.appName}`,
  '/contact': `Contact Us – ${APP_CONFIG.appName}`,
};

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    resolveRoute(window.location.pathname)
  );

  useEffect(() => {
    document.title = ROUTE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (currentRoute === '/' && window.location.hash) {
      const targetId = window.location.hash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    }
  }, [currentRoute]);

  const navigate = useCallback((route: AppRoute, hash?: string) => {
    const targetUrl = hash ? `${route}#${hash}` : route;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentRoute(route);

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const element = document.getElementById(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0B2217]">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />
      <main className="flex-1">
        {currentRoute === '/' && <HomePage onNavigate={navigate} />}
        {currentRoute === '/privacy-policy' && <PrivacyPolicyPage onNavigate={navigate} />}
        {currentRoute === '/terms-and-conditions' && <TermsPage onNavigate={navigate} />}
        {currentRoute === '/contact' && <ContactPage onNavigate={navigate} />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
