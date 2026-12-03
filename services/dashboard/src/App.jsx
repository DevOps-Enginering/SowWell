import { Navigate, Route, Routes } from 'react-router'
import { ProtectedRoute } from './components/ProtectedRoute'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { OverviewPage } from './pages/OverviewPage'
import { RegisterPage } from './pages/RegisterPage'
import { SectionPage } from './pages/SectionPage'
import {
  CropsPage,
  FarmsPage,
  FinancePage,
  InventoryPage,
  LivestockPage,
  ReportsPage,
} from './pages/SectionPages'
import './App.css'

function App() {
  return (
    <Routes>
      {/* Public auth screens. */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Signed-in dashboard: the layout renders one section via <Outlet />. */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        }
      >
        <Route index element={<OverviewPage />} />
        <Route path="farms" element={<FarmsPage />} />
        <Route path="crops" element={<CropsPage />} />
        <Route path="livestock" element={<LivestockPage />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="finance" element={<FinancePage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route
          path="settings"
          element={
            <SectionPage
              title="Settings"
              description="Manage your account and preferences."
            />
          }
        />
      </Route>

      {/* Unknown paths fall back to the home page (or login). */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
