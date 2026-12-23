import {
  LayoutDashboard,
  Users,
  UserRound,
  CalendarCheck,
  Settings,
  LogOut,
  Building2,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Leads",
      path: "/leads",
      icon: Users,
    },
    {
      name: "Customers",
      path: "/customers",
      icon: UserRound,
    },
    {
      name: "Follow-ups",
      path: "/followups",
      icon: CalendarCheck,
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">
      <div className="h-20 flex items-center gap-3 px-6 border-b border-slate-700">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Building2 size={25} />
        </div>

        <div>
          <h2 className="text-xl font-bold">PNINFOSYS</h2>
          <p className="text-xs text-slate-400">CRM System</p>
        </div>
      </div>

      <div className="p-4 flex-1">
        <p className="text-xs text-slate-400 uppercase mb-4 px-3">Main Menu</p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-300 hover:bg-slate-800"
                  }`
                }
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <p className="text-xs text-slate-400 uppercase mt-8 mb-4 px-3">
          Settings
        </p>

        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 rounded-lg">
          <Settings size={20} />
          <span>Settings</span>
        </button>
      </div>

      <div className="p-4 border-t border-slate-700">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 text-slate-300 hover:bg-red-500/10 hover:text-red-400 rounded-lg transition"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;

// 1. use lucide-react – icons import karna.
// 2. menuItems – navigation ka data ek array mein rakhna.
// 3. .map() – array se multiple menu items banana.
// 4. item.active – active menu ko blue background dena.
// 5. hover:bg-slate-800 – mouse le jaane par background change karna.
