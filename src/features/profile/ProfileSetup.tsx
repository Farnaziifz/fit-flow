import { useState } from 'react';
import { Header } from '@/components/ui/Header';
import type { UserProfile } from '@/types';

type ProfileSetupProps = {
  onComplete: (profile: UserProfile) => void;
};

export default function ProfileSetup({ onComplete }: ProfileSetupProps) {
  const [formData, setFormData] = useState<UserProfile>({
    name: '',
    age: 25,
    weight: 70,
    height: 175,
    gender: 'male',
    goal: 'عضله‌سازی',
  });

  return (
    <div className="pt-12">
      <Header title="خوش آمدید" subtitle="بیایید بیشتر با شما آشنا شویم" />
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="mr-2 text-xs font-semibold tracking-widest text-warm-muted uppercase">
            نام کامل
          </label>
          <input
            type="text"
            className="input-field"
            placeholder="نام شما"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="mr-2 text-xs font-semibold tracking-widest text-warm-muted uppercase">سن</label>
            <input
              type="number"
              className="input-field"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: Number.parseInt(e.target.value, 10) || 0 })}
            />
          </div>
          <div className="space-y-2">
            <label className="mr-2 text-xs font-semibold tracking-widest text-warm-muted uppercase">جنسیت</label>
            <select
              className="input-field appearance-none"
              value={formData.gender}
              onChange={(e) =>
                setFormData({ ...formData, gender: e.target.value as UserProfile['gender'] })
              }
            >
              <option value="male">مرد</option>
              <option value="female">زن</option>
              <option value="other">سایر</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="mr-2 text-xs font-semibold tracking-widest text-warm-muted uppercase">
              وزن (کیلوگرم)
            </label>
            <input
              type="number"
              className="input-field"
              value={formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: Number.parseInt(e.target.value, 10) || 0 })}
            />
          </div>
          <div className="space-y-2">
            <label className="mr-2 text-xs font-semibold tracking-widest text-warm-muted uppercase">
              قد (سانتی‌متر)
            </label>
            <input
              type="number"
              className="input-field"
              value={formData.height}
              onChange={(e) => setFormData({ ...formData, height: Number.parseInt(e.target.value, 10) || 0 })}
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="mr-2 text-xs font-semibold tracking-widest text-warm-muted uppercase">هدف ورزشی</label>
          <input
            type="text"
            className="input-field"
            placeholder="مثلاً کاهش وزن، عضله‌سازی"
            value={formData.goal}
            onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
          />
        </div>
        <button
          type="button"
          onClick={() => onComplete(formData)}
          className="btn-olive mt-8 w-full py-4 text-lg"
          disabled={!formData.name}
        >
          ایجاد پروفایل
        </button>
      </div>
    </div>
  );
}
