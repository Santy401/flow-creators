import Icon from "./Icon";

export default function SearchInput() {
  return (
    <div className="relative w-64">
      <input
        className="w-full bg-surface-container-low border border-outline-variant text-body-sm px-md py-sm rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
        placeholder="Search ideas, posts..."
        type="text"
      />
      <Icon
        name="search"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none"
      />
    </div>
  );
}
