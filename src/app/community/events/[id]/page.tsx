'use client'
import { useGetCommunityEventById } from "@/shared/api/generated/community"
import { Markdown } from "@/shared/ui"
import { Button } from "@/shared/ui"
import { withLayout } from "@/shared/ui/layout"
import Image from "next/image";
import { useParams } from "next/navigation"
import { TelegramLinkCatcherContext } from "@/shared/providers"
import { useContext } from "react"
import { useTranslation } from "react-i18next";

const EventPage = () => {
    const {id} = useParams<{id: string}>()
    const {data} = useGetCommunityEventById(id);
    const {createLink} = useContext(TelegramLinkCatcherContext)
    const { t } = useTranslation();

    if (!data) return <div>{t("community.events.not_found")}</div>

    return <div className="text-white">
        <div className="flex justify-between items-center">
            <h1 className="text-white text-[60px] leading-[90%] tracking-tighter font-bold mb-2.5 transition-all duration-500">{data.name}</h1>
            <Button 
            onClick={() => createLink(`community-events-${id}`, `${data.name} \n ${data.location} \n ${data.date?.slice(0, 10)}`)}
            className="p-2 rounded-md bg-[#5f5f5f]/10 border-2 border-[#5f5f5f]/40">
                <Image src="/icons/share.svg" alt="Share" width={24} height={24} />
            </Button>
        </div>
        <p className="text-white/60 text-sm leading-[140%] tracking-tighter font-regular transition-all duration-500">{data.location}</p>
        <p className="text-white/60 text-sm leading-[140%] tracking-tighter font-regular transition-all duration-500 mb-10">{data.date?.slice(0, 10)}</p>
        <Markdown markdown={data.description}/>
    </div>
}

export default withLayout(EventPage)