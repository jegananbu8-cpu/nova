import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ShieldAlert, Eye, Trash2, ArrowLeft, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  getAllApplications,
  updateApplicationStatus,
  deleteApplication,
} from '../services/applicationService';
import { APPLICATION_STATUS_OPTIONS } from '../utils/constants';
import { formatDate, toTitleCase } from '../utils/formatDate';
import DashboardLayout from '../layouts/DashboardLayout';
import StatusBadge from '../components/common/StatusBadge';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Alert from '../components/common/Alert';
import Loader from '../components/common/Loader';

const Admin = () => {
  const navigate = useNavigate();
  const { user, isAdmin, loading: authLoading } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState(null);

  const loadApplications = async () => {
    if (!isAdmin) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const apps = await getAllApplications();
      setApplications(apps);
    } catch (err) {
      setError(
        err.code === 'permission-denied'
          ? 'Firestore denied access. Ensure your account has the custom claim admin: true and Firestore rules are deployed.'
          : err.message || 'Failed to load applications.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading) {
      loadApplications();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoading, isAdmin]);

  const stats = useMemo(
    () => ({
      total: applications.length,
      pending: applications.filter((a) => a.applicationStatus === 'Pending').length,
      underReview: applications.filter((a) => a.applicationStatus === 'Under Review').length,
      approved: applications.filter((a) => a.applicationStatus === 'Approved').length,
      rejected: applications.filter((a) => a.applicationStatus === 'Rejected').length,
    }),
    [applications]
  );

  const filteredApplications = useMemo(() => {
    const queryText = searchQuery.trim().toLowerCase();
    return applications.filter((app) => {
      const matchesRef =
        !queryText ||
        (app.applicationReference || '').toLowerCase().includes(queryText) ||
        (app.personalInformation?.fullName || '').toLowerCase().includes(queryText);
      const matchesStatus =
        statusFilter === 'all' || app.applicationStatus === statusFilter;
      return matchesRef && matchesStatus;
    });
  }, [applications, searchQuery, statusFilter]);

  const handleStatusChange = async (appId, newStatus) => {
    setError(null);
    setSuccess(null);
    setUpdatingId(appId);
    try {
      await updateApplicationStatus(appId, newStatus, user.uid);
      setApplications((prev) =>
        prev.map((a) =>
          a.applicationId === appId ? { ...a, applicationStatus: newStatus } : a
        )
      );
      setSuccess(`Application ${appId} updated to "${newStatus}".`);
    } catch (err) {
      setError(
        err.code === 'permission-denied'
          ? 'Permission denied: Only users with trusted backend admin claims can update statuses.'
          : err.message || 'Failed to update status.'
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (appId) => {
    if (!window.confirm('Are you sure you want to permanently delete this application?')) return;
    setError(null);
    setSuccess(null);
    try {
      await deleteApplication(appId);
      setApplications((prev) => prev.filter((a) => a.applicationId !== appId));
      setSuccess(`Application ${appId} deleted.`);
    } catch (err) {
      setError(err.message || 'Failed to delete application.');
    }
  };

  if (authLoading || loading) {
    return (
      <DashboardLayout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader size="lg" text="Loading admin console..." />
        </div>
      </DashboardLayout>
    );
  }

  if (!isAdmin) {
    return (
      <DashboardLayout>
        <div className="max-w-xl mx-auto py-10">
          <div className="card p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
              <ShieldAlert size={34} />
            </div>
            <h1 className="text-2xl font-bold text-navy-900">Administrator Access Required</h1>
            <p className="text-sm text-gray-600 leading-relaxed">
              Your signed-in account (<strong>{user?.email}</strong>) does not have the{' '}
              <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">admin: true</code> Firebase Auth custom claim.
            </p>
            <div className="bg-lightblue-50 border border-lightblue-100 rounded-xl p-4 text-left text-xs text-navy-900 space-y-1.5">
              <p className="font-semibold">Trusted Backend Authorization:</p>
              <p>
                Admin privileges are enforced through Firebase Custom Claims and Cloud Firestore Security Rules &mdash; never through hardcoded frontend UIDs. See{' '}
                <code>README.md</code> and <code>scripts/setAdminClaim.mjs</code> to grant an admin claim via Firebase Admin SDK.
              </p>
            </div>
            <Button onClick={() => navigate('/dashboard')}>
              <ArrowLeft size={16} className="mr-1.5" />
              Return to User Dashboard
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">Admin Dashboard (Demo)</h1>
          <p className="text-sm text-gray-600 mt-1">
            Review submitted NOVA BANK account applications and manage review statuses.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Button variant="secondary" size="sm" onClick={loadApplications}>
            <RefreshCw size={16} className="mr-1.5" />
            Refresh
          </Button>
          <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
            <ArrowLeft size={16} className="mr-1.5" />
            User Dashboard
          </Button>
        </div>
      </div>

      {error && (
        <div className="mb-6">
          <Alert type="error" message={error} dismissible onDismiss={() => setError(null)} />
        </div>
      )}
      {success && (
        <div className="mb-6">
          <Alert type="success" message={success} dismissible onDismiss={() => setSuccess(null)} />
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        <div className="card p-5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total</p>
          <p className="text-2xl font-bold text-navy-900 mt-1">{stats.total}</p>
        </div>
        <div className="card p-5 bg-amber-50/70 border-amber-100">
          <p className="text-xs font-semibold text-amber-700 uppercase tracking-wider">Pending</p>
          <p className="text-2xl font-bold text-amber-900 mt-1">{stats.pending}</p>
        </div>
        <div className="card p-5 bg-blue-50/70 border-blue-100">
          <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider">Under Review</p>
          <p className="text-2xl font-bold text-blue-900 mt-1">{stats.underReview}</p>
        </div>
        <div className="card p-5 bg-green-50/70 border-green-100">
          <p className="text-xs font-semibold text-green-700 uppercase tracking-wider">Approved</p>
          <p className="text-2xl font-bold text-green-900 mt-1">{stats.approved}</p>
        </div>
        <div className="card p-5 bg-red-50/70 border-red-100 col-span-2 sm:col-span-1">
          <p className="text-xs font-semibold text-red-700 uppercase tracking-wider">Rejected</p>
          <p className="text-2xl font-bold text-red-900 mt-1">{stats.rejected}</p>
        </div>
      </div>

      {/* Search & Status Filter */}
      <div className="card p-4 sm:p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div className="md:col-span-2">
            <Input
              id="adminSearch"
              label="Search by Reference Number or Applicant Name"
              icon={<Search size={18} />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. NOVA-2026-123456"
              className="!mb-0"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="adminStatusFilter" className="label">
              Filter by Status
            </label>
            <select
              id="adminStatusFilter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="select-field"
            >
              <option value="all">All Statuses</option>
              {APPLICATION_STATUS_OPTIONS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Applications Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Reference
                </th>
                <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Applicant
                </th>
                <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Account Type
                </th>
                <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Submitted
                </th>
                <th className="px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredApplications.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-gray-500 text-sm">
                    No applications found matching your search or filter criteria.
                  </td>
                </tr>
              ) : (
                filteredApplications.map((app) => (
                  <tr key={app.applicationId} className="hover:bg-lightblue-50/40 transition-colors">
                    <td className="px-6 py-4 text-sm font-mono font-semibold text-navy-800 whitespace-nowrap">
                      {app.applicationReference}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-800">
                      <div className="font-medium">{app.personalInformation?.fullName || '—'}</div>
                      <div className="text-xs text-gray-500">{app.contactInformation?.emailAddress || '—'}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap">
                      {toTitleCase(app.accountInformation?.accountType) || '—'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={app.applicationStatus} />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                      {formatDate(app.submittedAt)}
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            navigate(`/application/${app.applicationId}`, { state: { from: 'admin' } })
                          }
                          title="View Application Details"
                        >
                          <Eye size={16} className="mr-1" />
                          Details
                        </Button>
                        <select
                          aria-label={`Change status for ${app.applicationReference}`}
                          value={app.applicationStatus}
                          disabled={updatingId === app.applicationId}
                          onChange={(e) => handleStatusChange(app.applicationId, e.target.value)}
                          className="text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white focus:ring-2 focus:ring-navy-500 focus:border-navy-500 outline-none"
                        >
                          {APPLICATION_STATUS_OPTIONS.map((s) => (
                            <option key={s.value} value={s.value}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(app.applicationId)}
                          className="text-red-600 hover:bg-red-50"
                          title="Delete Application"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {filteredApplications.length > 0 && (
          <div className="border-t border-gray-100 bg-gray-50 px-6 py-3.5 text-xs sm:text-sm text-gray-600">
            Showing {filteredApplications.length} of {applications.length} applications
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Admin;
