type AvatarProps = {
  src: string;
  alt?: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "w-8 h-8",
  md: "w-10 h-10",
  lg: "w-16 h-16",
};

export default function Avatar({ src, alt = "", size = "md" }: AvatarProps) {
  return (
    <div className={`${sizes[size]} rounded-full bg-secondary-container overflow-hidden flex-shrink-0`}>
      <img className="w-full h-full object-cover" src={src} alt={alt} />
    </div>
  );
}
