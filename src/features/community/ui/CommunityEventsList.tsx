"use client"
import { CommunityEvent } from "@/shared/api/generated"
import { Button } from "@/shared/ui"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useTranslation } from "react-i18next"

export const CommunityEventsList = ({title, events} : {title:string, events: CommunityEvent[]}) => {
    const router = useRouter()
    const { t } = useTranslation()

    return (
        <div className="w-full">
            <div className="flex items-start gap-x-4 mb-10">
                <h1 className="text-[48px] text-white font-bold leading-[100%]">{title}</h1>
                <p className="font-regular text-white text-[24px] leading-[100%]">{events.length}</p>
            </div>
            <div className="flex w-full flex-row gap-[40px] flex-wrap">
                {events.map((event) => (
                    <div key={event._id} className="rounded-[40px] smooth-corners-md border-[1px] border-[#5F5F5F]/40 bg-[#5F5F5F]/10 flex flex-col w-1/3 max-w-[360px]">
                        <img src={`${process.env.NEXT_PUBLIC_STATIC_URL}${event.banner}`} className="w-full h-[300px] object-cover rounded-t-[40px]" />
                        <div className="px-[30px] py-[20px] min-h-[200px] flex flex-col justify-between gap-y-10">
                            <div>
                            <h2 className="text-[24px] text-white font-semibold leading-[120%] mb-1">{event.name}</h2>
                            <h4 className="text-white/80 font-semibold text-xl mb-1.5">#{event?.location}</h4>
                            <p className="text-[16px] text-white/60 font-medium leading-[100%]">{event.date?.slice(0, 10)}</p>
                            </div>
                            <Button 
                            onClick={() => router.push(`/community/events/${event._id}`)}
                            className="w-full h-[50px] rounded-xl border-[3px] border-white/10 !justify-between px-10">
                                <p className="text-[16px] text-white font-semibold">
                                    {t("home.events.learn_more")}
                                </p>
                                <Image src="/icons/ref-arrow.svg" alt="Reference Arrow" width={24} height={24} />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}