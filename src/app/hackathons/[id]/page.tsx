"use client"
import { GeneralInfo, HackathonFAQ, PrizeFund, Schedule, Tracks, AllParticipants, Winners } from "@/entities/hackathon/ui"
import { HackathonBanner } from "@/features/hackathon/ui"
import { useGetHackathonById } from "@/shared/api/generated"
import { Button } from "@/shared/ui"
import { withLayout } from "@/shared/ui/layout"
import { useParams } from "next/navigation"
import { useTranslation } from "react-i18next"

const HackathonPageInfo = () => {
    const params = useParams<{id: string}>()
    const {data, isLoading} = useGetHackathonById(params.id);
    const { t } = useTranslation();

    if (!data || isLoading) {
        return <div>{t("hackathons.detail.loading")}</div>
    }

    return <div className="flex flex-col gap-y-10 pb-20">
        <HackathonBanner isEnded={(!!data?.winners || data?.winners?.length !== 0) || false} isShareable banner={data.banner} format={data.format} locationInfo={data.location_info} Button={
            <a href="#participate"><Button
            className="mt-10 border-[3px] border-[#99FFBB] rounded-xl smooth-corners-lg w-[200px] h-[50px] hover:border-none hover:bg-[#99FFBB] hover:text-black transition-all duration-300 text-white text-base tracking-tighter font-semibold"
            >
                {t("hackathons.detail.participate")}
                </Button></a>
            }/>
        <GeneralInfo general_info={data.general_info}/>
        {data.winners && data.winners.length !== 0 && <Winners winners={data.winners}/>}
        {data.tracks && (!data?.winners || data?.winners?.length === 0) && <Tracks tracks={data.tracks}/>}
        <PrizeFund prize_fund={data.prize_fund} tracks={data.tracks ? data.tracks : undefined}/>
        <AllParticipants winners={data?.winners} teams={data.teams ? data.teams : []} participants={data.participants ? data.participants : []}/>
        <Schedule schedule={data.program_info}/>
        <HackathonFAQ faq={data.faq}/>
    </div>
}

export default withLayout(HackathonPageInfo)