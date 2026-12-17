import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import Button from '../components/common/Button';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-lightblue-100 text-navy-800 font-bold text-2xl mx-auto">
          404
        </div>
        <h1 className="text-3xl font-bold text-navy-900">Page Not Found</h1>
        <p className="text-gray-600 text-sm sm:text-base">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button onClick={() => navigate('/')}>
            <Home size={18} className="mr-2" />
            Return Home
          </Button>
          <Button variant="secondary" onClick={() => navigate('/dashboard')}>
            <ArrowLeft size={18} className="mr-2" />
            Dashboard
          </Button>
        </div>
        <p className="text-xs text-gray-400 pt-4">
          NOVA BANK &copy; {new Date().getFullYear()} &bull; ZANA Educational Prototype
        </p>
      </div>
    </div>
  );
};

export default NotFound;
