import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import HandoverReceptionModal from './HandoverReceptionModal'

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-dark-900">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content area — offset for the fixed sidebar */}
      <div className="flex flex-col flex-1 ml-64">
        <Header />

        {/* Page content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>

      {/* Handover Reception — blocks UI if pending */}
      <HandoverReceptionModal />
    </div>
  )
}
