import Icon from "../atoms/Icon";

type NavItemProps = {
  icon: string;
  label: string;
  active?: boolean;
};

export default function NavItem({ icon, label, active = false }: NavItemProps) {
  return (
    <a
      className={`flex items-center gap-md px-sm py-sm rounded-lg transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-surface-container hover:text-on-surface ${
        active
          ? "text-primary font-bold"
          : "text-secondary"
      }`}
      href="#"
    >
      <Icon name={icon} />
      <span className="font-body-sm text-body-sm">{label}</span>
    </a>
  );
}
