import SearchInput from "../atoms/SearchInput";
import Icon from "../atoms/Icon";

export default function TopAppBar() {
  return (
    <header className="fixed top-0 right-0 w-[calc(100%-260px)] z-40 h-16 flex justify-between items-center px-gutter bg-background/80 backdrop-blur-md border-b border-outline-variant transition-all duration-200">
      <div className="flex items-center gap-md">
        <div className="font-label-caps text-label-caps text-secondary tracking-widest">
          WORKSPACE / DASHBOARD
        </div>
      </div>
      <div className="flex items-center justify-center gap-lg">
        <SearchInput />
        <div className="flex items-center gap-md text-secondary">
          <button className="hover:text-on-surface transition-colors">
            <Icon name="notifications" />
          </button>
          <button className="hover:text-on-surface transition-colors">
            <Icon name="account_circle" />
          </button>
        </div>
      </div>
    </header>
  );
}
