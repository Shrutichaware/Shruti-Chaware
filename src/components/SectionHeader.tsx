interface SectionHeaderProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({kicker, title, subtitle, align = 'center'}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <div className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}>
      {kicker && (
        <p className="mb-2 text-xs font-semibold tracking-wider text-[#00D4FF]">
          {kicker}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      <div
        aria-hidden="true"
        className={`mt-3 h-0.5 w-16 rounded-full bg-gradient-to-r from-[#2563EB] to-[#00D4FF] ${
          isCentered ? 'mx-auto' : ''
        }`}
      />
      {subtitle && <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A7B2C5]">{subtitle}</p>}
    </div>
  );
}
