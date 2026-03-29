export const TAB_IDS = ['home', 'plan', 'analysis', 'profile'] as const;

export type TabId = (typeof TAB_IDS)[number];

export function isTabId(value: string): value is TabId {
  return (TAB_IDS as readonly string[]).includes(value);
}

/** مسیرهای اصلی اپ */
export const ROUTES = {
  home: '/',
  plan: '/plan',
  analysis: '/analysis',
  profile: '/profile',
  /** جزئیات برنامهٔ ذخیره‌شده (بدون تب پایین) */
  program: '/program',
  login: '/login',
} as const;

export const TAB_ROUTE: Record<TabId, string> = {
  home: ROUTES.home,
  plan: ROUTES.plan,
  analysis: ROUTES.analysis,
  profile: ROUTES.profile,
};
