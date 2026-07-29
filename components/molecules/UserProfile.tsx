import Avatar from "../atoms/Avatar";
import Icon from "../atoms/Icon";

export default function UserProfile() {
  return (
    <div className="flex items-center gap-md px-sm">
      <Avatar
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB192QmjIz6xvdHpsYz0ttT6r_tebjUKUH1TLlIXhLUoQB-3QvGL31mOtMRO0WxdgB9lCK37y5sp54BhetAdI9zSrE14QvhWFvnYmHjsXd7rV2I9ihSYovraaR7OVKvHX8rWuyU1iTM9cR5vzeImsSAfhJ35zeI0Kh-jTpu_k-T68tDWc6fx21BebbXw1Y3GhrewTKQgrtQN2zU7YRfYteTioxfBSoV_NbbbixpXDzwXTAti1PWWBvwlNOzT3hF1S_XEKU_I1Faaxg2"
        alt="Alex Rivera"
      />
      <div className="flex-1 min-w-0">
        <p className="font-body-sm font-bold truncate">Alex Rivera</p>
        <p className="font-label-caps text-[10px] text-secondary">
          Pro Creator
        </p>
      </div>
      <a className="text-secondary hover:text-on-surface transition-colors" href="#">
        <Icon name="settings" />
      </a>
    </div>
  );
}
