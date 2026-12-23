
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

// import DashboardLayout from './layouts/DashboardLayout'

// import Dashboard from './pages/Dashboard'
// import Leads from './pages/Leads'
// import Customers from './pages/Customers'
// import FollowUps from './pages/FollowUps'

// import Login from './pages/Login'

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>

//         {/* Dashboard Layout */}
//         <Route path="/" element={<DashboardLayout />}>

//           {/* Default Page */}
//           <Route index element={<Dashboard />} />

//           {/* Leads Page */}
//           <Route path="leads" element={<Leads />} />

//           <Route path="customers" element={<Customers />} />

//           <Route path="followups" element={<FollowUps />} />

//         </Route>

//          <Route path="/login" element={<Login />} />

//         {/* Unknown URL */}
//         <Route path="*" element={<Navigate to="/" replace />} />

//       </Routes>
//     </BrowserRouter>
//   )
// }

// export default App


import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import DashboardLayout from './layouts/DashboardLayout'

import Dashboard from './pages/Dashboard'
import Leads from './pages/Leads'
import Customers from './pages/Customers'
import FollowUps from './pages/FollowUps'
import Login from './pages/Login'

import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Protected Pages */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<DashboardLayout />}>

            <Route index element={<Dashboard />} />
            <Route path="leads" element={<Leads />} />
            <Route path="customers" element={<Customers />} />
            <Route path="followups" element={<FollowUps />} />

          </Route>
        </Route>
        

        {/* Invalid URL */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App

