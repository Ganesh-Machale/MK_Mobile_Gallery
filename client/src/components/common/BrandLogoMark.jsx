import mkLogo from '../../assets/mk-logo.jpg';

export default function BrandLogoMark({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
  };

  return (
    <div
      className={`relative rounded-full overflow-hidden shrink-0 border-2 border-[#168BFF]/70 bg-[#050B18] shadow-[0_4px_14px_rgba(22,139,255,0.28)] flex items-center justify-center ${sizes[size] || sizes.md} ${className}`}
    >
      <img
        src={mkLogo}
        alt="MK Mobile Gallery Logo"
        className="w-full h-full object-contain -rotate-90 scale-105 mix-blend-screen"
      />
    </div>
  );
}
