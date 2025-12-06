import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';
import { useAdminStore } from '../store/adminStore';

export default function AdminLayout() {
  const { sidebarOpen } = useAdminStore();

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <TopNav />
      
      {/* Main Content */}
      <main
        className={`pt-16 transition-all duration-300 ${
          sidebarOpen ? 'lg:ml-64' : 'lg:ml-0'
        }`}
      >
        <div className="p-4 lg:p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

