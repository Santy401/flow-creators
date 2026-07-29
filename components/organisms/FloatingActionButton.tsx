"use client";

import { useState, useMemo } from "react";
import { m, AnimatePresence } from "framer-motion";
import Icon from "../atoms/Icon";

const actions = [
  { icon: "lightbulb", label: "Nueva idea" },
  { icon: "post_add", label: "Nueva publicación" },
  { icon: "palette", label: "Nuevo diseño" },
  { icon: "movie_edit", label: "Nuevo video" },
  { icon: "folder", label: "Nuevo proyecto" },
];

type FloatingActionButtonProps = {
  onAction?: (label: string) => void;
};

export default function FloatingActionButton({ onAction }: FloatingActionButtonProps) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  const items = useMemo(() => {
    const count = actions.length;
    // Cuarto de círculo: 180° (izquierda) -> 270° (arriba)
    // Es el único rango que no se sale de la pantalla desde una esquina inferior-derecha
    const startAngle = 180;
    const endAngle = 270;

    return actions.map((action, i) => {
      const angle =
        count === 1
          ? (startAngle + endAngle) / 2
          : startAngle + ((endAngle - startAngle) / (count - 1)) * i;
      const rad = (angle * Math.PI) / 180;

      // Radio alternado para separar visualmente ítems consecutivos
      // que quedan angularmente muy cerca al estar en solo 90°
      const r = i % 1 === 1 ? 126 : 172;

      return {
        ...action,
        x: Math.cos(rad) * r,
        y: Math.sin(rad) * r,
        delay: i * 0.04,
      };
    });
  }, []);

  return (
    <div className="fixed bottom-lg right-lg z-50">
      <div className="relative flex items-center justify-center w-14 h-14">
        <AnimatePresence>
          {open &&
            items.map((item) => (
              <m.div
                key={item.label}
                className="absolute"
                style={{
                  left: "50%",
                  top: "50%",
                }}
                initial={{ x: "-50%", y: "-50%", opacity: 0, scale: 0.3 }}
                animate={{
                  x: `calc(-50% + ${item.x}px)`,
                  y: `calc(-50% + ${item.y}px)`,
                  opacity: 1,
                  scale: 1,
                }}
                exit={{ x: "-50%", y: "-50%", opacity: 0, scale: 0.3 }}
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 28,
                  delay: item.delay,
                }}
                onHoverStart={() => setHovered(item.label)}
                onHoverEnd={() => setHovered(null)}
              >
                <button
                  className="relative flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-highest text-on-surface bg-primary text-on-primary transition-colors"
                  onClick={() => {
                    setOpen(false);
                    onAction?.(item.label);
                  }}
                  aria-label={item.label}
                >
                  <span className="flex items-center justify-center leading-none">
                    <Icon name={item.icon} style={{ fontSize: 22 }} />
                  </span>
                </button>

                <AnimatePresence>
                  {hovered === item.label && (
                    <m.span
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      className="absolute left-[-100%] -translate-x-1/2 -top-9 whitespace-nowrap bg-surface-container-highest border border-outline-variant text-on-surface text-label-sm px-sm py-xs rounded-md shadow-md pointer-events-none z-100"
                    >
                      {item.label}
                    </m.span>
                  )}
                </AnimatePresence>
              </m.div>
            ))}
        </AnimatePresence>

        <m.div
          className="absolute rounded-full border border-outline-variant text-on-surface shadow-lg bg-primary text-on-primary transition-colors"
          style={{
            left: "50%",
            top: "50%",
            x: "-50%",
            y: "-50%",
            borderRadius: "50%",
          }}
          animate={{
            width: open ? 250 : 0,
            height: open ? 240 : 0,
            opacity: open ? 1 : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 24,
          }}
        />

        <m.button
          className="w-14 h-14 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center relative z-10"
          onClick={() => setOpen(!open)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 500, damping: 20 }}
        >
          <m.div
            className="flex items-center justify-center leading-none"
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
          >
            <Icon name="add" style={{ fontSize: 28, lineHeight: 1 }} />
          </m.div>
        </m.button>
      </div>
    </div>
  );
}