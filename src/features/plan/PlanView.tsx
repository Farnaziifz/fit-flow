import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  Copy,
  Plus,
  Search,
} from 'lucide-react';
import { Header } from '@/components/ui/Header';
import { cn } from '@/lib/utils';
import { ROUTES } from '@/constants/navigation';
import { totalWeeksFromMonths, WEEKS_PER_MONTH } from '@/constants/plan';
import { useFitflowApp } from '@/hooks/useFitflowApp';
import { EXERCISES } from '@/data/exercises';
import type { Exercise, WorkoutExercise, WorkoutPlan, WorkoutSession } from '@/types';

type ExerciseGrid = WorkoutExercise[][][];

const CATEGORY_FILTERS = ['همه', 'chest', 'back', 'legs', 'shoulders', 'arms', 'core'] as const;

function categoryLabel(cat: string): string {
  switch (cat) {
    case 'chest':
      return 'سینه';
    case 'back':
      return 'پشت';
    case 'legs':
      return 'پا';
    case 'shoulders':
      return 'سرشانه';
    case 'arms':
      return 'بازو';
    case 'core':
      return 'شکم';
    default:
      return cat;
  }
}

function createEmptyGrid(weeks: number, sessionsPerWeek: number): ExerciseGrid {
  return Array.from({ length: weeks }, () =>
    Array.from({ length: sessionsPerWeek }, () => [] as WorkoutExercise[]),
  );
}

function cloneExercise(ex: WorkoutExercise): WorkoutExercise {
  return { ...ex };
}

function cloneWeek(week: WorkoutExercise[][]): WorkoutExercise[][] {
  return week.map((session) => session.map(cloneExercise));
}

function flattenGrid(grid: ExerciseGrid): WorkoutSession[] {
  const sessions: WorkoutSession[] = [];
  grid.forEach((week, wi) => {
    week.forEach((exercises, si) => {
      sessions.push({
        id: `w${wi + 1}-s${si + 1}`,
        dayName: `هفته ${wi + 1} · جلسه ${si + 1}`,
        weekNumber: wi + 1,
        sessionIndexInWeek: si + 1,
        exercises,
      });
    });
  });
  return sessions;
}

function countGridExercises(grid: ExerciseGrid): number {
  let n = 0;
  for (const week of grid) {
    for (const session of week) {
      n += session.length;
    }
  }
  return n;
}

function rebuildGridFromSessions(plan: WorkoutPlan): ExerciseGrid {
  const weeks = plan.totalWeeks ?? plan.durationMonths * WEEKS_PER_MONTH;
  const sessionsPerWeek = plan.daysPerWeek;
  const grid = createEmptyGrid(weeks, sessionsPerWeek);

  plan.sessions.forEach((s) => {
    const wi = (s.weekNumber ?? 1) - 1;
    const si = (s.sessionIndexInWeek ?? 1) - 1;
    if (grid[wi] && grid[wi][si]) {
      grid[wi][si] = [...s.exercises];
    }
  });
  return grid;
}

export default function PlanView() {
  const { state, saveWorkoutPlan } = useFitflowApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [duration, setDuration] = useState<1 | 2 | 3>(
    (state.workoutPlan?.durationMonths as any) || 1,
  );
  const [days, setDays] = useState(state.workoutPlan?.daysPerWeek || 3);
  const [grid, setGrid] = useState<ExerciseGrid>(() => {
    if (state.workoutPlan) {
      return rebuildGridFromSessions(state.workoutPlan);
    }
    return [];
  });
  const [weekIndex, setWeekIndex] = useState(0);
  const [sessionIndex, setSessionIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const totalWeeks = totalWeeksFromMonths(duration);

  const goToStep2 = () => {
    setGrid((prev) => {
      if (prev.length === totalWeeks && (prev[0]?.length ?? 0) === days) return prev;
      // اگر ابعاد عوض شده باشد، گرید جدید می‌سازیم
      return createEmptyGrid(totalWeeks, days);
    });
    setWeekIndex(0);
    setSessionIndex(0);
    setSearchQuery('');
    setStep(2);
  };

  const currentCellExercises =
    grid.length > 0 ? (grid[weekIndex]?.[sessionIndex] ?? []) : [];

  const totalExerciseCount = useMemo(() => countGridExercises(grid), [grid]);

  const filteredExercises = EXERCISES.filter(
    (ex) =>
      ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.category.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const updateExerciseStats = (exId: string, field: 'sets' | 'reps', value: string) => {
    setGrid((g) => {
      if (!g.length) return g;
      const next = g.map((row) => row.map((cell) => [...cell]));
      const cell = next[weekIndex][sessionIndex];
      const idx = cell.findIndex((x) => x.id === exId);
      if (idx >= 0) {
        const val = field === 'sets' ? Number.parseInt(value, 10) || 0 : value;
        cell[idx] = { ...cell[idx], [field]: val };
      }
      return next;
    });
  };

  const toggleExerciseInCurrentCell = (ex: Exercise) => {
    setGrid((g) => {
      if (!g.length) return g;
      const next = g.map((row) => row.map((cell) => [...cell]));
      const cell = next[weekIndex][sessionIndex];
      const idx = cell.findIndex((x) => x.id === ex.id);
      if (idx >= 0) cell.splice(idx, 1);
      else cell.push({ ...ex, sets: 3, reps: '۱۲' });
      return next;
    });
  };

  const copyFirstWeekToLaterWeeks = () => {
    if (grid.length < 2) return;
    setGrid((g) => {
      const first = cloneWeek(g[0]);
      return g.map((week, wi) => (wi === 0 ? week : cloneWeek(first)));
    });
  };

  const weekOneFullyFilled =
    grid.length > 0 &&
    grid[0].every((session) => session.length > 0);

  const handleSavePlan = () => {
    if (!grid.length || totalExerciseCount === 0) return;
    const plan: WorkoutPlan = {
      id: Math.random().toString(36).slice(2, 11),
      durationMonths: duration,
      daysPerWeek: days,
      totalWeeks,
      startDate: new Date().toISOString(),
      sessions: flattenGrid(grid),
    };
    saveWorkoutPlan(plan);
    setStep(1);
    setGrid([]);
    navigate(ROUTES.home);
  };

  return (
    <div className="pt-8 pb-28">
      <Header title="برنامه‌ریز ورزشی" subtitle="مسیر تناسب اندام خود را طراحی کنید" />

      {step === 1 ? (
        <div className="space-y-8">
          <div className="space-y-4">
            <label className="mr-2 text-xs font-semibold tracking-widest text-warm-muted uppercase">
              مدت زمان برنامه
            </label>
            <div className="grid grid-cols-3 gap-3">
              {([1, 2, 3] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setDuration(m)}
                  className={cn(
                    'rounded-3xl border-2 py-4 font-serif text-xl transition-all',
                    duration === m
                      ? 'border-warm-olive bg-warm-olive text-white'
                      : 'border-warm-olive/10 text-warm-olive',
                  )}
                >
                  {m} ماهه
                </button>
              ))}
            </div>
            <p className="text-xs text-warm-muted">
              برای هر ماه {WEEKS_PER_MONTH} هفته در نظر گرفته می‌شود ({totalWeeks} هفته در کل).
            </p>
          </div>

          <div className="space-y-4">
            <label className="mr-2 text-xs font-semibold tracking-widest text-warm-muted uppercase">
              تعداد جلسات در هفته
            </label>
            <div className="flex items-center justify-between rounded-full bg-warm-cream/30 p-2">
              {[2, 3, 4, 5, 6].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDays(d)}
                  className={cn(
                    'flex h-12 w-12 items-center justify-center rounded-full font-bold transition-all',
                    days === d ? 'bg-warm-olive text-white' : 'text-warm-olive/60',
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={goToStep2}
            className="btn-olive flex w-full items-center justify-center gap-2 py-4 text-lg"
          >
            بعدی: انتخاب تمرین برای هر هفته <ChevronLeft size={20} />
          </button>
        </div>
      ) : null}

      {step === 2 && grid.length > 0 ? (
        <div className="space-y-5">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-widest text-warm-muted uppercase">هفته</p>
            <div className="scrollbar-hide flex gap-2 overflow-x-auto pb-1">
              {grid.map((_, wi) => (
                <button
                  key={wi}
                  type="button"
                  onClick={() => {
                    setWeekIndex(wi);
                    setSessionIndex((si) => Math.min(si, grid[wi].length - 1));
                  }}
                  className={cn(
                    'shrink-0 rounded-full px-4 py-2 text-sm font-bold transition-all',
                    weekIndex === wi
                      ? 'bg-warm-olive text-white shadow-sm'
                      : 'bg-warm-cream/60 text-warm-olive',
                  )}
                >
                  هفته {wi + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-widest text-warm-muted uppercase">
              جلسه در این هفته
            </p>
            <div className="flex flex-wrap gap-2">
              {grid[weekIndex].map((session, si) => (
                <button
                  key={si}
                  type="button"
                  onClick={() => setSessionIndex(si)}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-semibold transition-all',
                    sessionIndex === si
                      ? 'bg-warm-olive/15 text-warm-olive ring-2 ring-warm-olive'
                      : 'bg-warm-cream/40 text-warm-ink',
                    session.length > 0 ? 'border border-warm-olive/30' : 'border border-transparent',
                  )}
                >
                  جلسه {si + 1}
                  {session.length > 0 ? (
                    <span className="mr-1 text-xs text-warm-muted">({session.length})</span>
                  ) : null}
                </button>
              ))}
            </div>
          </div>

          {weekIndex === 0 && totalWeeks > 1 ? (
            <div className="rounded-2xl border border-warm-olive/15 bg-warm-cream/20 p-4">
              <p className="mb-3 text-sm leading-relaxed text-warm-ink">
                اگر همه جلسات هفته اول را پر کردید، می‌توانید همان چیدمان را برای هفته‌های بعد کپی کنید.
              </p>
              <button
                type="button"
                onClick={copyFirstWeekToLaterWeeks}
                disabled={!weekOneFullyFilled}
                className={cn(
                  'flex w-full items-center justify-center gap-2 rounded-full border-2 px-4 py-3 text-sm font-bold transition-all',
                  weekOneFullyFilled
                    ? 'border-warm-olive bg-warm-olive text-white hover:opacity-95'
                    : 'cursor-not-allowed border-warm-olive/20 bg-warm-cream/30 text-warm-muted',
                )}
              >
                <Copy size={18} aria-hidden />
                کپی هفته اول برای همه هفته‌های بعد
              </button>
              {!weekOneFullyFilled ? (
                <p className="mt-2 text-center text-xs text-warm-muted">
                  برای فعال شدن، هر جلسه هفته اول باید حداقل یک تمرین داشته باشد.
                </p>
              ) : null}
            </div>
          ) : null}

          <div className="card bg-warm-olive/10 px-4 py-3 text-right">
            <p className="text-sm font-semibold text-warm-olive">
              هفته {weekIndex + 1} · جلسه {sessionIndex + 1}
            </p>
            <p className="text-xs text-warm-muted">
              {currentCellExercises.length === 0
                ? 'هنوز تمرینی انتخاب نشده'
                : `${currentCellExercises.length} تمرین در این جلسه`}
            </p>
          </div>

          <div className="relative">
            <Search className="absolute top-1/2 right-4 -translate-y-1/2 text-warm-muted" size={20} />
            <input
              type="search"
              className="input-field pr-12"
              placeholder="جستجوی تمرین (مثلاً سینه، اسکات)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="scrollbar-hide flex gap-2 overflow-x-auto pb-2">
            {CATEGORY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSearchQuery(cat === 'همه' ? '' : cat)}
                className="rounded-full bg-warm-cream/50 px-4 py-2 text-xs font-bold whitespace-nowrap text-warm-olive"
              >
                {categoryLabel(cat)}
              </button>
            ))}
          </div>

          <div className="max-h-[min(52vh,420px)] space-y-3 overflow-y-auto pl-2">
            {filteredExercises.map((ex) => {
              const selectedEx = currentCellExercises.find((s) => s.id === ex.id);
              const isSelected = !!selectedEx;
              return (
                <div
                  key={ex.id}
                  className={cn(
                    'card flex flex-col gap-4 p-4 transition-all',
                    isSelected ? 'border-green-500/30 bg-green-50/10' : '',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div className="text-right">
                      <h5 className="font-bold">{ex.name}</h5>
                      <p className="text-xs text-warm-muted capitalize">{ex.category}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleExerciseInCurrentCell(ex)}
                      className={cn(
                        'flex h-8 w-8 items-center justify-center rounded-full transition-all',
                        isSelected ? 'bg-green-600 text-white' : 'bg-warm-olive text-white',
                      )}
                      aria-pressed={isSelected}
                    >
                      {isSelected ? <CheckCircle2 size={18} /> : <Plus size={18} />}
                    </button>
                  </div>

                  {isSelected && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="flex items-center gap-4 border-t border-black/5 pt-3"
                    >
                      <div className="flex flex-1 flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-warm-muted uppercase">تعداد ست</label>
                        <input
                          type="number"
                          value={selectedEx.sets}
                          onChange={(e) => updateExerciseStats(ex.id, 'sets', e.target.value)}
                          className="w-full rounded-xl bg-warm-cream/30 px-3 py-2 text-center text-sm font-bold focus:outline-none focus:ring-1 focus:ring-warm-olive"
                          min="1"
                        />
                      </div>
                      <div className="flex flex-[1.5] flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-warm-muted uppercase">تکرار (مثلاً ۱۲ یا ۱۰-۱۲)</label>
                        <input
                          type="text"
                          value={selectedEx.reps}
                          onChange={(e) => updateExerciseStats(ex.id, 'reps', e.target.value)}
                          className="w-full rounded-xl bg-warm-cream/30 px-3 py-2 text-center text-sm font-bold focus:outline-none focus:ring-1 focus:ring-warm-olive"
                          placeholder="۱۲"
                        />
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setStep(1);
              setSearchQuery('');
            }}
            className="btn-outline flex w-full items-center justify-center gap-2 py-4"
          >
            بازگشت به تنظیمات دوره <ArrowRight size={20} />
          </button>
        </div>
      ) : null}

      {step === 2 && grid.length > 0 && totalExerciseCount > 0 ? (
        <motion.div initial={{ y: 50 }} animate={{ y: 0 }} className="fixed right-6 bottom-24 left-6 z-40">
          <button
            type="button"
            onClick={handleSavePlan}
            className="btn-olive flex w-full items-center justify-center gap-2 py-4 shadow-2xl"
          >
            ذخیره برنامه ({totalExerciseCount} تمرین در {totalWeeks} هفته)
          </button>
        </motion.div>
      ) : null}
    </div>
  );
}
