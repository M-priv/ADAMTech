import React from 'react';
import {
  LayoutDashboard,
  Dna,
  Pill,
  BarChart3,
  FlaskConical,
  Settings,
  Bell,
  ChevronDown,
  Search
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'stratification', label: 'Patient Stratification', icon: Dna },
  { id: 'cds', label: 'Clinical Decision Support', icon: Pill },
  { id: 'rwe', label: 'Real-World Evidence', icon: BarChart3 },
  { id: 'trials', label: 'Trial Enrichment', icon: FlaskConical },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Layout({ currentPage, onNavigate, children }) {
  return (
    <div className="flex h-screen bg-[#F5F7FA]">
      {/* Left Sidebar */}
      <aside className="w-60 bg-[#1B3A5C] flex flex-col fixed h-full">
        {/* Logo/Brand */}
        <div className="p-5 border-b border-[#2A4A6C]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#2E75B6] rounded-lg flex items-center justify-center">
              <Dna className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white font-semibold text-sm leading-tight">PGx Intelligence</h1>
              <span className="text-[#8BA3C7] text-xs">Platform</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 overflow-y-auto">
          <ul className="space-y-1 px-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className={`
                      w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                      transition-colors duration-150
                      ${isActive 
                        ? 'bg-[#2A4A6C] text-white border-l-2 border-[#60A5FA] ml-0 pl-[10px]' 
                        : 'text-[#B8C9DC] hover:bg-[#2A4A6C] hover:text-white'
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-[#2A4A6C]">
          <div className="text-[#8BA3C7] text-xs">
            <p>PGx Platform v1.0.0</p>
            <p className="mt-1">© 2025 PharmaCorp Inc.</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 ml-60 flex flex-col">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-10">
          {/* Search Bar */}
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search patients, trials, or genes..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm
                         placeholder-gray-400 focus:outline-none focus:border-[#2E75B6] focus:ring-1 focus:ring-[#2E75B6]"
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <button className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                4
              </span>
            </button>

            {/* User Menu */}
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="w-9 h-9 bg-[#2E75B6] rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">SC</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">Dr. Sarah Chen</p>
                  <p className="text-xs text-gray-500">Clinical Lead</p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
