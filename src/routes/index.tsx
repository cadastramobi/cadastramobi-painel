import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AdminRoute } from './AdminRoute';
import { AdminLayout } from '../components/layout/AdminLayout';
import { AdminLogin } from '../pages/auth/AdminLogin';
import { Dashboard } from '../pages/Dashboard';
import { Users } from '../pages/Users';
import { UserDetail } from '../pages/UserDetail';
import { Vehicles } from '../pages/Vehicles';
import { Certificates } from '../pages/Certificates';
import { CourseManagement } from '../pages/CourseManagement';
import { Questions } from '../pages/Questions';
import { Reports } from '../pages/Reports';

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<AdminLogin />} />

        <Route element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/users" element={<Users />} />
            <Route path="/users/:id" element={<UserDetail />} />
            <Route path="/vehicles" element={<Vehicles />} />
            <Route path="/vehicles/:id" element={<div className="text-center py-12 text-gray-500">Detalhe do veículo (em desenvolvimento)</div>} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/course-management" element={<CourseManagement />} />
            <Route path="/questions" element={<Questions />} />
            <Route path="/reports" element={<Reports />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
