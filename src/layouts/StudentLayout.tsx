import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, ClipboardList, Lightbulb, Map, BookOpen, User, LogOut, Menu } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { useAuth } from "@/contexts/AuthContext";

// Yahan paths ko simplified kiya gaya hai taaki App.tsx se match karein
const sidebarItems = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Assessment", path: "/assessment", icon: ClipboardList },
  { label: "Recommendations", path: "/recommendation", icon: Lightbulb },
  { label: "Career Roadmap", path: "/roadmap", icon: Map },
  { label: "Resources", path: "/resources", icon: BookOpen },
  { label: "Profile", path: "/profile", icon: User },
];

export default function StudentLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Current active item nikalne ke liye logic
  const currentItem = sidebarItems.find((i) => i.path === location.pathname);

  return (
    <div className="min-h-screen flex">
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static z-50 top-0 left-0 h-screen w-64 bg-sidebar border-r border-sidebar-border flex flex-col transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="h-16 flex items-center px-5 border-b border-sidebar-border">
          <BrandLogo compact />
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          {sidebarItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  active
                    ? "bg-sidebar-accent text-primary"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-accent-foreground"
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-sidebar-border">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground transition-colors w-full"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 flex items-center px-4 border-b border-border bg-background/80 backdrop-blur-md">
          <button className="lg:hidden mr-3 text-foreground" onClick={() => setSidebarOpen(true)}>
            <Menu size={22} />
          </button>
          <h2 className="text-lg font-heading font-semibold text-foreground">
            {currentItem?.label || "Dashboard"}
          </h2>
        </header>
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          <div className="max-w-[1200px] mx-auto">
            {/* Outlet yahan child components (Assessment, Profile etc.) ko render karega */}
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}