import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, BookOpen } from 'lucide-react';

export default function Layout({ children }) {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-18">
            <div className="flex items-center">
              <div className="relative mr-4">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-30 animate-pulse"></div>
                <BookOpen className="h-10 w-10 text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text relative z-10" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                Notes App
              </h1>
            </div>
            
            {user && (
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-700 bg-gradient-to-r from-blue-100 to-purple-100 px-3 py-1 rounded-full">
                  {user.email}
                </span>
                <button
                  onClick={handleSignOut}
                  className="inline-flex items-center px-4 py-2 border-2 border-gray-200 shadow-lg text-sm leading-4 font-semibold rounded-xl text-gray-700 bg-white/80 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 hover:border-red-200 focus:outline-none focus:ring-4 focus:ring-red-200 transition-all duration-300 transform hover:scale-105"
                >
                  <LogOut className="h-4 w-4 mr-2 text-red-500" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </main>
    </div>
  );
}