type FlowerMarkProps = {
  className?: string;
};

export function FlowerMark({ className = "" }: FlowerMarkProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <g fill="currentColor">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((rotation) => (
          <ellipse
            key={rotation}
            cx="8"
            cy="3.2"
            rx="1.25"
            ry="2.85"
            transform={`rotate(${rotation} 8 8)`}
          />
        ))}
      </g>
      <circle cx="8" cy="8" r="1.5" fill="var(--color-soft)" />
    </svg>
  );
}
