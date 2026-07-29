import Icon from "../atoms/Icon";

type StatCardProps = {
  label: string;
  value: string;
  subtitle: string;
  icon: string;
  iconColor?: string;
  valueColor?: string;
  glowColor?: string;
};

export default function StatCard({
  label,
  value,
  subtitle,
  icon,
  iconColor = "text-primary",
  valueColor = "",
  glowColor,
}: StatCardProps) {
  return (
    <div
      className={`glass-panel inner-stroke p-lg rounded-xl flex flex-col justify-between h-40 group hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_8px_24px_rgba(178,197,255,0.06)] transition-all duration-300 cursor-pointer ${
        glowColor ? "overflow-hidden relative" : ""
      }`}
    >
      <div className="flex justify-between items-start z-10">
        <span className="font-label-caps text-label-caps text-secondary">
          {label}
        </span>
        <Icon name={icon} className={iconColor} />
      </div>
      <div className="flex items-baseline gap-sm z-10">
        <span
          className={`font-display-lg text-display-lg leading-none ${
            valueColor || ""
          }`}
        >
          {value}
        </span>
        <span className="font-body-sm text-secondary">{subtitle}</span>
      </div>
      {glowColor && (
        <div
          className={`absolute -bottom-8 -right-8 w-40 h-40 opacity-[0.08] blur-3xl rounded-full transition-all duration-500 group-hover:opacity-[0.15] group-hover:-bottom-6 group-hover:-right-6 ${glowColor}`}
        />
      )}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(600px_circle_at_50%_50%,rgba(178,197,255,0.04),transparent_40%)] group-hover:animate-pulse-glow" />
    </div>
  );
}
