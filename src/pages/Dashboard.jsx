import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  CreditCard,
  Calendar,
  LogOut,
  Edit2,
  ChevronRight,
  MailCheck,
  RefreshCw,
  FilePlus2,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getUserApplications } from '../services/applicationService';
import { getAuthErrorMessage } from '../services/authService';
import DashboardLayout from '../layouts/DashboardLayout';
import StatusBadge from '../components/common/StatusBadge';
import { formatDate, formatCurrency, toTitleCase } from '../utils/formatDate';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';
import Loader from '../components/common/Loader';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, userProfile, logout, verifyEmail, reloadUser } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [verifyMessage, setVerifyMessage] = useState(null);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (!user) return;
      try {
        setLoading(true);
        const apps = await getUserApplications(user.uid);
        setApplications(apps);
      } catch (err) {
        setError(err.message || 'Failed to load your applications.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleResendVerification = async () => {
    setError(null);
    setVerifyMessage(null);
    setVerifying(true);
    try {
      await verifyEmail();
      setVerifyMessage('Verification email sent! Please check your inbox.');
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setVerifying(false);
    }
  };

  const handleRefreshVerification = async () => {
    setError(null);
    setVerifying(true);
    try {
      const updated = await reloadUser();
      if (updated?.emailVerified) {
        setVerifyMessage('Your email address is now verified.');
      } else {
        setVerifyMessage('Email is still not verified. Please click the link sent to your inbox.');
      }
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setVerifying(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader size="lg" text="Loading your dashboard..." />
        </div>
      </DashboardLayout>
    );
  }

  const latestApp = applications[0];
  const displayName = userProfile?.fullName || user?.displayName || user?.email;

  return (
    <DashboardLayout>
      {/* Welcome & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-in">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">
            Welcome back, {displayName}
          </h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">
            Manage your profile and track your NOVA BANK account opening applications.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="secondary" size="sm" onClick={() => navigate('/profile')}>
            <Edit2 size={16} className="mr-1.5" />
            Edit Profile
          </Button>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="text-red-600 hover:bg-red-50">
            <LogOut size={16} className="mr-1.5" />
            Logout
          </Button>
        </div>
      </div>

      {/* Email Verification Banner */}
      {user && !user.emailVerified && (
        <div className="mb-6 bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <MailCheck size={22} className="text-amber-600 mt-0.5 shrink-0" />
            <div>
              <h3 className="font-semibold text-amber-900 text-sm sm:text-base">
                Verify Your Email Address
              </h3>
              <p className="text-xs sm:text-sm text-amber-800 mt-0.5">
                Please verify <strong>{user.email}</strong> via the link sent to your inbox.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button size="sm" variant="secondary" onClick={handleResendVerification} loading={verifying}>
              Resend Email
            </Button>
            <Button size="sm" variant="ghost" onClick={handleRefreshVerification} disabled={verifying}>
              <RefreshCw size={15} className="mr-1" />
              Refresh
            </Button>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6">
          <Alert type="error" message={error} dismissible onDismiss={() => setError(null)} />
        </div>
      )}

      {verifyMessage && (
        <div className="mb-6">
          <Alert type="info" message={verifyMessage} dismissible onDismiss={() => setVerifyMessage(null)} />
        </div>
      )}

      {/* User Profile + Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="card p-5 flex items-center justify-between">
          <div className="min-w-0">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Applicant Profile</p>
            <p className="text-base font-bold text-navy-900 truncate mt-1">{displayName}</p>
            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-lightblue-50 text-navy-700 flex items-center justify-center shrink-0">
            <User size={22} />
          </div>
        </div>

        <div className="card p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Applications</p>
            <p className="text-2xl font-bold text-navy-900 mt-1">{applications.length}</p>
            <p className="text-xs text-gray-500">
              Member since {userProfile?.createdAt ? formatDate(userProfile.createdAt, 'MMM yyyy') : 'Today'}
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-lightblue-50 text-navy-700 flex items-center justify-center shrink-0">
            <CreditCard size={22} />
          </div>
        </div>

        <div className="card p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Current Status</p>
            <div className="mt-2">
              {latestApp ? (
                <StatusBadge status={latestApp.applicationStatus} />
              ) : (
                <span className="text-sm font-medium text-gray-400">No Submission</span>
              )}
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-lightblue-50 text-navy-700 flex items-center justify-center shrink-0">
            <ShieldCheck size={22} />
          </div>
        </div>

        <div className="card p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Account Type</p>
            <p className="text-lg font-bold text-navy-900 mt-1">
              {latestApp?.accountInformation?.accountType
                ? `${toTitleCase(latestApp.accountInformation.accountType)} Account`
                : 'Not Selected'}
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0">
            <Calendar size={22} />
          </div>
        </div>
      </div>

      {/* Latest Application Card */}
      {latestApp ? (
        <div className="card p-6 sm:p-8 mb-8 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Latest Account Application</h2>
              <p className="text-sm text-gray-500 mt-0.5">
                Reference Number:{' '}
                <span className="font-mono font-bold text-navy-800">
                  {latestApp.applicationReference}
                </span>
              </p>
            </div>
            <StatusBadge status={latestApp.applicationStatus} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                Submission Date
              </p>
              <p className="text-gray-900 font-semibold mt-1">{formatDate(latestApp.submittedAt)}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                Account Type
              </p>
              <p className="text-gray-900 font-semibold mt-1">
                {toTitleCase(latestApp.accountInformation?.accountType)} Account
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                Application Status
              </p>
              <p className="text-gray-900 font-semibold mt-1">{latestApp.applicationStatus}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                Initial Deposit
              </p>
              <p className="text-gray-900 font-semibold mt-1">
                {latestApp.accountInformation?.initialDeposit
                  ? formatCurrency(
                      latestApp.accountInformation.initialDeposit,
                      latestApp.accountInformation.preferredCurrency || 'INR'
                    )
                  : '—'}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() => navigate(`/application/${latestApp.applicationId}`)}
              className="flex-1"
            >
              View Application Details
              <ChevronRight size={18} className="ml-1.5" />
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate('/profile')}
              className="flex-1 sm:flex-initial"
            >
              <Edit2 size={16} className="mr-1.5" />
              Edit Profile
            </Button>
          </div>
        </div>
      ) : (
        <div className="bg-lightblue-50 border border-lightblue-200 rounded-2xl p-8 sm:p-10 text-center mb-8 animate-fade-in">
          <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4">
            <FilePlus2 size={32} className="text-navy-700" />
          </div>
          <h2 className="text-xl font-bold text-navy-900 mb-2">No Applications Submitted Yet</h2>
          <p className="text-sm sm:text-base text-gray-600 mb-6 max-w-md mx-auto">
            Ready to try the NOVA BANK online onboarding workflow? Complete our 7-step form to generate your application reference.
          </p>
          <Button onClick={() => navigate('/apply')} size="lg">
            Open New Account
            <ChevronRight size={18} className="ml-1.5" />
          </Button>
        </div>
      )}

      {/* Application History */}
      {applications.length > 0 && (
        <div className="animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-navy-900">Your Applications</h3>
            {latestApp?.applicationStatus !== 'Pending' &&
              latestApp?.applicationStatus !== 'Under Review' && (
                <Button variant="secondary" size="sm" onClick={() => navigate('/apply')}>
                  <FilePlus2 size={16} className="mr-1.5" />
                  New Application
                </Button>
              )}
          </div>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Reference
                    </th>
                    <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Account Type
                    </th>
                    <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Submitted On
                    </th>
                    <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {applications.map((app) => (
                    <tr key={app.applicationId} className="hover:bg-lightblue-50/40 transition-colors">
                      <td className="px-6 py-4 text-sm font-mono font-semibold text-navy-800">
                        {app.applicationReference}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {toTitleCase(app.accountInformation?.accountType)} Account
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={app.applicationStatus} />
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {formatDate(app.submittedAt)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigate(`/application/${app.applicationId}`)}
                        >
                          View Details
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Dashboard;
