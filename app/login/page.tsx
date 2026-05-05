'use client';

import { useState, FormEvent, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { setAuthToken, setUser, getAuthToken, getUser } from '@/lib/auth';
import { loginUser } from '@/lib/apiService';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  
  // Generate CAPTCHA numbers only on client side to avoid hydration mismatch
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);

  // Check if user is already logged in
  useEffect(() => {
    const token = getAuthToken();
    if (token) {
      const userData = getUser();
      if (userData?.role === 'EMPLOYEE') {
        router.replace('/employee/dashboard');
      } else {
        router.replace('/dashboard');
      }
    } else {
      setIsCheckingAuth(false);
    }
  }, [router]);

  useEffect(() => {
    // Generate random numbers only on client side
    setNum1(Math.floor(Math.random() * 10) + 1);
    setNum2(Math.floor(Math.random() * 10) + 1);
  }, []);

  const correctAnswer = num1 + num2;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate CAPTCHA
    if (parseInt(captcha) !== correctAnswer) {
      setError('Incorrect CAPTCHA answer');
      return;
    }

    setLoading(true);

    try {
      const data = await loginUser(email, password);

      if (data.accessToken) {
        setAuthToken(data.accessToken);
        setUser(data.data);
        // Redirect based on role
        if (data.data.role === 'EMPLOYEE') {
          router.replace('/employee/dashboard');
        } else {
          router.replace('/dashboard');
        }
      } else {
        setError('Invalid credentials');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Login failed. Please try again.';
      setError(errorMessage);
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Show loading spinner while checking authentication
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
          <p className="text-white mt-4">Checking authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-sm border border-teal-200">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-2xl">E</span>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-semibold text-teal-900">Admin Login</h1>
          <p className="text-sm text-teal-600 mt-1">Sign in to access your dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-teal-900 mb-1.5">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 h-10 border border-teal-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-900 text-sm transition-all duration-200"
              placeholder="admin@gmail.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-teal-900 mb-1.5">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 h-10 border border-teal-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-900 text-sm transition-all duration-200"
              placeholder="Enter your password"
            />
          </div>

          <div>
            <label htmlFor="captcha" className="block text-sm font-medium text-teal-900 mb-1.5">
              Security Check: {num1 > 0 && num2 > 0 ? `${num1} + ${num2} = ?` : 'Loading...'}
            </label>
            <input
              id="captcha"
              type="text"
              value={captcha}
              onChange={(e) => setCaptcha(e.target.value)}
              required
              className="w-full px-3 h-10 border border-teal-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-900 text-sm transition-all duration-200"
              placeholder="Enter the answer"
              disabled={num1 === 0 || num2 === 0}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2.5 rounded-md text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || num1 === 0 || num2 === 0}
            className="w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white h-10 rounded-md font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-teal-100">
          <p className="text-xs text-teal-600 text-center">
            Einova CRM Admin Panel © 2026
          </p>
        </div>
      </div>
    </div>
  );
}
