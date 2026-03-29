import { useState } from 'react';
import { format } from 'date-fns-jalali';
import { faIR } from 'date-fns-jalali/locale';
import { ArrowRight, Plus, TrendingUp } from 'lucide-react';
import { Header } from '@/components/ui/Header';
import { useFitflowApp } from '@/hooks/useFitflowApp';
import type { BodyAnalysis } from '@/types';

export default function AnalysisView() {
  const { state, addBodyAnalysis } = useFitflowApp();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<BodyAnalysis>>({
    weight: state.profile?.weight ?? 0,
    bodyFatPercentage: 0,
    muscleMass: 0,
  });

  const handleSubmit = () => {
    const analysis: BodyAnalysis = {
      id: Math.random().toString(36).slice(2, 11),
      date: new Date().toISOString(),
      weight: formData.weight ?? 0,
      bodyFatPercentage: formData.bodyFatPercentage,
      muscleMass: formData.muscleMass,
    };
    addBodyAnalysis(analysis);
    setShowForm(false);
  };

  return (
    <div className="pt-8">
      <div className="mb-6 flex items-center justify-between">
        <Header title="آنالیز بدن" subtitle="تغییرات خود را دنبال کنید" />
        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-warm-olive text-white shadow-lg"
          aria-expanded={showForm}
        >
          {showForm ? <ArrowRight size={24} /> : <Plus size={24} />}
        </button>
      </div>

      {showForm ? (
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="mr-2 text-xs font-semibold tracking-widest text-warm-muted uppercase">
              وزن فعلی (کیلوگرم)
            </label>
            <input
              type="number"
              className="input-field"
              value={formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: Number.parseFloat(e.target.value) })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="mr-2 text-xs font-semibold tracking-widest text-warm-muted uppercase">
                درصد چربی
              </label>
              <input
                type="number"
                className="input-field"
                value={formData.bodyFatPercentage}
                onChange={(e) =>
                  setFormData({ ...formData, bodyFatPercentage: Number.parseFloat(e.target.value) })
                }
              />
            </div>
            <div className="space-y-2">
              <label className="mr-2 text-xs font-semibold tracking-widest text-warm-muted uppercase">
                توده عضلانی (کیلوگرم)
              </label>
              <input
                type="number"
                className="input-field"
                value={formData.muscleMass}
                onChange={(e) => setFormData({ ...formData, muscleMass: Number.parseFloat(e.target.value) })}
              />
            </div>
          </div>
          <button type="button" onClick={handleSubmit} className="btn-olive w-full py-4 text-lg">
            ذخیره آنالیز
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {state.bodyAnalyses.length === 0 ? (
            <div className="card space-y-4 p-8 text-center">
              <TrendingUp className="mx-auto text-warm-olive/20" size={64} />
              <p className="text-warm-muted">داده‌ای موجود نیست. اولین آنالیز خود را ثبت کنید.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {state.bodyAnalyses.map((log) => (
                <div key={log.id} className="card flex items-center justify-between p-6">
                  <div className="text-right">
                    <p className="mb-1 text-xs font-bold tracking-widest text-warm-muted uppercase">
                      {format(new Date(log.date), 'dd MMM yyyy', { locale: faIR })}
                    </p>
                    <h4 className="text-2xl font-serif font-bold text-warm-olive">
                      {log.weight}{' '}
                      <span className="font-sans text-sm font-normal opacity-60">کیلوگرم</span>
                    </h4>
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-warm-olive">{log.bodyFatPercentage}٪ چربی</p>
                    <p className="text-sm font-medium text-warm-olive">{log.muscleMass}kg عضله</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
