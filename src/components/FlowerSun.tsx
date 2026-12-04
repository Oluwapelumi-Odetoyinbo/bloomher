type FlowerSunProps = {
  className?: string;
};

export function FlowerSun({ className = "" }: FlowerSunProps) {
  const rays = Array.from({ length: 32 }, (_, index) => {
    const angle = (index / 32) * Math.PI * 2;
    const inner = index % 2 === 0 ? 92 : 108;
    const outer = index % 2 === 0 ? 184 : 164;
    return {
      x1: 200 + Math.cos(angle) * inner,
      y1: 200 + Math.sin(angle) * inner,
      x2: 200 + Math.cos(angle) * outer,
      y2: 200 + Math.sin(angle) * outer,
    };
  });

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1">
        {rays.map((ray, index) => (
          <line key={index} {...ray} />
        ))}
        <circle cx="200" cy="200" r="72" />
        <circle cx="200" cy="200" r="46" strokeDasharray="2 7" />
        <circle cx="200" cy="200" r="6" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}
