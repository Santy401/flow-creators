"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup } from "framer-motion";
import TabButton from "../atoms/TabButton";
import ViewToggle from "../atoms/ViewToggle";
import ContentCard from "../molecules/ContentCard";
import ContentDetail from "./ContentDetail";

const items = [
  {
    id: "1",
    title: "The Architecture of Minimal UI",
    status: "published" as const,
    timeAgo: "2 hours ago",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA6p_QySrGvuUxpsQ7o43lixqqfrtQBNgE2iaJowl_ez0vksAfn8n13A6as7uiRCgkrOlAUSDuGppOjzTyp_KFnVsNb06SrQFLOe1R5zSBuL27D8ECt8NVZkC64ElZHcjXiCMvVENI4l_mNeURd53oBkSBW803jtmtWFR2_Geya92ThUJZxoojHXjv0JZ52gauB7IYITyffHEKxGS_3AycNjxKp8IkSy9CzSX0G_HKt3PyJqn7VqoEpbq3wOT2BdFG1248pJ1ikM4GQ",
    imageAlt:
      "A minimalist architectural shot of a sleek, dark concrete building facade with sharp angles and clean geometric lines.",
    views: "1.2k",
    comments: "42",
  },
  {
    id: "2",
    title: "Leveraging Modern CSS Engines",
    status: "draft" as const,
    timeAgo: "Saved 4 hours ago",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBFT-agyYRpBnGbktS7V_nIHlZwNppLOAjRG0xUzmG4qrkg-42q5QlUOIpaAXU8oMx0SyyEE6zPVqUWBMy-tAf1OtAFZEa5JPxfo1a0NvKx1cGhB5Ytt2H4u46znx1Mh3IxrClTIACeAIH2vQ70VaiGW-z6gDY8Tc-Ri6w1rFuBwRsFNxIJSSdEfhYFoc686IYd8AT98iYBYbwvHj4EWbEqcbYhxzZl4BPo5N2CNnXyMo-SE_uOc5LE-_qIccXi8qDeL_TpBH2N2bPI",
    imageAlt:
      "Close-up of high-tech circuit boards with glowing electric blue trails of data flowing through golden filaments.",
  },
  {
    id: "3",
    title: "Optimizing Workflow for 2024",
    status: "published" as const,
    timeAgo: "Yesterday",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCExzATRVtMW25o27VTPLVfZ4af6dNjYovwiT8VPn0F0Exlf0j48_XflVP1NaCzVapPoNTQ23hL6gbYOvTm-jf4tmJwG2UoyrkvShySxB7_oD0e5dnxQRbt2wQKcLMJxToUgVSpl5NlyoHIMDqIK7PuOwhpInnMfH8alwwKWLBIlRCtiHM7vBXYgLUKQ8lz6M8ZmBLM1SZiQ6vITwSvX1MYnvKDO0WtAxToGOJBXl53g8zUEniRi3Qsx5LyBizHG38IzjD5gHbMy5N9",
    imageAlt:
      "A futuristic workspace featuring a ultra-wide curved OLED monitor displaying complex generative art patterns.",
    views: "4.5k",
    comments: "108",
  },
];

export default function ContentList() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const expandedItem = items.find((item) => item.id === expandedId);

  return (
    <LayoutGroup>
      <section>
        <div className="mb-md flex items-center justify-between">
          <div className="flex gap-lg">
            <TabButton label="ALL" active />
            <TabButton label="DRAFTS" />
            <TabButton label="PUBLISHED" />
          </div>
          <ViewToggle />
        </div>
        <div className="flex flex-col gap-sm">
          {items.map((item) => (
            <ContentCard
              key={item.id}
              {...item}
              onClick={() => setExpandedId(item.id)}
            />
          ))}
        </div>
      </section>

      <AnimatePresence>
        {expandedItem && (
          <ContentDetail
            key={expandedItem.id}
            {...expandedItem}
            onClose={() => setExpandedId(null)}
          />
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
