"use client";

import { withLayout } from "@/shared/ui/layout";
import { HackathonsWidget } from "@/widgets/hackathons";

const HackathonsPage = () => {
    return <HackathonsWidget />;
};

export default withLayout(HackathonsPage);