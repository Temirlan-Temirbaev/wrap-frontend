"use client";

import { HackathonSlider } from "@/features/hackathon/ui";
import { CommunityEventsList } from "@/features/community/ui";
import { SponsorsList } from "@/features/sponsors/ui";
import { mockSponsors } from "@/features/sponsors/model";
import { useGetCommunityEvents } from "@/shared/api/generated/community";
import { OrganizatorBanner } from "./OrganizatorBanner";
import { useTranslation } from "react-i18next";

export const HomePage = () => {
  const {data: events} = useGetCommunityEvents();
  const { t } = useTranslation();
  
  return (
    <div className="space-y-10">
      <section className="w-full flex gap-[40px]">
          <HackathonSlider />
          <OrganizatorBanner />
      </section>
      <section>
        {events && <CommunityEventsList title={t("home.events.title")} events={events.filter((event) => event.date && new Date(event.date) > new Date())} />}
      </section>
      <section className="py-10">
        <SponsorsList sponsors={mockSponsors} />
      </section>
    </div>
  );
}; 