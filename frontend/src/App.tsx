import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { DashboardLayout } from './layouts/DashboardLayout';
import { ProtectedRoute, GuestRoute } from './components/ProtectedRoute';
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { ForgotPassword } from './pages/auth/ForgotPassword';
import { Dashboard } from './pages/Dashboard';
import { CaseList } from './pages/cases/CaseList';
import { CaseDetail } from './pages/cases/CaseDetail';
import { EmployeeList } from './pages/employees/EmployeeList';
import { ExpenseList } from './pages/expenses/ExpenseList';
import { MileageList } from './pages/mileage/MileageList';
import { TodoList } from './pages/todos/TodoList';
import { CategoryList } from './pages/catalog/CategoryList';
import { Notifications } from './pages/notifications/Notifications';
import { Profile } from './pages/profile/Profile';
import { Subscription } from './pages/subscription/Subscription';

export default function App() {
  return (
    <>
      <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
      <Routes>
        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="/forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />

        <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/cases" element={<CaseList />} />
          <Route path="/cases/:id" element={<CaseDetail />} />
          <Route path="/employees" element={<EmployeeList />} />
          <Route path="/expenses" element={<ExpenseList />} />
          <Route path="/mileage" element={<MileageList />} />
          <Route path="/todos" element={<TodoList />} />
          <Route path="/catalog" element={<CategoryList />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/subscription" element={<Subscription />} />
        </Route>

        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
}
