import { NavLink } from 'react-router-dom';
import { Activity, Calendar, TrendingUp, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TabId } from '@/constants/navigation';
import { TAB_ROUTE } from '@/constants/navigation';

const tabs: { id: TabId; to: string; icon: typeof Activity; label: string }[] = [
  { id: 'home', to: TAB_ROUTE.home, icon: Activity, label: 'امروز' },
  { id: 'plan', to: TAB_ROUTE.plan, icon: Calendar, label: 'برنامه' },
  { id: 'analysis', to: TAB_ROUTE.analysis, icon: TrendingUp, label: 'بدن' },
  { id: 'profile', to: TAB_ROUTE.profile, icon: User, label: 'پروفایل' },
];

export function Navbar() {
  return (
    <nav className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-warm-olive/90 px-4 py-2 text-white shadow-xl backdrop-blur-md">
      {tabs.map((tab) => (
        <NavLink
          key={tab.id}
          to={tab.to}
          end={tab.id === 'home'}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-2 rounded-full px-4 py-2 transition-all',
              isActive ? 'bg-white text-warm-olive shadow-sm' : 'hover:bg-white/10',
            )
          }
        >
          {({ isActive }) => (
            <>
              <tab.icon size={20} />
              {isActive ? <span className="text-sm font-medium">{tab.label}</span> : null}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
