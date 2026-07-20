import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LangProvider } from '@/context/LangContext'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { ProtectedRoute } from '@/components/layout/ProtectedRoute'
import { ToastContainer } from '@/components/ui/Toast'
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat'
import { OfflineIndicator } from '@/components/ui/OfflineIndicator'

// Pages
import { HomePage }                   from '@/components/pages/HomePage'
import { ServicesPage }               from '@/components/pages/ServicesPage'
import { ProductPage }                from '@/components/pages/ProductPage'
import { PlansPage }                  from '@/components/pages/PlansPage'
import { AboutPage, ContactPage }     from '@/components/pages/AboutContactPage'
import { LoginPage }                  from '@/components/pages/LoginPage'
import { DashboardPage }              from '@/components/dashboard/DashboardPage'

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <Routes>
          {/* ── Public routes with Navbar + Footer ── */}
          <Route element={<PublicLayout />}>
            <Route path="/"                    element={<HomePage />} />
            <Route path="/services"            element={<ServicesPage />} />
            <Route path="/edukira"             element={<ProductPage product="edukira" />} />
            <Route path="/edukira/plans"       element={<PlansPage product="edukira" />} />
            <Route path="/staffone"            element={<ProductPage product="staffone" />} />
            <Route path="/staffone/plans"      element={<PlansPage product="staffone" />} />
            <Route path="/about"               element={<AboutPage />} />
            <Route path="/contact"             element={<ContactPage />} />
          </Route>

          {/* ── Auth ── */}
          <Route path="/login" element={<LoginPage />} />

          {/* ── Protected dashboard ── */}
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />

          {/* ── Fallback ── */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <WhatsAppFloat />
        <ToastContainer />
        <OfflineIndicator />
      </BrowserRouter>
    </LangProvider>
  )
}
