import { Smartphone } from 'lucide-react';
import GlassCard from './GlassCard';

export default function EmptyState({
  icon: Icon = Smartphone,
  title = 'Nothing to show yet',
  description = 'Items will appear here once available.',
  action,
  className = '',
}) {
  return (
    <GlassCard className={`p-8 md:p-10 text-center flex flex-col items-center justify-center ${className}`}>
      <div className="w-14 h-14 rounded-2xl glass-pill flex items-center justify-center mb-4 text-[#168BFF]">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-lg font-semibold text-[#0B1730] mb-2">{title}</h3>
      <p className="text-sm text-[#475569] max-w-md leading-relaxed mb-5">{description}</p>
      {action ? <div>{action}</div> : null}
    </GlassCard>
  );
}
