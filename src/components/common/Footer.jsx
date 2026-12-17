import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, ShieldCheck } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="navy-gradient text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                N
              </div>
              <span className="font-bold text-xl tracking-tight">
                NOVA<span className="text-lightblue-400">BANK</span>
              </span>
            </div>
            <p className="text-lightblue-200 text-sm leading-relaxed max-w-xs mb-4">
              Banking Made Simple, Secure and Smart. Educational online bank account opening prototype (Project ZANA).
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 text-xs text-lightblue-200">
              <ShieldCheck size={14} className="text-lightblue-400 shrink-0" />
              Educational Prototype Only
            </div>
          </div>

          {/* Account Products */}
          <div>
            <h4 className="font-semibold text-white mb-4">Account Types</h4>
            <ul className="space-y-2.5 text-lightblue-200 text-sm">
              <li>
                <Link to="/apply" className="hover:text-white transition-colors">
                  Savings Account
                </Link>
              </li>
              <li>
                <Link to="/apply" className="hover:text-white transition-colors">
                  Current Account
                </Link>
              </li>
              <li>
                <Link to="/apply" className="hover:text-white transition-colors">
                  Salary Account
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Track Application
                </Link>
              </li>
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-lightblue-200 text-sm">
              <li>
                <Link to="/#about" className="hover:text-white transition-colors">
                  About NOVA BANK
                </Link>
              </li>
              <li>
                <Link to="/#services" className="hover:text-white transition-colors">
                  Banking Services
                </Link>
              </li>
              <li>
                <Link to="/#security" className="hover:text-white transition-colors">
                  Security &amp; Privacy
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Customer Portal
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2.5 text-lightblue-200 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-lightblue-400" />
                <span>123 Banking Street, Fort, Mumbai, Maharashtra 400001</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-lightblue-400" />
                <span>+91 22 1234 5678</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0 text-lightblue-400" />
                <span>support@novabank-demo.example</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={16} className="shrink-0 text-lightblue-400" />
                <span>Mon - Sat: 9:00 AM - 6:00 PM IST</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-lightblue-300">
          <p>&copy; {currentYear} NOVA BANK (ZANA). Educational Banking Prototype.</p>
          <p className="text-center md:text-right text-xs text-lightblue-200/90">
            <strong>Disclaimer:</strong> Not a real banking service. Does not perform actual KYC or open real bank accounts.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
