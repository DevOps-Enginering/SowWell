import { Navigate, Route, Routes } from 'react-router'
import { ProtectedRoute } from './components/ProtectedRoute'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { OverviewPage } from './pages/OverviewPage'
import { RegisterPage } from './pages/RegisterPage'
import { SectionPage } from './pages/SectionPage'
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
        <Route
          path="farms"
          element={
            <SectionPage
              title="Farms & Fields"
              description="Keep track of your farm and its fields."
            />
          }
        />
        <Route
          path="crops"
          element={
            <SectionPage
              title="Crop Management"
              description="Plan and follow your crops through the season."
            />
          }
        />
        <Route
          path="livestock"
          element={
            <SectionPage
              title="Livestock Management"
              description="Keep simple records for your animals."
            />
          }
        />
        <Route
          path="inventory"
          element={
            <SectionPage
              title="Inventory"
              description="Track the supplies and tools you rely on."
            />
          }
        />
        <Route
          path="finance"
          element={
            <SectionPage
              title="Finance & Expenses"
              description="See where money comes in and goes out."
            />
          }
        />
        <Route
          path="reports"
          element={
            <SectionPage
              title="Reports & Analytics"
              description="Turn your records into useful insights."
            />
          }
        />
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
