import { Navigate, useNavigate } from 'react-router-dom';
import LoginView from '@/features/auth/LoginView';
import { ROUTES } from '@/constants/navigation';
import { useFitflowApp } from '@/hooks/useFitflowApp';

/** مسیر: `/login` */
export default function LoginPage() {
  const { isAuthenticated, setIsAuthenticated } = useFitflowApp();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to={ROUTES.home} replace />;
  }

  return (
    <LoginView
      onLogin={() => {
        setIsAuthenticated(true);
        navigate(ROUTES.home, { replace: true });
      }}
    />
  );
}
