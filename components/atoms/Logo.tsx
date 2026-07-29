export default function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="40" height="40" rx="10" fill="#b2c5ff" />
      <path
        d="M14 12 L14 28 L26 20Z"
        fill="#000"
        fillOpacity="0.15"
      />
      <path
        d="M16 14 L16 26 L24 20Z"
        fill="#fff"
      />
      <path
        d="M28 10 L32 6"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M30 16 L36 12"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.3"
      />
    </svg>
  );
}
