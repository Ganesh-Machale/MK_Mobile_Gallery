import GlassCard from '../common/GlassCard';

export default function StatCard({ title, value, subtitle, icon: Icon, tone = 'blue' }) {
  const toneStyles = {
    blue: 'from-[#168BFF]/18 to-[#00D4FF]/15 border-[#168BFF]/25 text-[#168BFF]',
    emerald: 'from-emerald-500/18 to-teal-500/15 border-emerald-500/25 text-emerald-600',
    amber: 'from-amber-500/18 to-orange-500/15 border-amber-500/25 text-amber-600',
    rose: 'from-rose-500/18 to-pink-500/15 border-rose-500/25 text-rose-600',
  };

  return (
    <GlassCard hover className="p-5 flex items-start justify-between gap-4">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">{title}</p>
        <p className="text-2xl sm:text-3xl font-extrabold text-[#0B1730]">{value}</p>
        {subtitle && <p className="text-xs text-[#64748B]">{subtitle}</p>}
      </div>
      {Icon && (
        <div
          className={`w-11 h-11 rounded-2xl bg-gradient-to-br border flex items-center justify-center shrink-0 ${
            toneStyles[tone] || toneStyles.blue
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
      )}
    </GlassCard>
  );
}
