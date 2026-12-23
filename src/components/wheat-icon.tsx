export function WheatIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 30V6" />
      {[8, 12, 16, 20].map((y) => (
        <g key={y}>
          <path d={`M12 ${y} C9 ${y - 2.5} 7.5 ${y - 1} 6 ${y - 4} C8.5 ${y - 4.5} 10.5 ${y - 3} 12 ${y}`} />
          <path d={`M12 ${y} C15 ${y - 2.5} 16.5 ${y - 1} 18 ${y - 4} C15.5 ${y - 4.5} 13.5 ${y - 3} 12 ${y}`} />
        </g>
      ))}
      <path d="M12 6 L12 2" />
      <path d="M12 4 C10.5 3 9.5 2.8 8.5 3.5 C9.5 4.3 10.5 4.3 12 4" />
      <path d="M12 4 C13.5 3 14.5 2.8 15.5 3.5 C14.5 4.3 13.5 4.3 12 4" />
    </svg>
  );
}
