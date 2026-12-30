import { X } from 'lucide-react';

export default function GlassModal({ isOpen, onClose, title, children, maxWidth = 'max-w-lg' }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1730]/40 backdrop-blur-sm animate-fade-up">
      <div
        className={`w-full ${maxWidth} glass-panel p-6 sm:p-7 relative max-h-[90vh] overflow-y-auto`}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#0B1730]/10">
          <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1730]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/80 border border-[#0B1730]/10 text-[#475569] hover:text-[#0B1730] hover:border-[#168BFF]/40 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
