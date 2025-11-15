import { Banner } from "@/shared/api/generated";
import { Button as Btn } from "@/shared/ui";
import { JSX, useContext } from "react";
import Image from "next/image";
import { TelegramLinkCatcherContext } from "@/shared/providers";
import { useParams } from "next/navigation";

interface HackathonBannerProps {
    banner: Banner,
    format: string;
    locationInfo: string | null;
    Button?: JSX.Element;
    isShareable?: boolean;
    isEnded : boolean
}

export const HackathonBanner = ({banner, format,locationInfo, Button, isShareable, isEnded} : HackathonBannerProps) => {
    const {createLink} = useContext(TelegramLinkCatcherContext)
    const {id} = useParams<{id: string}>()

    const shareHandler = () => {
        createLink(`hackathons-${id}`,`${banner.title} #${format} \n ${banner.subtitle} \n ${banner.description}`)
    }

    return (
    <div className="bg-[#5F5F5F]/10 rounded-[40px] smooth-corners-lg border-[1px] border-[#5F5F5F]/50 p-[52px] flex w-[100%] h-full max-h-[520px] justify-between items-center relative">
    <div className="w-[60%] h-full flex flex-col justify-center">
        <div>
            <div className="mb-10">
                <h1 className="text-white text-[60px] leading-[90%] tracking-tighter font-bold mb-2.5 transition-all duration-500">{banner.title}</h1>
                <p className="text-white/80 text-xl leading-[100%] tracking-tighter font-medium transition-all duration-500">{banner.subtitle}</p>
                <div className="flex gap-x-3 items-center">
                <div className="flex justify-center items-center bg-[#10B981]/10 border-[#10B981]/30 w-[120px] mt-3 py-2 rounded-[8px] smooth-corners-lg">
                    <p className="text-[#10B981] text-lg font-semibold">#{format}</p>
                </div>
                {locationInfo && <p className="text-white/60 text-sm">{locationInfo}</p>}
                </div>
            </div>
            <p className="text-white/60 text-sm leading-[140%] tracking-tighter font-regular transition-all duration-500">{banner.description}</p>
        </div>
        {!isEnded && Button}
    </div>
    <div className="w-[40%] transition-opacity duration-500">
        <img className="w-full" src={`${process.env.NEXT_PUBLIC_STATIC_URL}${banner.image}`} alt={""}/>
    </div>
    <div className="relative">
        {isShareable && (
            <div className="absolute top-5 right-5 z-10">
                <button onClick={shareHandler} className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200">
                    <Image src="/icons/share.svg" alt="Share" width={24} height={24} />
                </button>
            </div>
        )}
    </div>
  </div>
    )
}