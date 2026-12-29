export default function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3">
      <div className="w-9 h-9 rounded-full border-2 border-[#168BFF]/25 border-t-[#168BFF] animate-spin" />
      {label && <p className="text-sm text-[#475569]">{label}</p>}
    </div>
  );
}
