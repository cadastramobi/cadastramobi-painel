import { AdminAuthProvider } from './contexts/AdminAuthContext';
import { AppRoutes } from './routes';

function App() {
  return (
    <AdminAuthProvider>
      <AppRoutes />
    </AdminAuthProvider>
  );
}

export default App;
