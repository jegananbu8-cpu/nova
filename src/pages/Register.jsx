import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, User, Shield, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getAuthErrorMessage } from '../services/authService';
import { VALIDATION_RULES } from '../utils/validation';
import AuthLayout from '../layouts/AuthLayout';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Alert from '../components/common/Alert';

const Register = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [registered, setRegistered] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated && !registered) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, registered, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const nameErr =
      VALIDATION_RULES.required(fullName, 'Full Name') ||
      VALIDATION_RULES.minLength(fullName, 2, 'Full Name');
    if (nameErr) {
      setError(nameErr);
      return;
    }

    const emailErr = VALIDATION_RULES.email(email);
    if (emailErr) {
      setError(emailErr);
      return;
    }

    const passErr = VALIDATION_RULES.password(password);
    if (passErr) {
      setError(passErr);
      return;
    }

    const confirmErr = VALIDATION_RULES.confirmPassword(password, confirmPassword);
    if (confirmErr) {
      setError(confirmErr);
      return;
    }

    setLoading(true);
    try {
      await register({ fullName, email, password });
      setRegistered(true);
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  if (registered) {
    return (
      <AuthLayout
        icon={<CheckCircle2 size={32} className="text-white" />}
        title="Verify Your Email"
        subtitle="Your NOVA BANK profile has been created."
      >
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 text-center space-y-5">
          <Alert
            type="success"
            title="Verification Email Sent"
            message={`We sent a verification link to ${email}. Please check your inbox (and spam folder) to verify your email address.`}
          />
          <div className="flex flex-col gap-3">
            <Button onClick={() => navigate('/apply')} className="w-full">
              Start Account Application
              <ArrowRight size={18} className="ml-2" />
            </Button>
            <Button variant="secondary" onClick={() => navigate('/dashboard')} className="w-full">
              Go to Dashboard
            </Button>
          </div>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      icon={<Shield size={30} className="text-white" />}
      title="Create Account"
      subtitle="Register to apply for a NOVA BANK educational demo account."
    >
      {error && (
        <div className="mb-4">
          <Alert type="error" message={error} dismissible onDismiss={() => setError(null)} />
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-4"
      >
        <Input
          id="regFullName"
          label="Full Name"
          icon={<User size={18} />}
          type="text"
          placeholder="Enter your full name"
          maxLength={100}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          autoComplete="name"
        />

        <Input
          id="regEmail"
          label="Email Address"
          icon={<Mail size={18} />}
          type="email"
          placeholder="name@example.com"
          maxLength={120}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />

        <div className="relative">
          <Input
            id="regPassword"
            label="Password"
            icon={<Lock size={18} />}
            type={showPassword ? 'text' : 'password'}
            placeholder="Minimum 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            className="pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[38px] text-gray-400 hover:text-navy-700"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <Input
          id="regConfirmPassword"
          label="Confirm Password"
          icon={<Lock size={18} />}
          type={showPassword ? 'text' : 'password'}
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          autoComplete="new-password"
        />

        <Button type="submit" className="w-full" loading={loading}>
          Create Account
          <ArrowRight size={18} className="ml-2" />
        </Button>

        <p className="text-center text-sm text-gray-600">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-navy-700 hover:text-navy-900">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;
