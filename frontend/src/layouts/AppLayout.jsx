import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  LayoutDashboard, 
  BookHeart, 
  PenTool, 
  PieChart, 
  LogOut 
} from 'lucide-react';

const SidebarItem = ({ to, icon: Icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
        isActive 
          ? 'bg-primary/20 text-primary border border-primary/30' 
          : 'text-textMuted hover:bg-surfaceHover hover:text-text'
      }`
    }
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </NavLink>
);

const AppLayout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-surface/50 border-r border-border backdrop-blur-xl hidden md:flex flex-col sticky top-0 h-screen">
        <div className="p-6 border-b border-border">
          <div className="flex items-center space-x-3 text-primary">
            <BookHeart size={28} />
            <span className="font-serif text-2xl font-semibold tracking-wide text-text">REFLECT</span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <SidebarItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem to="/journals" icon={BookHeart} label="My Journals" />
          <SidebarItem to="/write" icon={PenTool} label="Write Entry" />
          <SidebarItem to="/analytics" icon={PieChart} label="Analytics" />
        </nav>

        <div className="p-4 border-t border-border">
          <div className="flex items-center space-x-3 px-4 py-3 mb-4 rounded-xl bg-surface">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-fear flex items-center justify-center text-text font-bold uppercase shadow-lg">
              {user?.username?.[0] || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-text truncate">{user?.username}</p>
              <p className="text-xs text-textMuted truncate">{user?.email}</p>
            </div>
          </div>
          
          <button 
            onClick={logout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-textMuted hover:bg-surfaceHover hover:text-anger rounded-xl transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* Mobile Header */}
        <header className="md:hidden bg-surface/80 backdrop-blur-md border-b border-border p-4 sticky top-0 z-50 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-primary">
            <BookHeart size={24} />
            <span className="font-serif text-xl font-semibold tracking-wide text-text">REFLECT</span>
          </div>
          {/* We would add a mobile hamburger menu here later */}
        </header>

        {/* Page Content */}
        <div className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
