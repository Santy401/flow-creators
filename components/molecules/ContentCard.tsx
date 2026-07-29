"use client";

import { m } from "framer-motion";
import Badge from "../atoms/Badge";
import Icon from "../atoms/Icon";

type ContentCardProps = {
  id: string;
  title: string;
  status: "published" | "draft";
  timeAgo: string;
  imageSrc: string;
  imageAlt: string;
  views?: string;
  comments?: string;
  onClick?: () => void;
};

export default function ContentCard({
  id,
  title,
  status,
  timeAgo,
  imageSrc,
  imageAlt,
  views,
  comments,
  onClick,
}: ContentCardProps) {
  return (
    <m.div
      layoutId={`card-${id}`}
      className="glass-panel inner-stroke p-md rounded-lg flex items-center gap-md group hover:-translate-y-0.5 hover:bg-surface-container hover:border-primary/30 hover:shadow-[0_8px_20px_rgba(178,197,255,0.04)] transition-all duration-300 cursor-pointer"
      onClick={onClick}
      layout
    >
      <m.div
        layoutId={`card-${id}-image`}
        className="w-16 h-16 rounded bg-surface-container-highest overflow-hidden flex-shrink-0"
      >
        <img
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
          src={imageSrc}
          alt={imageAlt}
        />
      </m.div>
      <div className="flex-1">
        <m.h3
          layoutId={`card-${id}-title`}
          className="font-body-lg font-bold mb-1"
        >
          {title}
        </m.h3>
        <div className="flex items-center gap-md">
          <Badge variant={status}>
            {status === "published" ? "PUBLISHED" : "DRAFT"}
          </Badge>
          <span className="font-body-sm text-secondary">{timeAgo}</span>
        </div>
      </div>
      <div className="text-right flex flex-col items-end gap-sm">
        {views && comments ? (
          <div className="flex gap-md text-secondary font-mono-code text-[11px]">
            <span className="flex items-center gap-xs">
              <Icon name="visibility" className="text-[14px]" />
              {views}
            </span>
            <span className="flex items-center gap-xs">
              <Icon name="chat_bubble" className="text-[14px]" />
              {comments}
            </span>
          </div>
        ) : null}
        <button
          className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <Icon name="more_vert" />
        </button>
      </div>
    </m.div>
  );
}
