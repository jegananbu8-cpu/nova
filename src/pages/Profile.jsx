import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, Edit2, Shield, ArrowLeft, CheckCircle2, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getAuthErrorMessage } from '../services/authService';
import { formatDate } from '../utils/formatDate';
import { VALIDATION_RULES } from '../utils/validation';
import DashboardLayout from '../layouts/DashboardLayout';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Alert from '../components/common/Alert';

const Profile = () => {
  const { user, userProfile, updateUserProfile, verifyEmail, reloadUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState('');
  const [saving, setSaving] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    setFullName(userProfile?.fullName || user?.displayName || '');
  }, [userProfile, user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const err =
      VALIDATION_RULES.required(fullName, 'Full Name') ||
      VALIDATION_RULES.minLength(fullName, 2, 'Full Name') ||
      VALIDATION_RULES.maxLength(fullName, 100, 'Full Name');
    if (err) {
      setError(err);
      return;
    }

    setSaving(true);
    try {
      await updateUserProfile({ fullName });
      setSuccess('Your profile has been updated in Firebase.');
      setEditing(false);
    } catch (errObj) {
      setError(getAuthErrorMessage(errObj));
    } finally {
      setSaving(false);
    }
  };

  const handleResendVerification = async () => {
    setError(null);
    setSuccess(null);
    setVerifying(true);
    try {
      await verifyEmail();
      setSuccess('Verification email sent! Check your inbox.');
    } catch (errObj) {
      setError(getAuthErrorMessage(errObj));
    } finally {
      setVerifying(false);
    }
  };

  const handleRefreshStatus = async () => {
    setError(null);
    setVerifying(true);
    try {
      const updated = await reloadUser();
      if (updated?.emailVerified) {
        setSuccess('Your email address is verified.');
      } else {
        setError('Email is still unverified. Please click the verification link in your inbox.');
      }
    } catch (errObj) {
      setError(getAuthErrorMessage(errObj));
    } finally {
      setVerifying(false);
    }
  };

  const displayName = userProfile?.fullName || user?.displayName || user?.email || 'User';

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-navy-900 mb-2"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">Profile Settings</h1>
            <p className="text-sm text-gray-600">View and update your NOVA BANK user profile.</p>
          </div>

          <Button
            variant={editing ? 'secondary' : 'primary'}
            size="sm"
            onClick={() => {
              setEditing(!editing);
              setError(null);
            }}
          >
            <Edit2 size={16} className="mr-1.5" />
            {editing ? 'Cancel' : 'Edit Profile'}
          </Button>
        </div>

        {error && (
          <div className="mb-4">
            <Alert type="error" message={error} dismissible onDismiss={() => setError(null)} />
          </div>
        )}
        {success && (
          <div className="mb-4">
            <Alert type="success" message={success} dismissible onDismiss={() => setSuccess(null)} />
          </div>
        )}

        <div className="card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-6 border-b border-gray-100">
            <div className="w-20 h-20 rounded-2xl navy-gradient flex items-center justify-center text-white font-bold text-3xl shadow-navy-lg shrink-0">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-xl font-bold text-navy-900">{displayName}</h2>
              <p className="text-sm text-gray-500">{user?.email}</p>
              <p className="text-xs text-gray-400 mt-1">
                Member since: {userProfile?.createdAt ? formatDate(userProfile.createdAt) : '—'}
              </p>
            </div>
          </div>

          {editing ? (
            <form onSubmit={handleSave} className="space-y-4">
              <Input
                id="profileFullName"
                label="Full Name"
                icon={<User size={18} />}
                value={fullName}
                maxLength={100}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
              />
              <div className="bg-gray-50 p-3.5 rounded-xl text-xs text-gray-500">
                Email address (<strong>{user?.email}</strong>) is managed through Firebase Authentication.
              </div>
              <Button type="submit" loading={saving} className="w-full sm:w-auto">
                Save Profile Changes
              </Button>
            </form>
          ) : (
            <div className="space-y-5">
              <div>
                <span className="label">Full Name</span>
                <p className="text-gray-900 font-medium bg-gray-50 px-4 py-3 rounded-xl">
                  {displayName}
                </p>
              </div>

              <div>
                <span className="label">Email Address &amp; Verification</span>
                <div className="bg-gray-50 px-4 py-3 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-gray-900 font-medium">{user?.email}</p>
                    <p className="text-xs mt-1">
                      Status:{' '}
                      {user?.emailVerified ? (
                        <span className="inline-flex items-center gap-1 text-green-700 font-semibold">
                          <CheckCircle2 size={13} /> Verified
                        </span>
                      ) : (
                        <span className="text-amber-700 font-semibold">Pending Verification</span>
                      )}
                    </p>
                  </div>
                  {!user?.emailVerified && (
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={handleResendVerification}
                        loading={verifying}
                      >
                        Resend Verification
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={handleRefreshStatus}
                        disabled={verifying}
                      >
                        <RefreshCw size={14} className="mr-1" />
                        Refresh
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-lightblue-50 border border-lightblue-100 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <Shield size={20} className="text-navy-700 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm">Account Security</h4>
                    <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                      Passwords are never stored in Firestore. Use the Forgot Password flow on the Sign In page if you wish to change your password.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
