interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
}

export function SectionHeading({
  title,
  subtitle,
  className = '',
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''} ${className}`}>
      <h2
        className="text-3xl md:text-4xl font-bold leading-tight"
        style={{
          background: 'linear-gradient(135deg, #3987FF 0%, #35D6E8 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {title}
      </h2>
      {/* Accent underline bar */}
      <div
        className={`mt-3 h-0.5 w-10 rounded-full ${centered ? 'mx-auto' : ''}`}
        style={{
          background: 'linear-gradient(90deg, #3987FF 0%, #35D6E8 100%)',
        }}
      />
      {subtitle && (
        <p
          className="mt-4 text-lg leading-relaxed max-w-2xl"
          style={{ color: '#A8B3C5' }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
