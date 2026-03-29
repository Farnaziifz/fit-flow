import { format } from 'date-fns-jalali';
import { faIR } from 'date-fns-jalali/locale';
import { ChevronRight, Dumbbell } from 'lucide-react';
import { WEEKS_PER_MONTH } from '@/constants/plan';
import type { WorkoutPlan, WorkoutSession } from '@/types';

type PlanDetailViewProps = {
  plan: WorkoutPlan;
  onClose: () => void;
};

function weekNumberFromSession(s: WorkoutSession): number {
  if (s.weekNumber != null) return s.weekNumber;
  const m = s.dayName.match(/هفته\s*(\d+)/);
  return m ? Number.parseInt(m[1], 10) : 1;
}

function sessionOrderInWeek(s: WorkoutSession): number {
  if (s.sessionIndexInWeek != null) return s.sessionIndexInWeek;
  const m = s.dayName.match(/جلسه\s*(\d+)/);
  return m ? Number.parseInt(m[1], 10) : 0;
}

function groupByWeek(sessions: WorkoutSession[]): Map<number, WorkoutSession[]> {
  const map = new Map<number, WorkoutSession[]>();
  for (const session of sessions) {
    const w = weekNumberFromSession(session);
    if (!map.has(w)) map.set(w, []);
    map.get(w)!.push(session);
  }
  for (const list of map.values()) {
    list.sort((a, b) => sessionOrderInWeek(a) - sessionOrderInWeek(b));
  }
  return map;
}

export default function PlanDetailView({ plan, onClose }: PlanDetailViewProps) {
  const byWeek = groupByWeek(plan.sessions);
  const sortedWeeks = [...byWeek.keys()].sort((a, b) => a - b);
  const startLabel = plan.startDate
    ? format(new Date(plan.startDate), 'd MMMM yyyy', { locale: faIR })
    : null;
  const totalWeeks = plan.totalWeeks ?? plan.durationMonths * WEEKS_PER_MONTH;

  return (
    <div className="flex min-h-screen flex-col text-right">
      <header className="sticky top-0 z-10 border-b border-black/5 bg-warm-bg/95 pb-4 backdrop-blur-sm">
        <div className="flex items-center gap-3 pt-8">
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1 rounded-full px-2 py-2 text-warm-olive transition hover:bg-warm-olive/10"
            aria-label="بازگشت به خانه"
          >
            <ChevronRight size={22} strokeWidth={2} aria-hidden />
            <span className="text-sm font-semibold">بازگشت</span>
          </button>
        </div>
        <h1 id="plan-detail-title" className="mt-2 text-2xl font-bold text-warm-olive">
          جزئیات برنامه
        </h1>
        <p className="mt-1 text-sm text-warm-muted">
          {plan.durationMonths} ماهه · {plan.daysPerWeek} جلسه در هفته · {totalWeeks} هفته ·{' '}
          {plan.sessions.length} جلسه در کل
          {startLabel ? ` · شروع ${startLabel}` : null}
        </p>
      </header>

      <div className="flex-1 space-y-5 py-6">
        {sortedWeeks.map((weekNum) => (
          <section key={weekNum} className="card overflow-hidden p-0">
            <div className="border-b border-black/5 bg-warm-cream/30 px-5 py-3">
              <h2 className="text-base font-bold text-warm-olive">هفته {weekNum}</h2>
            </div>
            <div className="divide-y divide-black/5">
              {(byWeek.get(weekNum) ?? []).map((session) => (
                <div key={session.id} className="px-5 py-4">
                  <div className="mb-3 flex items-center gap-2">
                    <Dumbbell className="text-warm-olive/70" size={18} aria-hidden />
                    <h3 className="font-bold text-warm-ink">{session.dayName}</h3>
                  </div>
                  {session.exercises.length === 0 ? (
                    <p className="text-sm text-warm-muted">تمرینی ثبت نشده</p>
                  ) : (
                    <ul className="space-y-2.5">
                      {session.exercises.map((ex) => (
                        <li
                          key={ex.id}
                          className="flex items-start justify-between gap-3 rounded-2xl bg-warm-cream/20 px-3 py-2.5 text-sm"
                        >
                          <span className="font-medium text-warm-ink">{ex.name}</span>
                          <span className="shrink-0 text-warm-muted tabular-nums">
                            {ex.sets} ست × {ex.reps}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
