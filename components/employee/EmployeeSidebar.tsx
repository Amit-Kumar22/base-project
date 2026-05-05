'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface EmployeeSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    name: 'Dashboard',
    path: '/employee/dashboard',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    name: 'Lead Conversations',
    path: '/employee/lead-conversation',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
  },
  {
    name: 'My Leads',
    path: '/employee/leads',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
];

export default function EmployeeSidebar({ isOpen, onClose }: EmployeeSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} aria-hidden="true" />
      )}
      <aside
        className={`fixed top-0 left-0 h-full w-60 bg-gradient-to-b from-teal-950 via-teal-900 to-teal-950 border-r border-teal-800/40 z-50 flex flex-col shadow-xl transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="h-14 flex items-center px-4 border-b border-teal-800/40 shrink-0">
          <div className="w-7 h-7 bg-gradient-to-br from-teal-400 to-teal-600 rounded-md flex items-center justify-center shadow-md mr-2.5">
            <span className="text-white font-bold text-xs">E</span>
          </div>
          <div>
            <p className="text-white text-sm font-semibold leading-tight">Einova CRM</p>
            <p className="text-teal-400 text-[10px] leading-tight">Employee Portal</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
          <p className="text-teal-500 text-[10px] font-semibold uppercase tracking-widest px-2 mb-2">Menu</p>
          {menuItems.map((item) => {
            const isActive = pathname === item.path || pathname.startsWith(item.path + '/');
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={onClose}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-all duration-150
                  ${isActive
                    ? 'bg-teal-600/30 text-teal-300 border border-teal-600/40'
                    : 'text-teal-200/70 hover:bg-teal-800/40 hover:text-teal-200'
                  }`}
              >
                <span className={isActive ? 'text-teal-400' : 'text-teal-500/70'}>{item.icon}</span>
                <span>{item.name}</span>
                {isActive && <span className="ml-auto w-1 h-4 bg-teal-400 rounded-full" />}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-3 border-t border-teal-800/40">
          <p className="text-teal-600 text-[10px] text-center">Employee Panel v1.0</p>
        </div>
      </aside>
    </>
  );
}
