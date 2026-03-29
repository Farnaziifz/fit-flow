import { BrowserRouter } from 'react-router-dom';
import { FitflowProvider } from '@/hooks/useFitflowApp';
import { AppRoutes } from './routes';

export default function App() {
  return (
    <BrowserRouter>
      <FitflowProvider>
        <AppRoutes />
      </FitflowProvider>
    </BrowserRouter>
  );
}
