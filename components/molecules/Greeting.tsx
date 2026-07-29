"use client";

const hour = new Date().getHours();
const greeting =
  hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

export default function Greeting() {
  return (
    <div className="glass-panel inner-stroke p-lg rounded-xl mb-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-label-caps text-label-caps text-secondary mb-sm tracking-widest">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
          <h2 className="font-headline-md text-headline-md text-on-surface">
            {greeting}, Santiago.
          </h2>
          <p className="font-body-sm text-on-surface-variant mt-1">
            Ready to create something today?
          </p>
        </div>
        <div className="w-14 h-14 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB192QmjIz6xvdHpsYz0ttT6r_tebjUKUH1TLlIXhLUoQB-3QvGL31mOtMRO0WxdgB9lCK37y5sp54BhetAdI9zSrE14QvhWFvnYmHjsXd7rV2I9ihSYovraaR7OVKvHX8rWuyU1iTM9cR5vzeImsSAfhJ35zeI0Kh-jTpu_k-T68tDWc6fx21BebbXw1Y3GhrewTKQgrtQN2zU7YRfYteTioxfBSoV_NbbbixpXDzwXTAti1PWWBvwlNOzT3hF1S_XEKU_I1Faaxg2"
            alt="Santiago"
          />
        </div>
      </div>
    </div>
  );
}
