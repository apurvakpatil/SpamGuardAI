import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, LogOut, Sun, Moon, Search, History, BookOpen, LifeBuoy, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../lib/utils';

export function Navbar({ activeTab, setActiveTab }) {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const tabs = [
    { id: 'detect', label: 'Detect Spam', icon: <Search className="h-4 w-4" /> },
    { id: 'history', label: 'History', icon: <History className="h-4 w-4" /> },
    { id: 'awareness', label: 'Awareness', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'help', label: 'Help & Support', icon: <LifeBuoy className="h-4 w-4" /> },
    { id: 'profile', label: 'Profile', icon: <User className="h-4 w-4" /> },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-base-700 bg-base-900/80 backdrop-blur supports-[backdrop-filter]:bg-base-900/60">
      <div className="container mx-auto px-4">
        <div className="h-16 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2 flex-shrink-0">
            <Shield className="h-6 w-6 text-primary-500" />
            <span className="font-bold text-xl tracking-tight text-text-main hidden sm:inline-block">SpamGuard AI</span>
          </Link>
          
          {/* Desktop Tabs */}
          <div className="hidden md:flex items-center gap-5">
            {activeTab && setActiveTab && tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  activeTab === tab.id 
                    ? "bg-primary-500/10 text-primary-600 dark:text-primary-400" 
                    : "text-text-muted hover:bg-base-800 hover:text-text-main"
                )}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
          
          {/* Right Actions */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-text-muted hover:bg-base-800 hover:text-text-main transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            
            <div className="h-6 w-px bg-base-700 mx-1 hidden sm:block"></div>

            {user ? (
              <button 
                onClick={handleLogout}
                className="flex items-center space-x-1 text-sm font-medium text-text-muted hover:text-spam transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline-block">Logout</span>
              </button>
            ) : (
              <Link 
                to="/login"
                className="flex items-center space-x-1 text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 transition-colors"
              >
                <User className="h-4 w-4" />
                <span className="hidden sm:inline-block">Login</span>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Tabs (scrollable row) */}
        {activeTab && setActiveTab && (
          <div className="md:hidden flex overflow-x-auto pb-2 -mb-px border-t border-base-700 pt-2 space-x-1 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors flex-shrink-0",
                  activeTab === tab.id 
                    ? "bg-primary-500 text-white" 
                    : "bg-base-800 text-text-muted border border-base-700"
                )}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
