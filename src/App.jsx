
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import DashboardLayout from './layouts/DashboardLayout'

import Dashboard from './pages/Dashboard'
import Leads from './pages/Leads'
import Customers from './pages/Customers'
import FollowUps from './pages/FollowUps'
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Dashboard Layout */}
        <Route path="/" element={<DashboardLayout />}>

          {/* Default Page */}
          <Route index element={<Dashboard />} />

          {/* Leads Page */}
          <Route path="leads" element={<Leads />} />

          <Route path="customers" element={<Customers />} />

          <Route path="followups" element={<FollowUps />} />

        </Route>

        {/* Unknown URL */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
