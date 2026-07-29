import Icon from "./Icon";

export default function ViewToggle() {
  return (
    <div className="flex gap-sm">
      <button className="p-xs bg-surface-container rounded border border-outline-variant text-secondary hover:text-on-surface transition-colors">
        <Icon name="grid_view" />
      </button>
      <button className="p-xs text-primary">
        <Icon name="list" />
      </button>
    </div>
  );
}
