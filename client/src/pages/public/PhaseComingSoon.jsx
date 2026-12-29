import { ArrowLeft } from 'lucide-react';
import GlassCard from '../../components/common/GlassCard';
import GlassButton from '../../components/common/GlassButton';

export default function PhaseComingSoon({ title, description }) {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <GlassCard className="p-8 sm:p-12 text-center space-y-5">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold text-[#168BFF] glass-pill">
            Phase 3 — Coming Next
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B1730]">{title}</h1>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl mx-auto">
            {description}
          </p>
          <div className="pt-2">
            <GlassButton to="/" variant="primary">
              <ArrowLeft className="w-4 h-4" />
              Back to Homepage
            </GlassButton>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
