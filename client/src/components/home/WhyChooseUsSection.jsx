import { BadgeIndianRupee, ShieldCheck, Headphones, HeartHandshake } from 'lucide-react';
import GlassCard from '../common/GlassCard';

const REASONS = [
  {
    icon: BadgeIndianRupee,
    title: 'Best Prices',
    description: 'Competitive pricing across different smartphone options.',
  },
  {
    icon: ShieldCheck,
    title: 'Genuine Products',
    description: 'Focus on authentic products and transparent product information.',
  },
  {
    icon: Headphones,
    title: 'Expert Support',
    description: 'Assistance in selecting a suitable smartphone.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer First',
    description: 'A customer-focused shopping experience.',
  },
];

export default function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="py-12 sm:py-16 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold text-[#168BFF] glass-pill mb-3">
            Our Commitment
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1730]">
            Why Choose <span className="text-gradient-blue">MK Mobile Gallery?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {REASONS.map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.title} hover className="p-6 flex flex-col items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#168BFF]/18 to-[#00D4FF]/15 border border-[#168BFF]/25 flex items-center justify-center text-[#168BFF] shadow-[0_4px_14px_rgba(22,139,255,0.14)]">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0B1730] mb-1.5">{item.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{item.description}</p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
