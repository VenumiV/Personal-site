interface ThemePortraitProps {
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}

export default function ThemePortrait({
  width,
  height,
  priority = false,
  className = '',
}: ThemePortraitProps) {
  return (
    <span className={`theme-portrait ${className}`}>
      <img
        src="/images/me.png"
        alt="Venumi Alagoda"
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={{
          borderRadius: '50%',
          objectFit: 'cover',
          width: `${width}px`,
          height: `${height}px`,
        }}
      />
    </span>
  );
}