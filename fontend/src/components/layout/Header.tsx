import { APP_NAME } from '../../constants';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getCookie, deleteCookie } from '../../utils/cookies';

interface User {
  id: string;
  email: string;
  name: string;
}

export function Header() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const token = getCookie('token');
    const userStr = localStorage.getItem('user');
    
    if (token && userStr) {
      try {
        setUser(JSON.parse(userStr));
      } catch (error) {
        console.error('Failed to parse user data');
      }
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    deleteCookie('token');
    localStorage.removeItem('user');
    setUser(null);
    setShowMenu(false);
    navigate('/');
  };

  // Get initials from user name for avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-700/50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">🪷</span>
          </div>
          <h1 className="text-xl font-bold text-white">{APP_NAME}</h1>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-slate-300 hover:text-white transition">
            Features
          </a>
          <a href="#how-it-works" className="text-slate-300 hover:text-white transition">
            How It Works
          </a>
          <a href="#stats" className="text-slate-300 hover:text-white transition">
            Community
          </a>
        </div>

        {/* CTA Buttons or User Menu */}
        <div className="flex items-center gap-3">
          {!loading && user ? (
            <div className="relative">
              {/* Avatar Button */}
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white font-semibold hover:shadow-lg transition cursor-pointer"
                title={user.name}
              >
                {getInitials(user.name)}
              </button>

              {/* Dropdown Menu */}
              {showMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-lg shadow-xl overflow-hidden">
                  {/* User Info */}
                  <div className="px-4 py-3 border-b border-slate-700">
                    <p className="text-white font-semibold">{user.name}</p>
                    <p className="text-slate-400 text-sm">{user.email}</p>
                  </div>

                  {/* Menu Items */}
                  <div className="py-2">
                    <button
                      onClick={() => {
                        navigate('/profile');
                        setShowMenu(false);
                      }}
                      className="w-full px-4 py-3 text-left text-slate-900 hover:bg-blue-600/20 hover:text-blue-600 transition flex items-center gap-3 font-medium"
                    >
                      <span className="text-lg">👤</span> Profile
                    </button>

                    <button
                      onClick={() => {
                        navigate('/settings');
                        setShowMenu(false);
                      }}
                      className="w-full px-4 py-3 text-left text-slate-900 hover:bg-blue-600/20 hover:text-blue-600 transition flex items-center gap-3 font-medium"
                    >
                      <span className="text-lg">⚙️</span> Settings
                    </button>

                    <button
                      onClick={() => {
                        navigate('/help');
                        setShowMenu(false);
                      }}
                      className="w-full px-4 py-3 text-left text-slate-900 hover:bg-blue-600/20 hover:text-blue-600 transition flex items-center gap-3 font-medium"
                    >
                      <span className="text-lg">❓</span> Help
                    </button>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-slate-700" />

                  {/* Logout */}
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-red-400 hover:bg-red-500/10 hover:text-red-300 transition flex items-center gap-2"
                  >
                    <span>🚪</span> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/auth/login" className="px-6 py-2 text-white font-medium hover:text-blue-400 transition rounded-lg">
                Sign In
              </Link>
              <Link to="/auth/register" className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition font-medium shadow-lg">
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Close menu when clicking outside */}
      {showMenu && (
        <div
          className="fixed inset-0"
          onClick={() => setShowMenu(false)}
        />
      )}
    </header>
  );
}
