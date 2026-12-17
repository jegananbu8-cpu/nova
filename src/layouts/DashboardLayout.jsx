import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="bg-navy-900 text-lightblue-100 text-xs py-1.5 px-4 text-center border-b border-white/10">
        <strong>Educational Prototype Notice:</strong> NOVA BANK (ZANA) does not process real financial transactions or KYC verification.
      </div>
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default DashboardLayout;
