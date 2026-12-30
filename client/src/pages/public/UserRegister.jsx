import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Lock, ArrowRight } from 'lucide-react';
import GlassCard from '../../components/common/GlassCard';
import GlassButton from '../../components/common/GlassButton';
import BrandLogoMark from '../../components/common/BrandLogoMark';
import ErrorMessage from '../../components/common/ErrorMessage';
import { useAuth } from '../../context/AuthContext';

export default function UserRegister() {
  const { user, userRegister } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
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
      await userRegister({ name, email, phoneNumber, password });
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-12 sm:py-16 px-4">
      <div className="max-w-md mx-auto space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <BrandLogoMark size="lg" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1730]">
            Create <span className="text-gradient-blue">Account</span>
          </h1>
          <p className="text-sm text-[#475569]">
            Join MK Mobile Gallery to stay updated on smartphones and offers.
          </p>
        </div>

        <GlassCard className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <ErrorMessage message={error} />

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/85 border border-[#0B1730]/12 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                Email Address *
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

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                Phone Number (Optional)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/85 border border-[#0B1730]/12 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                Password (min 8 characters) *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/85 border border-[#0B1730]/12 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
                />
              </div>
            </div>

            <GlassButton
              type="submit"
              variant="primary"
              disabled={submitting}
              className="w-full py-3 mt-2"
            >
              {submitting ? 'Creating Account...' : 'Create Account'}
              <ArrowRight className="w-4 h-4" />
            </GlassButton>
          </form>

          <p className="text-center text-sm text-[#475569] mt-5">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#168BFF] hover:underline">
              Sign In
            </Link>
          </p>
        </GlassCard>
      </div>
    </section>
  );
}
