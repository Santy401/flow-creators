import Icon from "../atoms/Icon";

export default function QuickDraft() {
  return (
    <div className="glass-panel inner-stroke p-lg rounded-xl">
      <h4 className="font-label-caps text-label-caps text-secondary mb-md">
        QUICK DRAFT
      </h4>
      <div className="flex flex-col gap-sm">
        <input
          className="bg-surface-container-low border border-outline-variant text-body-sm px-md py-sm rounded focus:outline-none focus:border-primary transition-all"
          placeholder="Idea title..."
          type="text"
        />
        <textarea
          className="bg-surface-container-low border border-outline-variant text-body-sm px-md py-sm rounded focus:outline-none focus:border-primary transition-all resize-none"
          placeholder="Write down your initial thoughts..."
          rows={4}
        />
        <button className="bg-primary text-on-primary py-sm font-bold rounded hover:opacity-90 transition-opacity flex items-center justify-center gap-sm">
          <Icon name="save" />
          <span>Save Draft</span>
        </button>
      </div>
    </div>
  );
}
