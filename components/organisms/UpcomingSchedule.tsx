import EventItem from "../molecules/EventItem";

const events = [
  {
    time: "TODAY, 18:00",
    timeColor: "text-primary" as const,
    title: "Livestream: UI Secrets",
    subtitle: "Twitch Hub",
    hasLine: true,
  },
  {
    time: "TOMORROW, 10:00",
    timeColor: "text-secondary" as const,
    title: "Weekly Digest Post",
    subtitle: "Newsletter",
    hasLine: true,
  },
  {
    time: "FEB 28, 14:30",
    timeColor: "text-secondary" as const,
    title: "New Course Launch",
    subtitle: "Platform X",
    hasLine: false,
  },
];

export default function UpcomingSchedule() {
  return (
    <div className="glass-panel inner-stroke p-lg rounded-xl">
      <div className="flex items-center justify-between mb-md">
        <h4 className="font-label-caps text-label-caps text-secondary">
          UPCOMING
        </h4>
        <button className="text-primary hover:underline text-[10px] font-bold">
          VIEW CALENDAR
        </button>
      </div>
      <div className="flex flex-col gap-md">
        {events.map((event) => (
          <EventItem key={event.title} {...event} />
        ))}
      </div>
    </div>
  );
}
