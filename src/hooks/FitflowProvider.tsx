import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { AppState, BodyAnalysis, UserProfile, WorkoutPlan } from '@/types';

const STORAGE_STATE = 'fitflow_state';
const STORAGE_AUTH = 'fitflow_auth';

function loadInitialState(): AppState {
  const saved = localStorage.getItem(STORAGE_STATE);
  if (!saved) {
    return { profile: null, bodyAnalyses: [], workoutPlan: null };
  }
  try {
    return JSON.parse(saved) as AppState;
  } catch {
    return { profile: null, bodyAnalyses: [], workoutPlan: null };
  }
}

export type FitflowContextValue = {
  state: AppState;
  isAuthenticated: boolean;
  setIsAuthenticated: (v: boolean) => void;
  updateProfile: (profile: UserProfile) => void;
  addBodyAnalysis: (analysis: BodyAnalysis) => void;
  saveWorkoutPlan: (plan: WorkoutPlan) => void;
  deleteWorkoutPlan: () => void;
  resetAllData: () => void;
};

const FitflowContext = createContext<FitflowContextValue | null>(null);

export function FitflowProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem(STORAGE_AUTH) === 'true',
  );
  const [state, setState] = useState<AppState>(loadInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_STATE, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    localStorage.setItem(STORAGE_AUTH, String(isAuthenticated));
  }, [isAuthenticated]);

  const updateProfile = useCallback((profile: UserProfile) => {
    setState((prev) => ({ ...prev, profile }));
  }, []);

  const addBodyAnalysis = useCallback((analysis: BodyAnalysis) => {
    setState((prev) => ({ ...prev, bodyAnalyses: [analysis, ...prev.bodyAnalyses] }));
  }, []);

  const saveWorkoutPlan = useCallback((plan: WorkoutPlan) => {
    setState((prev) => ({ ...prev, workoutPlan: plan }));
  }, []);

  const deleteWorkoutPlan = useCallback(() => {
    setState((prev) => ({ ...prev, workoutPlan: null }));
  }, []);

  const resetAllData = useCallback(() => {
    localStorage.removeItem(STORAGE_STATE);
    localStorage.removeItem(STORAGE_AUTH);
    window.location.reload();
  }, []);

  const value = useMemo(
    () => ({
      state,
      isAuthenticated,
      setIsAuthenticated,
      updateProfile,
      addBodyAnalysis,
      saveWorkoutPlan,
      deleteWorkoutPlan,
      resetAllData,
    }),
    [
      state,
      isAuthenticated,
      updateProfile,
      addBodyAnalysis,
      saveWorkoutPlan,
      deleteWorkoutPlan,
      resetAllData,
    ],
  );

  return <FitflowContext.Provider value={value}>{children}</FitflowContext.Provider>;
}

export function useFitflowApp(): FitflowContextValue {
  const ctx = useContext(FitflowContext);
  if (!ctx) {
    throw new Error('useFitflowApp must be used within FitflowProvider');
  }
  return ctx;
}
