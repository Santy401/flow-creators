"use client";

import { useState, useEffect, useCallback } from "react";
import { m, AnimatePresence } from "framer-motion";
import Icon from "../atoms/Icon";

type CreatePostPanelProps = {
  open: boolean;
  onClose: () => void;
};

type XStatus = {
  connected: boolean;
  user?: { username: string; name: string };
  expired?: boolean;
};

export default function CreatePostPanel({ open, onClose }: CreatePostPanelProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [xStatus, setXStatus] = useState<XStatus | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; url?: string; error?: string } | null>(null);

  const checkXStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/x/status");
      if (res.ok) setXStatus(await res.json());
    } catch {
      setXStatus({ connected: false });
    }
  }, []);

  useEffect(() => {
    if (open) {
      setTitle("");
      setContent("");
      setResult(null);
      checkXStatus();
    }
  }, [open, checkXStatus]);

  const handlePublish = async () => {
    if (!title && !content) return;
    setPublishing(true);
    setResult(null);

    try {
      const res = await fetch("/api/x/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: title + (content ? "\n\n" + content : "") }),
      });

      const data = await res.json();

      if (res.ok) {
        setResult({ ok: true, url: data.url });
      } else {
        setResult({ ok: false, error: data.error });
      }
    } catch {
      setResult({ ok: false, error: "Network error" });
    } finally {
      setPublishing(false);
    }
  };

  const text = title + (content ? "\n\n" + content : "");

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="fixed inset-0 z-[90] flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

          <m.div
            className="relative flex-1 flex flex-col mx-auto w-full max-w-6xl px-gutter py-xl overflow-y-auto"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="flex items-center justify-between mb-lg">
              <div className="flex items-center gap-md">
                <button
                  className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-secondary hover:text-on-surface hover:border-primary/50 transition-all"
                  onClick={onClose}
                >
                  <Icon name="close" />
                </button>
                <span className="font-label-caps text-label-caps text-secondary tracking-widest">
                  NEW PUBLICATION
                </span>
              </div>
              <a
                href="/api/x/auth"
                className={`flex items-center gap-sm font-label-caps text-[11px] px-sm py-xs rounded-lg border transition-all ${
                  xStatus?.connected
                    ? "border-primary/30 text-primary"
                    : "border-outline-variant text-secondary hover:border-primary/30 hover:text-primary"
                }`}
              >
                <Icon name={xStatus?.connected ? "check_circle" : "redeem"} className="text-[14px]" />
                {xStatus?.connected ? `@${xStatus.user?.username}` : "Connect X"}
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg flex-1">
              <div className="lg:col-span-3">
                <div className="glass-panel inner-stroke p-lg rounded-xl h-full flex flex-col items-center justify-center text-center gap-md">
                  <Icon name="local_fire_department" className="text-primary" style={{ fontSize: 32 }} />
                  <p className="font-label-caps text-label-caps text-secondary">PUBLISHING STREAK</p>
                  <p className="font-display-lg text-display-lg text-tertiary leading-none">24</p>
                  <p className="font-body-sm text-on-surface-variant">days straight</p>
                  <div className="h-px bg-outline-variant w-full my-sm" />
                  <p className="font-body-sm text-on-surface-variant">
                    <span className="text-primary font-bold">3</span> drafts waiting
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col">
                <div className="glass-panel inner-stroke rounded-xl overflow-hidden">
                  <div className="flex items-center gap-sm px-lg pt-lg pb-sm border-b border-outline-variant">
                    <button className="flex items-center gap-xs font-label-caps text-label-caps text-primary px-sm py-xs rounded bg-primary/10">
                      Post
                      <Icon name="expand_more" className="text-[16px]" />
                    </button>
                    <button className="font-label-caps text-label-caps text-secondary px-sm py-xs rounded hover:bg-surface-container transition-colors">
                      Thread
                    </button>
                    <button className="font-label-caps text-label-caps text-secondary px-sm py-xs rounded hover:bg-surface-container transition-colors">
                      Story
                    </button>
                  </div>

                  <div className="px-lg pt-md pb-sm">
                    <input
                      className="w-full bg-transparent text-body-lg text-on-surface placeholder:text-on-surface-variant/50 outline-none"
                      placeholder="Enter a title…"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      autoFocus
                    />
                    <textarea
                      className="w-full bg-transparent text-body-sm text-on-surface-variant placeholder:text-on-surface-variant/30 outline-none mt-1 resize-none min-h-[60px]"
                      placeholder="Write your content..."
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      rows={3}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-xs px-lg pb-md">
                    {["Planned for", "Priority", "Labels", "Platform"].map((chip) => (
                      <button
                        key={chip}
                        className="flex items-center gap-xs text-[11px] text-on-surface-variant px-xs py-[2px] rounded border border-outline-variant hover:border-primary/30 hover:text-on-surface transition-all"
                      >
                        {chip}
                        <Icon name="expand_more" className="text-[12px]" />
                      </button>
                    ))}
                    <button className="text-[11px] text-on-surface-variant px-xs py-[2px] rounded border border-dashed border-outline-variant hover:border-primary/30 hover:text-on-surface transition-all">
                      + Add
                    </button>
                  </div>

                  <div className="flex items-center justify-between px-lg py-sm bg-surface-container-low border-t border-outline-variant">
                    <div className="flex items-center gap-sm">
                      <span className="font-label-caps text-[10px] text-secondary tracking-wider flex items-center gap-xs">
                        <Icon name="inbox" className="text-[14px]" />
                        Inbox
                      </span>
                      <span className="font-mono-code text-[11px] text-on-surface-variant">
                        {text.length}/280
                      </span>
                    </div>
                    <div className="flex items-center gap-sm">
                      <button className="flex items-center gap-xs text-secondary hover:text-on-surface transition-colors px-sm py-xs rounded-lg hover:bg-surface-container text-[13px]">
                        <Icon name="schedule" className="text-[16px]" />
                        Schedule
                      </button>
                      <button
                        className={`flex items-center gap-xs px-md py-xs rounded-lg font-bold text-[13px] transition-opacity ${
                          publishing
                            ? "bg-primary/50 text-on-primary/50 cursor-not-allowed"
                            : "bg-primary text-on-primary hover:opacity-90"
                        }`}
                        onClick={handlePublish}
                        disabled={publishing || !title}
                      >
                        <Icon name={publishing ? "hourglass_top" : "check"} className="text-[16px]" />
                        {publishing ? "Posting…" : "Create"}
                      </button>
                    </div>
                  </div>
                </div>

                {result && (
                  <div className={`mt-sm px-lg py-sm rounded-lg text-body-sm ${
                    result.ok
                      ? "bg-primary/10 border border-primary/20 text-primary"
                      : "bg-error-container/20 border border-error-container/30 text-error"
                  }`}>
                    {result.ok ? (
                      <div className="flex items-center gap-sm">
                        <Icon name="check_circle" className="text-[16px]" />
                        <span>Published! </span>
                        <a href={result.url} target="_blank" rel="noopener noreferrer" className="underline">
                          View on X
                        </a>
                      </div>
                    ) : (
                      <div className="flex items-center gap-sm">
                        <Icon name="error" className="text-[16px]" />
                        <span>{result.error}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="glass-panel inner-stroke rounded-xl mt-[1px]">
                  <div className="flex items-center justify-between px-lg py-md">
                    <div className="flex items-center gap-md">
                      <span className="font-label-caps text-label-caps text-secondary">TODAY</span>
                      <span className="font-mono-code text-[11px] text-on-surface-variant">0 tasks</span>
                    </div>
                    <button className="text-secondary hover:text-on-surface transition-colors">
                      <Icon name="expand_more" />
                    </button>
                  </div>
                  <div className="px-lg pb-lg flex flex-col items-center justify-center py-xl text-center">
                    <Icon name="track_changes" className="text-secondary" style={{ fontSize: 28 }} />
                    <p className="font-body-sm text-on-surface-variant">No tasks for today</p>
                    <p className="font-body-sm text-on-surface-variant/50 text-[13px]">
                      Use the form above to create one
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="glass-panel inner-stroke p-lg rounded-xl h-full flex flex-col items-center justify-center text-center gap-md">
                  <Icon name="lightbulb" className="text-tertiary" style={{ fontSize: 32 }} />
                  <p className="font-label-caps text-label-caps text-secondary">IDEA OF THE DAY</p>
                  <p className="font-body-sm text-on-surface-variant leading-relaxed">
                    &ldquo;Explain a complex Linux command using only emojis.&rdquo;
                  </p>
                  <button
                    className="text-primary font-bold text-[13px] hover:underline mt-sm"
                    onClick={() => {
                      setTitle("Explain a complex Linux command using only emojis");
                      setContent("");
                    }}
                  >
                    Use this idea
                  </button>
                  <div className="h-px bg-outline-variant w-full my-sm" />
                  <p className="font-body-sm text-on-surface-variant/50 text-[13px]">
                    Suggested by AI based on your recent topics
                  </p>
                  {!xStatus?.connected && (
                    <>
                      <div className="h-px bg-outline-variant w-full" />
                      <a
                        href="/api/x/auth"
                        className="flex items-center gap-sm text-primary font-bold text-[13px] hover:underline"
                      >
                        <Icon name="redeem" className="text-[16px]" />
                        Connect X to publish
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
