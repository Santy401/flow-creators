import NavItem from "../molecules/NavItem";
import UserProfile from "../molecules/UserProfile";
import Logo from "../atoms/Logo";

const navLinks = [
  { icon: "dashboard", label: "Dashboard" },
  { icon: "lightbulb", label: "Ideas" },
  { icon: "post_add", label: "Posts" },
  { icon: "movie_edit", label: "Studio" },
  { icon: "library_books", label: "Library" },
  { icon: "analytics", label: "Analytics" },
  { icon: "perm_media", label: "Media" },
];

export default function SideNavBar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-sidebar-width bg-background border-r border-outline-variant flex flex-col py-lg px-md gap-sm transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] z-50">
      <div className="flex items-center gap-3 mb-xl px-sm mt-1">
        <Logo className="w-9 h-9 shrink-0" />
        <div>
          <h1 className="font-headline-md text-headline-md font-bold text-on-surface">
            FlowCreators
          </h1>
          <p className="font-body-sm text-body-sm text-secondary">
            Creative Workspace
          </p>
        </div>
      </div>
      <nav className="flex-1 flex flex-col gap-xs">
        {navLinks.map((link, i) => (
          <NavItem
            key={link.label}
            icon={link.icon}
            label={link.label}
            active={i === 0}
          />
        ))}
      </nav>
      <div className="mt-auto border-t border-outline-variant pt-md">
        <UserProfile />
      </div>
    </aside>
  );
}
