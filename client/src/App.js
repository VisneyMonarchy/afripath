import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminScholarships from './pages/admin/ManageScholarships';
import AdminUniversities from './pages/admin/ManageUniversities';
import AdminPartners from './pages/admin/ManagePartners';
import AdminMentorship from './pages/admin/ManageMentorship';
import AdminNewsletter from './pages/admin/ManageNewsletter';
import AdminOpportunities from './pages/admin/ManageOpportunities';

import PartnerLayout from './pages/partner/PartnerLayout';
import PartnerDashboard from './pages/partner/Dashboard';
import PartnerOpportunities from './pages/partner/Opportunities';

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem' },
            success: { iconTheme: { primary: '#1a4a2e', secondary: '#fff' } },
          }}
        />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/admin" element={
            <ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="scholarships" element={<AdminScholarships />} />
            <Route path="universities" element={<AdminUniversities />} />
            <Route path="partners" element={<AdminPartners />} />
            <Route path="mentorship" element={<AdminMentorship />} />
            <Route path="newsletter" element={<AdminNewsletter />} />
            <Route path="opportunities" element={<AdminOpportunities />} />
          </Route>

          <Route path="/partner" element={
            <ProtectedRoute role="partner"><PartnerLayout /></ProtectedRoute>
          }>
            <Route index element={<PartnerDashboard />} />
            <Route path="opportunities" element={<PartnerOpportunities />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
