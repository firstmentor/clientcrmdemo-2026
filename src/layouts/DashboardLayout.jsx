
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

function DashboardLayout() {
  return (
    <div className="min-h-screen flex bg-slate-50">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Header />

        <main className="p-8 flex-1">
          <Outlet />
        </main>

      </div>

    </div>
  )
}

export default DashboardLayout

// Important concept: {children} ka matlab hai ki DashboardLayout ke andar alag-alag pages ka content render kar sakte hain.