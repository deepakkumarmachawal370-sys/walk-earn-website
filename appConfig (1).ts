export const APP_CONFIG = {
  appName: 'WALK EARN',
  tagline: 'Walk More. Stay Active. Earn Rewards.',
  description:
    'WALK EARN helps users track their walking activity, stay motivated and collect virtual coins through eligible in-app activities.',
  platform: 'Android',
  // Set VITE_APP_DOWNLOAD_URL when an official distribution link is ready.
  // When empty, the "Download App" button is intentionally hidden to avoid broken or placeholder download links.
  downloadUrl: (import.meta.env.VITE_APP_DOWNLOAD_URL as string | undefined)?.trim() || '',
  supportEmail: 'lazandmusic646@gmail.com',
  policyEffectiveDate: 'December 2026',
} as const;

export type AppRoute =
  | '/'
  | '/privacy-policy'
  | '/terms-and-conditions'
  | '/contact';
