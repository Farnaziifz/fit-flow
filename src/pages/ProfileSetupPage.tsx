import ProfileSetup from '@/features/profile/ProfileSetup';
import { useFitflowApp } from '@/hooks/useFitflowApp';

/** قبل از تکمیل پروفایل؛ بدون مسیر مستقیم در نوار — فقط از layout */
export default function ProfileSetupPage() {
  const { updateProfile } = useFitflowApp();
  return (
    <div className="mx-auto min-h-screen max-w-md px-6 pt-8 text-right">
      <ProfileSetup onComplete={updateProfile} />
    </div>
  );
}
