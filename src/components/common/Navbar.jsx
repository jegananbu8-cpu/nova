import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, LayoutDashboard, FilePlus2, User, LogOut, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from './Button';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, userProfile, logout, isAuthenticated, isAdmin } = useAuth();

  const isHome = location.pathname === '/';

  const handleLogout = async () => {
    try {
      await logout();
      setMobileMenuOpen(false);
      navigate('/');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    if (!isHome) {
      navigate(`/#${sectionId}`);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const homeSections = [
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'why', label: 'Why Choose Us' },
    { id: 'security', label: 'Security' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 glass border-b border-gray-200/80 bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 navy-gradient rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
              N
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-xl tracking-tight text-navy-900">
                NOVA<span className="text-lightblue-500">BANK</span>
              </span>
              <span className="text-[10px] font-medium text-gray-400 tracking-widest uppercase">
                ZANA Prototype
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {isHome && (
              <div className="flex items-center gap-6 mr-2">
                {homeSections.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className="text-sm font-medium text-gray-600 hover:text-navy-800 transition-colors"
                  >
                    {sec.label}
                  </button>
                ))}
              </div>
            )}

            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link
                  to="/dashboard"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === '/dashboard'
                      ? 'bg-lightblue-50 text-navy-800'
                      : 'text-gray-600 hover:text-navy-800 hover:bg-gray-50'
                  }`}
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>
                <Link
                  to="/apply"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === '/apply'
                      ? 'bg-lightblue-50 text-navy-800'
                      : 'text-gray-600 hover:text-navy-800 hover:bg-gray-50'
                  }`}
                >
                  <FilePlus2 size={16} />
                  Open Account
                </Link>
                <Link
                  to="/profile"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === '/profile'
                      ? 'bg-lightblue-50 text-navy-800'
                      : 'text-gray-600 hover:text-navy-800 hover:bg-gray-50'
                  }`}
                >
                  <User size={16} />
                  {userProfile?.fullName?.split(' ')[0] || user?.displayName?.split(' ')[0] || 'Profile'}
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname === '/admin'
                        ? 'bg-navy-800 text-white'
                        : 'text-navy-700 bg-lightblue-50 hover:bg-lightblue-100'
                    }`}
                  >
                    <ShieldAlert size={16} />
                    Admin
                  </Link>
                )}
                <Button variant="ghost" size="sm" onClick={handleLogout} className="text-red-600 hover:bg-red-50 hover:text-red-700">
                  <LogOut size={16} className="mr-1.5" />
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="text-sm font-medium text-navy-700 hover:text-navy-900 px-3 py-2 rounded-lg hover:bg-lightblue-50 transition-colors"
                >
                  Sign In
                </Link>
                <Button onClick={() => navigate('/register')} size="sm">
                  Open New Account
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-navy-800 hover:bg-gray-100 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            {isHome && (
              <div className="pb-3 mb-3 border-b border-gray-100 space-y-1">
                {homeSections.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-navy-800 hover:bg-gray-50"
                  >
                    {sec.label}
                  </button>
                ))}
              </div>
            )}

            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-lightblue-50"
                >
                  <LayoutDashboard size={18} /> Dashboard
                </Link>
                <Link
                  to="/apply"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-lightblue-50"
                >
                  <FilePlus2 size={18} /> Open New Account
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-lightblue-50"
                >
                  <User size={18} /> Profile Settings
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-navy-800 bg-lightblue-50"
                  >
                    <ShieldAlert size={18} /> Admin Dashboard
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-2 w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  <LogOut size={18} /> Logout
                </button>
              </>
            ) : (
              <div className="space-y-2 pt-1">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-2.5 rounded-xl text-sm font-semibold text-navy-700 border border-navy-200 hover:bg-lightblue-50"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-navy-700 hover:bg-navy-600"
                >
                  Open New Account
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
