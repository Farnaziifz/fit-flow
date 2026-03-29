import { useState } from 'react';
import { Dumbbell, LogIn } from 'lucide-react';

type LoginViewProps = {
  onLogin: () => void;
};

export default function LoginView({ onLogin }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 text-right">
      <div className="mb-12 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 rotate-3 items-center justify-center rounded-[24px] bg-warm-olive text-white shadow-xl">
          <Dumbbell size={40} />
        </div>
        <h1 className="mb-2 text-4xl font-serif font-bold text-warm-olive">فیت‌فلو</h1>
        <p className="font-serif text-warm-muted italic">مسیر هوشمند تناسب اندام شما</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="mr-2 text-xs font-semibold tracking-widest text-warm-muted uppercase">ایمیل</label>
          <input
            type="email"
            className="input-field text-left"
            placeholder="example@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>
        <div className="space-y-2">
          <label className="mr-2 text-xs font-semibold tracking-widest text-warm-muted uppercase">رمز عبور</label>
          <input
            type="password"
            className="input-field text-left"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </div>
        <button
          type="button"
          onClick={onLogin}
          className="btn-olive flex w-full items-center justify-center gap-2 py-4 text-lg"
        >
          ورود به حساب <LogIn size={20} />
        </button>
        <p className="text-center text-sm text-warm-muted">
          حساب کاربری ندارید؟{' '}
          <span className="cursor-pointer font-bold text-warm-olive">ثبت‌نام کنید</span>
        </p>
      </div>
    </div>
  );
}
