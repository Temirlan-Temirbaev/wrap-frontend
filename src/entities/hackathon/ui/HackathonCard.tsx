"use client";

import { Hackathon } from "@/shared/api/generated/model/hackathon";
import { Button } from "@/shared/ui";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

interface HackathonCardProps {
    hackathon: Hackathon;
}

export const HackathonCard = ({ hackathon }: HackathonCardProps) => {
    const router = useRouter();
    const { t } = useTranslation();

    const formatDate = (dateString?: string) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        return date.toLocaleDateString();
    };

    return (
        <div 
            key={hackathon._id} 
            className="bg-[#5F5F5F]/10 rounded-[30px] smooth-corners-md border-[1px] border-[#5F5F5F]/50 overflow-hidden flex flex-col"
        >
            <img 
                src={`${process.env.NEXT_PUBLIC_STATIC_URL}${hackathon.card_image}`} 
                alt={hackathon.name}
                className="w-full h-[200px] object-cover"
            />
            <div className="p-5 flex flex-col gap-3 flex-grow">
                <h3 className="text-[20px] text-white font-semibold">{hackathon.name}</h3>
                <div className="flex items-center gap-2">
                    <span className="text-white/60 text-sm">{t("hackathons.card.format")}:</span>
                    <span className="text-white text-sm bg-[#5F5F5F]/30 px-2 py-1 rounded-md">
                        {hackathon.format}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-white/60 text-sm">{t("hackathons.card.prize_fund")}:</span>
                    <span className="text-white text-sm">${hackathon.prize_fund}</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-white/60 text-sm">{t("hackathons.card.start_date")}:</span>
                    <span className="text-white text-sm">{formatDate(hackathon.start_date)}</span>
                </div>
                <div className="mt-auto pt-4">
                    <Button 
                        onClick={() => router.push(`/hackathons/${hackathon._id}`)}
                        className="w-full border-[2px] border-[#99FFBB] rounded-xl smooth-corners-lg h-[40px] hover:border-none hover:bg-[#99FFBB] hover:text-black transition-all duration-300 text-white text-sm tracking-tighter font-semibold"
                    >
                        {t("hackathons.card.view_details")}
                    </Button>
                </div>
            </div>
        </div>
    );
}; 