type BadgeVariant = "published" | "draft";

type BadgeProps = {
  variant: BadgeVariant;
  children: string;
};

const variants: Record<BadgeVariant, { container: string; text: string }> = {
  published: {
    container: "bg-primary-container",
    text: "text-on-primary-container",
  },
  draft: {
    container: "bg-secondary-container",
    text: "text-secondary",
  },
};

export default function Badge({ variant, children }: BadgeProps) {
  const { container, text } = variants[variant];
  return (
    <span
      className={`font-label-caps text-[10px] px-sm py-[2px] rounded ${container} ${text}`}
    >
      {children}
    </span>
  );
}
