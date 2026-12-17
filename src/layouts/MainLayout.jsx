import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="bg-navy-900 text-lightblue-100 text-xs py-1.5 px-4 text-center border-b border-white/10">
        <strong>Educational Prototype Notice:</strong> NOVA BANK (ZANA) is a simulated banking application for learning purposes and does not open real bank accounts.
      </div>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
