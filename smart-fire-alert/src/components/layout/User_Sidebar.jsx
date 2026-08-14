import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  TriangleAlert,
  FileText,
  PhoneCall,
  Bell,
  User,
  LogOut,
  ShieldCheck,
  X,
} from "lucide-react";

const MENU_ITEMS = [
  {
    label: "Dashboard",
    path: "/user-dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: "Emergency Report",
    path: "/emergency-report",
    icon: TriangleAlert,
  },
  {
    label: "My Reports",
    path: "/my-reports",
    icon: FileText,
  },
  {
    label: "Emergency Contacts",
    path: "/user-contacts",
    icon: PhoneCall,
  },
  {
    label: "Notifications",
    path: "/notifications",
    icon: Bell,
  },
  {
    label: "Profile",
    path: "/profile",
    icon: User,
  },
];

export default function User_Sidebar({
  isOpen,
  onClose,
  collapsed,
}) {
  return (
    <>
      {/* Mobile Overlay */}

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}

      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-40
          bg-white border-r border-gray-200
          transition-all duration-300 ease-in-out
          flex flex-col shadow-sm
          ${collapsed ? "lg:w-20" : "lg:w-64"}
          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >

        {/* Logo */}

        <div
          className={`h-16 border-b flex items-center ${
            collapsed
              ? "justify-center"
              : "justify-between px-5"
          }`}
        >

          {!collapsed ? (
            <>
              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center">
                  <ShieldCheck className="text-white w-5 h-5" />
                </div>

                <div>
                  <h2 className="font-bold text-gray-800">
                    Smart Fire Alert
                  </h2>

                  <p className="text-xs text-gray-500">
                    Occupant Panel
                  </p>
                </div>

              </div>

              <button
                onClick={onClose}
                className="lg:hidden"
              >
                <X size={20} />
              </button>
            </>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center">
              <ShieldCheck className="text-white w-5 h-5" />
            </div>
          )}

        </div>

        {/* Navigation */}

        <nav className="flex-1 px-3 py-5 space-y-2">

          {MENU_ITEMS.map(
            ({ label, path, icon: Icon, end }) => (
              <NavLink
                key={path}
                to={path}
                end={end}
                onClick={onClose}
                className={({ isActive }) =>
                  `
                  flex items-center
                  ${collapsed ? "justify-center" : "gap-3 px-4"}
                  py-3 rounded-xl
                  transition-all duration-200
                  ${
                    isActive
                      ? "bg-red-100 text-red-600 font-semibold"
                      : "text-gray-600 hover:bg-gray-100"
                  }
                  `
                }
              >
                <Icon size={20} />

                {!collapsed && (
                  <span>{label}</span>
                )}
              </NavLink>
            )
          )}

          {/* Admin Panel */}

          <NavLink
            to="/"
            onClick={onClose}
            className={`
              flex items-center
              ${collapsed ? "justify-center" : "gap-3 px-4"}
              py-3 rounded-xl
              text-gray-600 hover:bg-gray-100
              transition-all duration-200
            `}
          >
            <ShieldCheck size={20} />

            {!collapsed && (
              <span>Admin Panel</span>
            )}
          </NavLink>

          {/* Logout */}

          <NavLink
            to="/logout"
            onClick={onClose}
            className={`
              flex items-center
              ${collapsed ? "justify-center" : "gap-3 px-4"}
              py-3 rounded-xl
              text-gray-600 hover:bg-gray-100
              transition-all duration-200
            `}
          >
            <LogOut size={20} />

            {!collapsed && (
              <span>Logout</span>
            )}
          </NavLink>

        </nav>

        {/* Footer */}

        <div className="border-t p-4">

          {collapsed ? (
            <div className="flex justify-center">
              <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>
            </div>
          ) : (
            <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-3">

              <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>

              <div>

                <p className="text-sm font-medium">
                  System Online
                </p>

                <p className="text-xs text-gray-500">
                  Monitoring Active
                </p>

              </div>

            </div>
          )}

        </div>

      </aside>
    </>
  );
}