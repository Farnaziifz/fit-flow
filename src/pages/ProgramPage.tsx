import { Navigate, useNavigate } from 'react-router-dom';
import PlanDetailView from '@/features/plan/PlanDetailView';
import { ROUTES } from '@/constants/navigation';
import { useFitflowApp } from '@/hooks/useFitflowApp';

/** مسیر: `/program` — جزئیات برنامهٔ ذخیره‌شده */
export default function ProgramPage() {
  const { state } = useFitflowApp();
  const navigate = useNavigate();

  if (!state.workoutPlan) {
    return <Navigate to={ROUTES.home} replace />;
  }

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-warm-bg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-detail-title"
    >
      <div className="mx-auto min-h-full max-w-md px-6 pb-10">
        <PlanDetailView plan={state.workoutPlan} onClose={() => navigate(ROUTES.home)} />
      </div>
    </div>
  );
}
