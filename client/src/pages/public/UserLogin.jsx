import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import GlassCard from '../../components/common/GlassCard';
import GlassButton from '../../components/common/GlassButton';
import BrandLogoMark from '../../components/common/BrandLogoMark';
import ErrorMessage from '../../components/common/ErrorMessage';
import { useAuth } from '../../context/AuthContext';

export default function UserLogin() {
  const { user, userLogin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await userLogin(email, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Sign in failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-12 sm:py-20 px-4">
      <div className="max-w-md mx-auto space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <BrandLogoMark size="lg" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1730]">
            Sign In to <span className="text-gradient-blue">MK Mobile Gallery</span>
          </h1>
          <p className="text-sm text-[#475569]">
            Access your customer account to explore smartphones and store updates.
          </p>
        </div>

        <GlassCard className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <ErrorMessage message={error} />

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/85 border border-[#0B1730]/12 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/85 border border-[#0B1730]/12 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
                />
              </div>
            </div>

            <GlassButton
              type="submit"
              variant="primary"
              disabled={submitting}
              className="w-full py-3"
            >
              {submitting ? 'Signing In...' : 'Sign In'}
              <ArrowRight className="w-4 h-4" />
            </GlassButton>
          </form>

          <p className="text-center text-sm text-[#475569] mt-5">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-semibold text-[#168BFF] hover:underline">
              Create one
            </Link>
          </p>
        </GlassCard>
      </div>
    </section>
  );
}
