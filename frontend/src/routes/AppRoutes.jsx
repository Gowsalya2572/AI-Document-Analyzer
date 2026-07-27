import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';
import ProtectedRoute from './ProtectedRoute';

// Pages
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import Documents from '../pages/Documents';
import DocumentDetail from '../pages/DocumentDetail';

const AppRoutes = () => {
    return (
        <Routes>
            {/* Public Routes with MainLayout (Navbar/Footer) */}
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
            </Route>

            {/* Auth Routes */}
            <Route element={<AuthLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Route>

            {/* Protected Routes */}
            <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/documents" element={<Documents />} />
                <Route path="/document/:id" element={<DocumentDetail />} />
            </Route>
            
            <Route path="*" element={<div className="flex h-screen items-center justify-center text-[var(--ink)]">404 Not Found</div>} />
        </Routes>
    );
};

export default AppRoutes;
