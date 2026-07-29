"use client";

import { useState } from "react";
import Greeting from "@/components/molecules/Greeting";
import SideNavBar from "@/components/organisms/SideNavBar";
import TopAppBar from "@/components/organisms/TopAppBar";
import SummaryGrid from "@/components/organisms/SummaryGrid";
import ContentList from "@/components/organisms/ContentList";
import QuickDraft from "@/components/organisms/QuickDraft";
import UpcomingSchedule from "@/components/organisms/UpcomingSchedule";
import FloatingActionButton from "@/components/organisms/FloatingActionButton";
import CreatePostPanel from "@/components/organisms/CreatePostPanel";

export default function DashboardPage() {
  const [panel, setPanel] = useState<string | null>(null);

  return (
    <>
      <SideNavBar />
      <TopAppBar />
      <main className="ml-sidebar-width pt-xl min-h-screen">
        <div className="max-w-container-max mx-auto px-gutter py-xl">
          <Greeting />
          <SummaryGrid />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
            <section className="lg:col-span-8">
              <ContentList />
            </section>
            <aside className="lg:col-span-4 flex flex-col gap-lg">
              <QuickDraft />
              <UpcomingSchedule />
            </aside>
          </div>
        </div>
      </main>
      <FloatingActionButton onAction={setPanel} />
      <CreatePostPanel
        open={panel === "Nueva publicación"}
        onClose={() => setPanel(null)}
      />
    </>
  );
}
