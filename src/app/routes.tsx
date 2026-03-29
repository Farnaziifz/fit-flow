import { lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { LoadingFallback } from '@/components/ui/LoadingFallback';
import { ROUTES } from '@/constants/navigation';
import { useFitflowApp } from '@/hooks/useFitflowApp';
import ProfileSetupPage from '@/pages/ProfileSetupPage';

const HomePage = lazy(() => import('@/pages/HomePage'));
const PlanPage = lazy(() => import('@/pages/PlanPage'));
const AnalysisPage = lazy(() => import('@/pages/AnalysisPage'));
const ProfilePage = lazy(() => import('@/pages/ProfilePage'));
const ProgramPage = lazy(() => import('@/pages/ProgramPage'));
const LoginPage = lazy(() => import('@/pages/LoginPage'));

function RequireAuth() {
  const { isAuthenticated } = useFitflowApp();
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.login} replace />;
  }
  return <Outlet />;
}

function RequireProfile() {
  const { state } = useFitflowApp();
  if (!state.profile) {
    return <ProfileSetupPage />;
  }
  return <Outlet />;
}

function AppShell() {
  const location = useLocation();
  return (
    <>
      <div className="relative mx-auto max-w-md min-h-screen overflow-x-hidden px-6 pb-32 text-right">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <Suspense fallback={<LoadingFallback />}>
              <Outlet />
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </div>
      <Navbar />
    </>
  );
}

function LoginRoute() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <LoginPage />
    </Suspense>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.login} element={<LoginRoute />} />
      <Route path="/" element={<RequireAuth />}>
        <Route element={<RequireProfile />}>
          <Route
            path="program"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <ProgramPage />
              </Suspense>
            }
          />
          <Route element={<AppShell />}>
            <Route
              index
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <HomePage />
                </Suspense>
              }
            />
            <Route
              path="plan"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <PlanPage />
                </Suspense>
              }
            />
            <Route
              path="analysis"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <AnalysisPage />
                </Suspense>
              }
            />
            <Route
              path="profile"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <ProfilePage />
                </Suspense>
              }
            />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  );
}
