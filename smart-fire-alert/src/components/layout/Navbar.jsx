import { Bell, Menu, Search, Clock } from "lucide-react";
import useClock from "../../hooks/useClock";

export default function Navbar({ onMenuClick, collapsed }) {
  const { formattedDate, formattedTime } = useClock();

  return (
    <header className="sticky top-0 z-20 h-16 bg-white border-b border-gray-200 shadow-sm px-4 sm:px-6 flex items-center justify-between">

      {/* Left Section */}
      <div className="flex items-center gap-4">

        {/* Menu Button */}
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Toggle Sidebar"
        >
          <Menu className="w-5 h-5 text-gray-700" />
        </button>

        {!collapsed && (
          <div>
            <h1 className="text-lg font-bold text-gray-800">
              Smart Fire Alert System
            </h1>
            <p className="text-xs text-gray-500">
              Industrial Monitoring Dashboard
            </p>
          </div>
        )}
      </div>

      {/* Search Bar */}
      <div className="hidden md:flex flex-1 max-w-lg mx-8">
        <div className="relative w-full">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />

          <input
            type="text"
            placeholder="Search devices, alerts, contacts..."
            className="w-full rounded-xl border border-gray-300 bg-gray-50 py-2.5 pl-10 pr-4 text-sm focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">

        {/* System Status */}
        <div className="hidden lg:flex items-center gap-2 bg-green-50 px-3 py-2 rounded-xl">
          <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-sm font-medium text-green-700">
            System Online
          </span>
        </div>

        {/* Date & Time */}
        <div className="hidden xl:flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-xl">
          <Clock className="h-4 w-4 text-gray-600" />

          <span className="text-xs text-gray-600">
            {formattedDate}
          </span>

          <span className="text-gray-400">|</span>

          <span className="text-xs font-semibold text-gray-800">
            {formattedTime}
          </span>
        </div>

        {/* Mobile Search */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          aria-label="Search"
        >
          <Search className="w-5 h-5 text-gray-700" />
        </button>

        {/* Notifications */}
        <button
          className="relative p-2 rounded-lg hover:bg-gray-100"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5 text-gray-700" />

          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-3 border-l border-gray-200 pl-4">

          <div className="h-10 w-10 rounded-full bg-red-600 flex items-center justify-center text-white font-bold shadow">
            AS
          </div>

          <div className="hidden sm:block text-left">
            <p className="text-sm font-semibold text-gray-800">
              Ananya Sharma
            </p>

            <p className="text-xs text-gray-500">
              ADMIN
            </p>
          </div>

        </button>

      </div>
    </header>
  );
}