import { Outlet } from 'react-router-dom'
import { User } from 'lucide-react'
import Sidebar from '../components/Sidebar'

export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-sky-50/90 via-white to-blue-50/60">
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 px-4 sm:px-6 flex items-center justify-between border-b border-gray-200/80 bg-white/70 backdrop-blur-xl shrink-0">
          <span className="font-semibold text-gray-900 text-lg">Placement Prep</span>
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 shadow-sm">
            <User className="w-5 h-5 text-primary" />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
