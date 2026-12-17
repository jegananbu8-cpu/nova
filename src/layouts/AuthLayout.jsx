import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const AuthLayout = ({ children, icon, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-lightblue-50 via-white to-lightblue-100/60 flex flex-col justify-between py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-navy-900 mb-6 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to NOVA BANK Home
        </Link>

        <div className="text-center mb-6">
          <div className="w-16 h-16 navy-gradient rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-navy-lg">
            {icon}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-2">{title}</h1>
          {subtitle && <p className="text-sm sm:text-base text-gray-600">{subtitle}</p>}
        </div>

        {children}
      </div>

      <footer className="text-center text-xs text-gray-500 mt-8">
        NOVA BANK &copy; {new Date().getFullYear()} &bull; ZANA Educational Prototype (Not a Real Bank)
      </footer>
    </div>
  );
};

export default AuthLayout;
