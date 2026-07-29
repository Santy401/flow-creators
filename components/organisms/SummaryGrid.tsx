import StatCard from "../molecules/StatCard";

export default function SummaryGrid() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-lg mb-xl">
      <StatCard
        label="IDEAS PENDING"
        value="12"
        subtitle="+2 today"
        icon="lightbulb"
        iconColor="text-primary"
        glowColor="bg-primary"
      />
      <StatCard
        label="SCHEDULED POSTS"
        value="08"
        subtitle="next in 4h"
        icon="schedule"
        iconColor="text-secondary"
        glowColor="bg-secondary"
      />
      <StatCard
        label="PUBLISHING STREAK"
        value="24"
        subtitle="DAYS"
        icon="bolt"
        iconColor="text-tertiary"
        valueColor="text-tertiary"
        glowColor="bg-tertiary"
      />
    </section>
  );
}
