import GlassModal from './GlassModal';
import GlassButton from './GlassButton';

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  loading = false,
}) {
  return (
    <GlassModal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-md">
      <p className="text-sm text-[#475569] leading-relaxed mb-6">{message}</p>
      <div className="flex items-center justify-end gap-3">
        <GlassButton variant="secondary" onClick={onClose} disabled={loading}>
          Cancel
        </GlassButton>
        <button
          type="button"
          onClick={onConfirm}
          disabled={loading}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-rose-600 text-white hover:bg-rose-700 transition-colors cursor-pointer disabled:opacity-60"
        >
          {loading ? 'Processing...' : confirmText}
        </button>
      </div>
    </GlassModal>
  );
}
