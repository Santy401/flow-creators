"use client";

import { m } from "framer-motion";
import Icon from "../atoms/Icon";

type ContentDetailProps = {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  status: "published" | "draft";
  timeAgo: string;
  views?: string;
  comments?: string;
  onClose: () => void;
};

export default function ContentDetail({
  id,
  title,
  imageSrc,
  imageAlt,
  status,
  timeAgo,
  views,
  comments,
  onClose,
}: ContentDetailProps) {
  return (
    <m.div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-12 px-gutter"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <m.div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <m.div
        className="relative w-full max-w-3xl bg-surface-container border border-outline-variant rounded-xl overflow-hidden"
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="flex items-center justify-between px-lg pt-lg pb-md">
          <div className="flex items-center gap-md">
            <m.div
              layoutId={`card-${id}-image`}
              className="w-14 h-14 rounded-lg overflow-hidden bg-surface-container-highest shrink-0"
            >
              <img
                className="w-full h-full object-cover"
                src={imageSrc}
                alt={imageAlt}
              />
            </m.div>
            <div>
              <m.h2
                layoutId={`card-${id}-title`}
                className="font-headline-md text-headline-md font-bold text-on-surface"
              >
                {title}
              </m.h2>
              <div className="flex items-center gap-md mt-1">
                <span className={`font-label-caps text-[10px] px-sm py-[2px] rounded ${
                  status === "published"
                    ? "bg-primary-container text-on-primary-container"
                    : "bg-secondary-container text-secondary"
                }`}>
                  {status === "published" ? "PUBLISHED" : "DRAFT"}
                </span>
                <span className="font-body-sm text-secondary">{timeAgo}</span>
              </div>
            </div>
          </div>
          <button
            className="text-secondary hover:text-on-surface transition-colors"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>

        <div className="px-lg pb-lg">
          <div className="w-full aspect-video rounded-lg overflow-hidden bg-surface-container-highest mb-lg">
            <img
              className="w-full h-full object-cover"
              src={imageSrc}
              alt={imageAlt}
            />
          </div>

          <div className="flex items-center gap-lg mb-md">
            {views && comments && (
              <div className="flex gap-lg text-secondary font-mono-code text-[11px]">
                <span className="flex items-center gap-xs">
                  <Icon name="visibility" className="text-[14px]" />
                  {views}
                </span>
                <span className="flex items-center gap-xs">
                  <Icon name="chat_bubble" className="text-[14px]" />
                  {comments}
                </span>
              </div>
            )}
          </div>

          <div className="font-body-lg text-on-surface leading-relaxed">
            <p>
              This is the full content view for{" "}
              <span className="font-bold">&ldquo;{title}&rdquo;</span>.
              The card image and title smoothly animated from their
              position in the list to here using Framer Motion&apos;s
              <span className="text-primary"> layoutId</span> shared
              element transitions.
            </p>
          </div>

          <div className="flex items-center gap-md mt-lg pt-lg border-t border-outline-variant">
            <button className="flex items-center gap-sm bg-primary text-on-primary px-md py-sm rounded-lg font-bold text-body-sm hover:opacity-90 transition-opacity">
              <Icon name="edit" />
              Edit
            </button>
            <button className="flex items-center gap-sm border border-outline-variant text-secondary px-md py-sm rounded-lg font-body-sm hover:text-on-surface hover:border-primary/50 transition-all">
              <Icon name="share" />
              Share
            </button>
            <button className="flex items-center gap-sm border border-outline-variant text-secondary px-md py-sm rounded-lg font-body-sm hover:text-on-surface hover:border-primary/50 transition-all">
              <Icon name="delete" />
              Delete
            </button>
          </div>
        </div>
      </m.div>
    </m.div>
  );
}
