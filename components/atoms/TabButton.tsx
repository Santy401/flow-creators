type TabButtonProps = {
  label: string;
  active?: boolean;
  onClick?: () => void;
};

export default function TabButton({ label, active = false }: TabButtonProps) {
  return (
    <button
      className={`font-label-caps text-label-caps pb-sm transition-colors ${
        active
          ? "text-on-surface border-b-2 border-primary"
          : "text-secondary hover:text-on-surface"
      }`}
    >
      {label}
    </button>
  );
}
