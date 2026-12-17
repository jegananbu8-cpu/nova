import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MailOpen, Lock, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getAuthErrorMessage } from '../services/authService';
import { VALIDATION_RULES } from '../utils/validation';
import AuthLayout from '../layouts/AuthLayout';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Alert from '../components/common/Alert';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { forgotPassword } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const emailErr = VALIDATION_RULES.email(email);
    if (emailErr) {
      setError(emailErr);
      return;
    }

    setLoading(true);
    try {
      await forgotPassword(email);
      setSent(true);
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <AuthLayout
        icon={<CheckCircle2 size={30} className="text-white" />}
        title="Reset Link Sent"
        subtitle="Check your inbox to reset your password."
      >
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 text-center space-y-5">
          <p className="text-sm text-gray-600">
            We sent a password reset link to <strong className="text-navy-800">{email}</strong>.
          </p>
          <Button onClick={() => navigate('/login')} className="w-full">
            Return to Sign In
          </Button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      icon={<Lock size={30} className="text-white" />}
      title="Forgot Password"
      subtitle="Enter your registered email and we will send a password reset link."
    >
      {error && (
        <div className="mb-4">
          <Alert type="error" message={error} dismissible onDismiss={() => setError(null)} />
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-5"
      >
        <Input
          id="resetEmail"
          label="Email Address"
          icon={<MailOpen size={18} />}
          type="email"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />

        <Button type="submit" className="w-full" loading={loading}>
          Send Reset Link
        </Button>

        <p className="text-center text-sm text-gray-600">
          Remember your password?{' '}
          <Link to="/login" className="font-semibold text-navy-700 hover:text-navy-900">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;
