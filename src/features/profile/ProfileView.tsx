import { useNavigate } from 'react-router-dom';
import { History, LogOut, Settings } from 'lucide-react';
import { Header } from '@/components/ui/Header';
import { ROUTES } from '@/constants/navigation';
import { useFitflowApp } from '@/hooks/useFitflowApp';

export default function ProfileView() {
  const navigate = useNavigate();
  const { state, resetAllData, setIsAuthenticated } = useFitflowApp();
  const profile = state.profile;
  if (!profile) return null;

  return (
    <div className="pt-8">
      <Header title="پروفایل شما" subtitle="مدیریت تنظیمات" />

      <div className="mb-8 flex flex-col items-center">
        <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-warm-cream font-serif text-4xl font-bold text-warm-olive shadow-lg">
          {profile.name.charAt(0)}
        </div>
        <h3 className="text-2xl font-serif font-bold">{profile.name}</h3>
        <p className="text-warm-muted italic">{profile.goal}</p>
      </div>

      <div className="space-y-4">
        <div className="card grid grid-cols-2 gap-8 p-6 text-right">
          <div>
            <p className="mb-1 text-xs tracking-widest text-warm-muted uppercase">وزن</p>
            <p className="text-xl font-bold">{profile.weight} کیلوگرم</p>
          </div>
          <div>
            <p className="mb-1 text-xs tracking-widest text-warm-muted uppercase">قد</p>
            <p className="text-xl font-bold">{profile.height} سانتی‌متر</p>
          </div>
          <div>
            <p className="mb-1 text-xs tracking-widest text-warm-muted uppercase">سن</p>
            <p className="text-xl font-bold">{profile.age} سال</p>
          </div>
          <div>
            <p className="mb-1 text-xs tracking-widest text-warm-muted uppercase">جنسیت</p>
            <p className="text-xl font-bold capitalize">
              {profile.gender === 'male' ? 'مرد' : profile.gender === 'female' ? 'زن' : 'سایر'}
            </p>
          </div>
        </div>

        <button type="button" className="btn-outline flex w-full items-center justify-center gap-2">
          <Settings size={20} /> ویرایش پروفایل
        </button>
        <button
          type="button"
          onClick={() => {
            setIsAuthenticated(false);
            navigate(ROUTES.login, { replace: true });
          }}
          className="btn-outline flex w-full items-center justify-center gap-2 border-warm-olive/20"
        >
          <LogOut size={20} /> خروج از حساب
        </button>
        <button
          type="button"
          onClick={resetAllData}
          className="btn-outline flex w-full items-center justify-center gap-2 border-red-200 text-red-500 hover:bg-red-50"
        >
          <History size={20} /> پاکسازی کل داده‌ها
        </button>
      </div>
    </div>
  );
}
