type IconProps = {
  name: string;
  className?: string;
  style?: React.CSSProperties;
};

export default function Icon({ name, className = "", style }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      data-icon={name}
      style={style}
    >
      {name}
    </span>
  );
}
