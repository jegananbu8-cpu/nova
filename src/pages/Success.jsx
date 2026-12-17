import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowLeft, Clock, FileText, Shield, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getApplicationById, getApplicationByReference } from '../services/applicationService';
import { formatDate } from '../utils/formatDate';
import DashboardLayout from '../layouts/DashboardLayout';
import StatusBadge from '../components/common/StatusBadge';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';

const Success = () => {
  const { ref: applicationRef } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadApp = async () => {
      if (!applicationRef || !user) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const passedAppId = location.state?.applicationId;
        let app = null;

        if (passedAppId) {
          app = await getApplicationById(passedAppId);
        }
        if (!app) {
          app = await getApplicationByReference(applicationRef, user.uid);
        }
        setApplication(app);
      } catch (err) {
        console.error('Error loading submitted application:', err);
      } finally {
        setLoading(false);
      }
    };

    loadApp();
  }, [applicationRef, location.state, user]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader size="lg" text="Confirming your submission..." />
        </div>
      </DashboardLayout>
    );
  }

  if (!application) {
    return (
      <DashboardLayout>
        <div className="max-w-md mx-auto text-center py-12 space-y-6">
          <Shield size={48} className="text-red-500 mx-auto" />
          <h2 className="text-2xl font-bold text-navy-900">Application Not Found</h2>
          <p className="text-sm text-gray-600">
            We could not locate the application for reference <span className="font-mono font-semibold">{applicationRef}</span>.
          </p>
          <Button onClick={() => navigate('/dashboard')}>Return to Dashboard</Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
            <ArrowLeft size={16} className="mr-1.5" />
            Back to Dashboard
          </Button>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sm:p-10 text-center animate-slide-up">
          {/* Animated Success Badge */}
          <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full bg-green-100 animate-ping opacity-40" />
            <div className="relative w-24 h-24 bg-green-100 rounded-full flex items-center justify-center border-4 border-green-200 animate-fade-in">
              <CheckCircle2 size={48} className="text-green-600" />
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-2">
            Application Submitted Successfully!
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mb-8 max-w-md mx-auto">
            Thank you for applying with NOVA BANK. Your educational demo application has been saved securely.
          </p>

          <div className="space-y-3.5 mb-8 text-left">
            <div className="flex items-center justify-between p-4 bg-lightblue-50 rounded-xl border border-lightblue-100">
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-navy-700 shrink-0" />
                <span className="text-sm font-medium text-gray-700">Application Reference</span>
              </div>
              <span className="font-mono font-bold text-base sm:text-lg text-navy-900">
                {application.applicationReference}
              </span>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <Clock size={20} className="text-navy-700 shrink-0" />
                <span className="text-sm font-medium text-gray-700">Submission Date</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">
                {formatDate(application.submittedAt)}
              </span>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <Shield size={20} className="text-navy-700 shrink-0" />
                <span className="text-sm font-medium text-gray-700">Current Status</span>
              </div>
              <StatusBadge status={application.applicationStatus} />
            </div>
          </div>

          <div className="navy-gradient rounded-2xl p-5 text-white text-left mb-8">
            <div className="flex items-start gap-3">
              <Shield size={20} className="text-lightblue-300 mt-0.5 shrink-0" />
              <p className="text-xs sm:text-sm text-lightblue-100 leading-relaxed">
                <strong>Educational Prototype Reminder:</strong> Submitting this application does not open a real bank account or perform actual KYC verification.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={() => navigate('/dashboard')} className="flex-1" size="lg">
              Return to Dashboard
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate(`/application/${application.applicationId}`)}
              className="flex-1"
              size="lg"
            >
              View Details
              <ChevronRight size={18} className="ml-1.5" />
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Success;
