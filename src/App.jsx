import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/Layout.jsx';
import { HomePage } from '@/pages/Home.jsx';
import { LoginPage } from '@/pages/Login.jsx';
import { RegisterPage } from '@/pages/Register.jsx';
import { DashboardPage } from '@/pages/Dashboard.jsx';
import { ProtectedRoute } from '@/pages/ProtectedRoute.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}
