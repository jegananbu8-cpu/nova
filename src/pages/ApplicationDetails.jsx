import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  FileText,
  ChevronLeft,
  Shield,
  Info,
  User,
  MapPin,
  Users,
  Landmark,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getApplicationById } from '../services/applicationService';
import { formatDate, formatDateTime, formatCurrency, toTitleCase } from '../utils/formatDate';
import {
  INDIAN_STATES,
  BRANCH_OPTIONS,
  ACCOUNT_TYPE_OPTIONS,
  ACCOUNT_HOLDER_TYPE_OPTIONS,
  IDENTITY_PROOF_OPTIONS,
  ADDRESS_PROOF_OPTIONS,
  ADDITIONAL_SERVICES_OPTIONS,
} from '../utils/constants';
import DashboardLayout from '../layouts/DashboardLayout';
import StatusBadge from '../components/common/StatusBadge';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';

const LABELS = {
  ...Object.fromEntries(INDIAN_STATES.map((o) => [o.value, o.label])),
  ...Object.fromEntries(BRANCH_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(ACCOUNT_TYPE_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(ACCOUNT_HOLDER_TYPE_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(IDENTITY_PROOF_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(ADDRESS_PROOF_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(ADDITIONAL_SERVICES_OPTIONS.map((o) => [o.value, o.label])),
};

const ApplicationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAdmin } = useAuth();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);

  const backPath = location.state?.from === 'admin' ? '/admin' : '/dashboard';
  const backLabel = location.state?.from === 'admin' ? 'Back to Admin Dashboard' : 'Back to Dashboard';

  useEffect(() => {
    const loadApp = async () => {
      try {
        setLoading(true);
        const app = await getApplicationById(id);
        if (app && user && app.userId !== user.uid && !isAdmin) {
          setAccessDenied(true);
          setApplication(null);
        } else {
          setApplication(app);
        }
      } catch (err) {
        console.error('Failed to fetch application details:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id && user) loadApp();
  }, [id, user, isAdmin]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader size="lg" text="Loading application details..." />
        </div>
      </DashboardLayout>
    );
  }

  if (accessDenied || !application) {
    return (
      <DashboardLayout>
        <div className="max-w-md mx-auto text-center py-12 space-y-6">
          <FileText size={48} className="text-red-400 mx-auto" />
          <h2 className="text-2xl font-bold text-navy-900">
            {accessDenied ? 'Access Denied' : 'Application Not Found'}
          </h2>
          <p className="text-sm text-gray-600">
            {accessDenied
              ? 'You do not have permission to view this application.'
              : 'We could not find the requested application details.'}
          </p>
          <Button onClick={() => navigate(backPath)}>{backLabel}</Button>
        </div>
      </DashboardLayout>
    );
  }

  const currency = application.accountInformation?.preferredCurrency || 'INR';

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <Button variant="ghost" size="sm" onClick={() => navigate(backPath)}>
            <ChevronLeft size={18} className="mr-1" />
            {backLabel}
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">Application Details</h1>
            <p className="text-sm text-gray-600 mt-1">
              Reference:{' '}
              <span className="font-mono font-bold text-navy-800">
                {application.applicationReference}
              </span>
            </p>
          </div>
          <StatusBadge status={application.applicationStatus} />
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="card p-5">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Account Type</p>
            <p className="text-xl font-bold text-navy-900 mt-1">
              {LABELS[application.accountInformation?.accountType] ||
                toTitleCase(application.accountInformation?.accountType) ||
                '—'}
            </p>
          </div>
          <div className="card p-5">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Initial Deposit</p>
            <p className="text-xl font-bold text-navy-900 mt-1">
              {application.accountInformation?.initialDeposit
                ? formatCurrency(application.accountInformation.initialDeposit, currency)
                : '—'}
            </p>
          </div>
          <div className="card p-5">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Submitted On</p>
            <p className="text-xl font-bold text-navy-900 mt-1">
              {formatDateTime(application.submittedAt)}
            </p>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-6">
            <h3 className="font-semibold text-navy-900 mb-4 flex items-center gap-2 pb-3 border-b border-gray-100">
              <User size={18} className="text-navy-700" />
              Personal Information
            </h3>
            <div className="space-y-3 text-sm">
              <DetailRow label="Full Name" value={application.personalInformation?.fullName} />
              <DetailRow label="Date of Birth" value={formatDate(application.personalInformation?.dateOfBirth)} />
              <DetailRow label="Gender" value={toTitleCase(application.personalInformation?.gender)} />
              <DetailRow label="Father's Name" value={application.personalInformation?.fathersName} />
              <DetailRow label="Mother's Name" value={application.personalInformation?.mothersName} />
              <DetailRow label="Marital Status" value={toTitleCase(application.personalInformation?.maritalStatus)} />
              <DetailRow label="Nationality" value={toTitleCase(application.personalInformation?.nationality)} />
              <DetailRow label="Occupation" value={toTitleCase(application.personalInformation?.occupation)} />
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-navy-900 mb-4 flex items-center gap-2 pb-3 border-b border-gray-100">
              <MapPin size={18} className="text-navy-700" />
              Contact Information
            </h3>
            <div className="space-y-3 text-sm">
              <DetailRow label="Mobile Number" value={application.contactInformation?.mobileNumber} />
              <DetailRow label="Email Address" value={application.contactInformation?.emailAddress} />
              <DetailRow label="Street Address" value={application.contactInformation?.doorNumberStreet} />
              <DetailRow label="City" value={application.contactInformation?.city} />
              <DetailRow label="District" value={application.contactInformation?.district} />
              <DetailRow
                label="State"
                value={
                  LABELS[application.contactInformation?.state] ||
                  toTitleCase(application.contactInformation?.state)
                }
              />
              <DetailRow label="PIN Code" value={application.contactInformation?.pincode} />
              <DetailRow label="Country" value={application.contactInformation?.country} />
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-navy-900 mb-4 flex items-center gap-2 pb-3 border-b border-gray-100">
              <Shield size={18} className="text-navy-700" />
              Identity Information
            </h3>
            <div className="space-y-3 text-sm">
              <DetailRow label="PAN Number" value={application.identityInformation?.panNumber || 'Not provided'} />
              <DetailRow
                label="Identity Proof Type"
                value={
                  LABELS[application.identityInformation?.identityProofType] ||
                  toTitleCase(application.identityInformation?.identityProofType)
                }
              />
              <DetailRow
                label="Address Proof Type"
                value={
                  LABELS[application.identityInformation?.addressProofType] ||
                  toTitleCase(application.identityInformation?.addressProofType)
                }
              />
              <DetailRow
                label="Aadhaar Verified (Demo)"
                value={application.identityInformation?.aadhaarVerified ? 'Yes' : 'No'}
              />
              {application.identityInformation?.identityProofDocument?.url && (
                <div className="flex justify-between items-center gap-4 pt-2 border-t border-gray-100">
                  <span className="text-gray-500">Uploaded ID Proof</span>
                  <a
                    href={application.identityInformation.identityProofDocument.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-navy-700 hover:underline font-medium"
                  >
                    {application.identityInformation.identityProofDocument.fileName || 'View File'}
                    <ExternalLink size={14} />
                  </a>
                </div>
              )}
              {application.identityInformation?.addressProofDocument?.url && (
                <div className="flex justify-between items-center gap-4">
                  <span className="text-gray-500">Uploaded Address Proof</span>
                  <a
                    href={application.identityInformation.addressProofDocument.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-navy-700 hover:underline font-medium"
                  >
                    {application.identityInformation.addressProofDocument.fileName || 'View File'}
                    <ExternalLink size={14} />
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-navy-900 mb-4 flex items-center gap-2 pb-3 border-b border-gray-100">
              <Landmark size={18} className="text-navy-700" />
              Account Preferences
            </h3>
            <div className="space-y-3 text-sm">
              <DetailRow
                label="Account Type"
                value={LABELS[application.accountInformation?.accountType] || toTitleCase(application.accountInformation?.accountType)}
              />
              <DetailRow
                label="Holding Type"
                value={LABELS[application.accountInformation?.accountHolderType] || toTitleCase(application.accountInformation?.accountHolderType)}
              />
              <DetailRow
                label="Preferred Branch"
                value={LABELS[application.accountInformation?.preferredBranch] || toTitleCase(application.accountInformation?.preferredBranch)}
              />
              <DetailRow label="Currency" value={application.accountInformation?.preferredCurrency || 'INR'} />
              <DetailRow
                label="Initial Deposit"
                value={
                  application.accountInformation?.initialDeposit
                    ? formatCurrency(application.accountInformation.initialDeposit, currency)
                    : '—'
                }
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-6">
            <h3 className="font-semibold text-navy-900 mb-4 flex items-center gap-2 pb-3 border-b border-gray-100">
              <Users size={18} className="text-navy-700" />
              Nominee Information
            </h3>
            <div className="space-y-3 text-sm">
              <DetailRow label="Nominee Name" value={application.nomineeInformation?.nomineeName} />
              <DetailRow label="Relationship" value={toTitleCase(application.nomineeInformation?.relationship)} />
              <DetailRow label="Nominee DOB" value={formatDate(application.nomineeInformation?.nomineeDob)} />
              <DetailRow label="Nominee Mobile" value={application.nomineeInformation?.nomineeMobile} />
              <DetailRow label="Nominee Address" value={application.nomineeInformation?.nomineeAddress} />
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-navy-900 mb-4 pb-3 border-b border-gray-100">
              Additional Services
            </h3>
            <div className="flex flex-wrap gap-2">
              {(application.additionalServices || []).map((service) => (
                <span
                  key={service}
                  className="px-3 py-1.5 bg-lightblue-50 text-navy-800 text-xs font-medium rounded-full border border-lightblue-200"
                >
                  {LABELS[service] || toTitleCase(service)}
                </span>
              ))}
              {(application.additionalServices || []).length === 0 && (
                <p className="text-sm text-gray-400 italic">No additional services selected.</p>
              )}
            </div>
          </div>
        </div>

        {/* Notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-start gap-2.5">
            <Info size={18} className="text-amber-600 mt-0.5 shrink-0" />
            <p className="text-xs sm:text-sm text-amber-900">
              This is an educational prototype. Application details are for demonstration only and do not represent a real bank account or KYC verification.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

const DetailRow = ({ label, value }) => (
  <div className="flex justify-between items-start gap-4">
    <span className="text-gray-500 shrink-0">{label}</span>
    <span className="text-gray-900 font-medium text-right break-words">{value || '—'}</span>
  </div>
);

export default ApplicationDetails;
