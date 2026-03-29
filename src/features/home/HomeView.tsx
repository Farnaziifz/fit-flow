import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, CalendarDays, ChevronLeft, Edit2, Plus, Trash2 } from 'lucide-react';
import { format } from 'date-fns-jalali';
import { faIR } from 'date-fns-jalali/locale';
import { Header } from '@/components/ui/Header';
import { ROUTES } from '@/constants/navigation';
import { WEEKS_PER_MONTH } from '@/constants/plan';
import { useFitflowApp } from '@/hooks/useFitflowApp';
import type { WorkoutPlan } from '@/types';

function hasUsableWorkoutPlan(plan: WorkoutPlan | null | undefined): plan is WorkoutPlan {
  if (!plan) return false;
  return plan.sessions.some((s) => s.exercises.length > 0);
}

export default function HomeView() {
  const { state, deleteWorkoutPlan } = useFitflowApp();
  const navigate = useNavigate();
  const today = format(new Date(), 'EEEE, do MMMM', { locale: faIR });
  const plan = state.workoutPlan;
  const showProgram = hasUsableWorkoutPlan(plan);
  const planStarted = plan?.startDate
    ? format(new Date(plan.startDate), 'd MMMM yyyy', { locale: faIR })
    : null;

  const handleDelete = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (window.confirm('آیا از حذف این برنامه اطمینان دارید؟')) {
      deleteWorkoutPlan();
    }
  };

  const handleEdit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    navigate(ROUTES.plan);
  };

  return (
    <div className="pt-8">
      <div className="mb-2 flex items-start justify-between">
        <Header title={`سلام، ${state.profile?.name ?? ''}`} subtitle={today} />
      </div>

      {!showProgram ? (
        <div className="card space-y-4 p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-warm-cream">
            <Calendar className="text-warm-olive" size={32} />
          </div>
          <h3 className="text-2xl font-bold text-warm-olive">برنامه ورزشی فعالی ندارید</h3>
          <p className="text-pretty text-warm-muted leading-relaxed">
            {plan != null && !hasUsableWorkoutPlan(plan)
              ? 'برنامه‌ای ذخیره شده بدون تمرین است. برای شروع، برنامه را از بخش برنامه تکمیل کنید.'
              : 'هنوز برنامه‌ای نساخته‌اید. یک برنامه بسازید تا اینجا خلاصه جلسه امروز را ببینید.'}
          </p>
          <button
            type="button"
            onClick={() => navigate(ROUTES.plan)}
            className="btn-olive flex w-full items-center justify-center gap-2 py-4 text-base font-semibold"
          >
            <Plus size={20} strokeWidth={2.25} aria-hidden />
            افزودن برنامه
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div
            onClick={() => navigate(ROUTES.program)}
            className="card group relative w-full cursor-pointer border-warm-olive/15 bg-warm-cream/20 p-5 text-right transition hover:border-warm-olive/35 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-olive"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-warm-olive">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warm-olive/10">
                  <CalendarDays size={22} />
                </div>
                <span className="text-base font-bold">برنامه فعال</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleEdit}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-warm-olive shadow-sm transition hover:bg-warm-olive hover:text-white"
                  title="ویرایش"
                >
                  <Edit2 size={16} />
                </button>
                <button
                  onClick={handleDelete}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-red-500 shadow-sm transition hover:bg-red-500 hover:text-white"
                  title="حذف"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            <div className="space-y-3 pr-1">
              {planStarted ? (
                <p className="text-xs font-medium text-warm-muted">شروع دوره: {planStarted}</p>
              ) : null}
              
              <div className="flex flex-wrap gap-y-2 text-sm leading-relaxed text-warm-ink">
                <div className="flex items-center gap-1.5 rounded-lg bg-white/50 px-2.5 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-warm-olive"></span>
                  <span className="font-bold text-warm-olive">{plan!.durationMonths} ماهه</span>
                </div>
                <span className="mx-2 self-center opacity-20">|</span>
                <div className="flex items-center gap-1.5 rounded-lg bg-white/50 px-2.5 py-1">
                  <span className="font-semibold">{plan!.daysPerWeek} جلسه در هفته</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="text-xs text-warm-muted">
                  {plan!.totalWeeks ?? plan!.durationMonths * WEEKS_PER_MONTH} هفته ·{' '}
                  {plan!.sessions.length} جلسه کل
                </div>
                <span className="flex items-center gap-1 text-xs font-bold text-warm-olive">
                  مشاهده جزئیات
                  <ChevronLeft size={14} />
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate(ROUTES.plan)}
            className="btn-olive flex w-full items-center justify-center gap-2 py-4 text-base font-semibold shadow-lg"
          >
            <Plus size={20} />
            برنامه جدید
          </button>
        </div>
      )}
    </div>
  );
}
