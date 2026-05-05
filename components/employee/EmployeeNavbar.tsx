'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { getUser, clearAuth } from '@/lib/auth';
import { logoutUser } from '@/lib/apiService';
import Link from 'next/link';

interface EmployeeNavbarProps {
  onMenuClick?: () => void;
}

export default function EmployeeNavbar({ onMenuClick }: EmployeeNavbarProps) {
  const router = useRouter();
  const [user, setUser] = useState<{ fullName: string; email?: string } | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDropdownOpen]);

  const handleLogout = async () => {
    try { await logoutUser(); } catch { /* ignore */ }
    clearAuth();
    router.replace('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-nav-dark via-nav to-nav-light border-b border-teal-900/50 h-14 fixed top-0 left-0 right-0 z-50 shadow-lg">
      <div className="h-full px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onMenuClick} className="lg:hidden text-white hover:text-teal-400 transition-colors p-1.5 -ml-1" aria-label="Toggle menu">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="w-7 h-7 bg-gradient-to-br from-teal-400 to-teal-600 rounded-md flex items-center justify-center shadow-md lg:hidden">
            <span className="text-white font-bold text-xs">E</span>
          </div>
          <h1 className="text-sm font-semibold text-white lg:hidden">Einova CRM</h1>
        </div>

        {/* <div className="hidden lg:flex items-center">
          <span className="text-xs text-teal-300 bg-teal-900/40 px-2.5 py-1 rounded-full border border-teal-700/40">Employee Portal</span>
        </div> */}

        <div className="relative" ref={dropdownRef}>
          <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="flex items-center gap-2 text-white hover:text-teal-300 transition-colors">
            <div className="w-7 h-7 bg-teal-600 rounded-full flex items-center justify-center text-xs font-bold">
              {user?.fullName?.charAt(0)?.toUpperCase() || 'E'}
            </div>
            <span className="hidden sm:block text-sm font-medium max-w-28 truncate">{user?.fullName || 'Employee'}</span>
            <svg className="w-3.5 h-3.5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50">
              <div className="px-3 py-2 border-b border-gray-100">
                <p className="text-xs font-semibold text-gray-800 truncate">{user?.fullName}</p>
                <p className="text-[10px] text-teal-600 font-medium">EMPLOYEE</p>
              </div>
              <Link
                href="/employee/profile"
                onClick={() => setIsDropdownOpen(false)}
                className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                My Profile
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 text-xs text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
