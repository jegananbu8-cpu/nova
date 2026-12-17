import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Shield,
  Smartphone,
  CreditCard,
  Users,
  Clock,
  Lock,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  CheckCircle2,
  Landmark,
  Briefcase,
} from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location.hash]);

  const handleOpenAccount = () => {
    navigate(isAuthenticated ? '/apply' : '/register');
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const aboutFeatures = [
    {
      icon: <Shield size={28} className="text-navy-700" />,
      title: 'Protected Application Flow',
      desc: 'Firebase Authentication and Firestore security rules isolate every applicant record.',
    },
    {
      icon: <Smartphone size={28} className="text-navy-700" />,
      title: '100% Paperless Steps',
      desc: 'Guided 7-step digital onboarding works seamlessly across mobile, tablet, and desktop.',
    },
    {
      icon: <CreditCard size={28} className="text-navy-700" />,
      title: 'Instant Reference Tracking',
      desc: 'Receive a unique NOVA reference number immediately upon submitting your application.',
    },
    {
      icon: <Users size={28} className="text-navy-700" />,
      title: 'Individual & Joint Options',
      desc: 'Choose between individual or joint account setups with nominee registration.',
    },
  ];

  const services = [
    {
      icon: <Landmark size={28} className="text-white" />,
      title: 'Savings Account',
      desc: 'Everyday personal banking with digital services, debit card, UPI, and flexible deposits.',
      badge: 'Most Popular',
      color: 'bg-navy-800',
    },
    {
      icon: <Briefcase size={28} className="text-white" />,
      title: 'Current Account',
      desc: 'Built for businesses, entrepreneurs, and frequent high-volume transactions.',
      badge: 'For Business',
      color: 'bg-navy-700',
    },
    {
      icon: <CreditCard size={28} className="text-white" />,
      title: 'Salary Account',
      desc: 'Tailored zero-balance convenience for salaried professionals with mobile banking.',
      badge: 'Zero Balance',
      color: 'bg-lightblue-500',
    },
  ];

  const whyChooseUs = [
    {
      icon: <Clock size={24} className="text-navy-700" />,
      title: 'Guided 7-Step Application',
      desc: 'Clear progress tracking, real-time validation, and full review before you submit.',
    },
    {
      icon: <Lock size={24} className="text-navy-700" />,
      title: 'Privacy-First Architecture',
      desc: 'We never collect full Aadhaar numbers, OTPs, card numbers, CVVs, or banking PINs.',
    },
    {
      icon: <CheckCircle2 size={24} className="text-navy-700" />,
      title: 'Transparent Status Updates',
      desc: 'Track your application from Pending to Under Review and final decision in your dashboard.',
    },
  ];

  return (
    <MainLayout>
      {/* Hero Banner */}
      <section className="navy-gradient relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-lightblue-400 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-lightblue-500 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-lightblue-200 text-xs font-semibold uppercase tracking-wider mb-6 animate-fade-in border border-white/15">
              <span className="w-2 h-2 rounded-full bg-lightblue-400 animate-pulse" />
              NOVA BANK &bull; Digital Onboarding Prototype
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-tight animate-fade-in">
              Banking Made Simple, Secure and Smart.
            </h1>
            <p className="text-lightblue-200 text-base sm:text-xl mb-9 max-w-2xl mx-auto leading-relaxed animate-fade-in">
              Experience a modern online bank account opening workflow with NOVA BANK. Built with React and Firebase as an educational prototype.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Button
                onClick={handleOpenAccount}
                size="lg"
                className="bg-white !text-navy-900 hover:bg-lightblue-50 shadow-navy-lg"
              >
                Open New Account
                <ArrowRight size={20} className="ml-2" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection('services')}
                className="!text-white !border-white/40 hover:!bg-white/10"
              >
                Explore Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Prototype Trust Strip */}
      <section className="bg-white py-6 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-6 md:gap-14 text-xs sm:text-sm font-medium text-gray-500">
            <span className="flex items-center gap-2">
              <Shield size={16} className="text-navy-700" /> Firebase Auth Protected
            </span>
            <span className="flex items-center gap-2">
              <Lock size={16} className="text-navy-700" /> Firestore User Isolation
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-navy-700" /> Restricted Document Uploads
            </span>
            <span className="flex items-center gap-2">
              <Clock size={16} className="text-navy-700" /> Educational Prototype Only
            </span>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-lightblue-500">
              About Us
            </span>
            <h2 className="text-3xl font-bold text-navy-900 mt-2 mb-4">About NOVA BANK</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              NOVA BANK (Project ZANA) demonstrates a clean, secure, and user-centric digital bank account opening platform designed for clarity, accessibility, and data privacy.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutFeatures.map((feature, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-lightblue-50/70 border border-lightblue-100 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-4 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-navy-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banking Services */}
      <section id="services" className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-lightblue-500">
              Account Offerings
            </span>
            <h2 className="text-3xl font-bold text-navy-900 mt-2 mb-4">Banking Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Select the account category that matches your personal or business requirements.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="card p-8 flex flex-col justify-between hover:border-navy-300 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center group-hover:scale-105 transition-transform`}
                    >
                      {service.icon}
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-lightblue-50 text-navy-700 border border-lightblue-100">
                      {service.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-navy-900 mb-3">{service.title}</h3>
                  <p className="text-sm text-gray-600 mb-6 leading-relaxed">{service.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={handleOpenAccount}
                  className="inline-flex items-center text-sm font-semibold text-navy-700 hover:text-navy-900 group-hover:translate-x-1 transition-transform"
                >
                  Apply Now <ChevronRight size={16} className="ml-1" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-lightblue-500">
              Our Promise
            </span>
            <h2 className="text-3xl font-bold text-navy-900 mt-2 mb-4">Why Choose NOVA BANK?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyChooseUs.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-lightblue-50/70 border border-lightblue-100"
              >
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-4 shadow-sm">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Privacy */}
      <section id="security" className="py-16 sm:py-20 navy-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-lightblue-300">
                Built-In Safeguards
              </span>
              <h2 className="text-3xl font-bold text-white mt-2 mb-6">Security &amp; Privacy</h2>
              <ul className="space-y-4 text-lightblue-100 text-base sm:text-lg">
                <li className="flex items-start gap-3">
                  <Lock size={20} className="text-lightblue-400 mt-1 shrink-0" />
                  <span>Firebase Authentication with email verification &amp; password reset</span>
                </li>
                <li className="flex items-start gap-3">
                  <Lock size={20} className="text-lightblue-400 mt-1 shrink-0" />
                  <span>Strict Cloud Firestore Security Rules isolating user records</span>
                </li>
                <li className="flex items-start gap-3">
                  <Lock size={20} className="text-lightblue-400 mt-1 shrink-0" />
                  <span>No passwords, full Aadhaar numbers, OTPs, or CVVs stored</span>
                </li>
                <li className="flex items-start gap-3">
                  <Lock size={20} className="text-lightblue-400 mt-1 shrink-0" />
                  <span>Document uploads restricted by file type and 5 MB max size</span>
                </li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-3">
                Educational Prototype Notice
              </h3>
              <p className="text-lightblue-200 text-sm leading-relaxed mb-6">
                NOVA BANK (ZANA) is a fictional educational demonstration application. Submitting an application does not constitute KYC verification, credit assessment, or actual bank account opening.
              </p>
              <div className="flex items-center gap-2.5 text-lightblue-200 text-sm font-medium">
                <Shield size={18} className="text-lightblue-400 shrink-0" />
                <span>Privacy-First Architecture by Design</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us */}
      <section id="contact" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-900 mb-3">Contact Information</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Need help with your application? Reach out to our demonstration support desk.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-lightblue-50 flex items-center justify-center shrink-0">
                  <MapPin size={22} className="text-navy-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Head Office (Demo)</h4>
                  <p className="text-sm text-gray-600 mt-0.5">
                    123 Banking Street, Fort, Mumbai, Maharashtra 400001, India
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-lightblue-50 flex items-center justify-center shrink-0">
                  <Phone size={22} className="text-navy-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Customer Support</h4>
                  <p className="text-sm text-gray-600 mt-0.5">+91 22 1234 5678 (Mon - Sat, 9 AM - 6 PM IST)</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-lightblue-50 flex items-center justify-center shrink-0">
                  <Mail size={22} className="text-navy-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Email Desk</h4>
                  <p className="text-sm text-gray-600 mt-0.5">support@novabank-demo.example</p>
                </div>
              </div>
            </div>

            <div className="card p-8 bg-lightblue-50/60 border border-lightblue-100">
              <h3 className="text-xl font-bold text-navy-900 mb-3">
                Ready to Open an Account?
              </h3>
              <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                Register with your email address, complete the 7-step application form, and track your status in real time from your dashboard.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button onClick={handleOpenAccount} className="flex-1">
                  Open New Account
                  <ArrowRight size={18} className="ml-2" />
                </Button>
                <Button variant="secondary" onClick={() => navigate('/login')} className="flex-1">
                  Sign In
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Home;
