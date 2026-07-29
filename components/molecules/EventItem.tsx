type EventItemProps = {
  time: string;
  timeColor?: string;
  title: string;
  subtitle: string;
  hasLine?: boolean;
};

export default function EventItem({
  time,
  timeColor = "text-secondary",
  title,
  subtitle,
  hasLine = false,
}: EventItemProps) {
  return (
    <div className="flex gap-md relative">
      <div className="flex flex-col items-center">
        <div
          className={`w-2 h-2 rounded-full mt-2 ${
            timeColor === "text-primary" ? "bg-primary" : "bg-secondary"
          }`}
        />
        {hasLine && <div className="w-[1px] h-full bg-outline-variant mt-2" />}
      </div>
      <div className={hasLine ? "pb-md" : ""}>
        <p className={`font-label-caps text-[10px] ${timeColor}`}>{time}</p>
        <p className="font-body-sm font-bold">{title}</p>
        <p className="font-body-sm text-secondary">{subtitle}</p>
      </div>
    </div>
  );
}
