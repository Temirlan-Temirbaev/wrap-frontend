import Image from "next/image"
import Wallet from "@/../public/images/wallet.png"
import { useTranslation } from "react-i18next";

interface Level {
    name : string;
    xp: number;
    img: string;
}

export const Statistics = ({xp, coins, level, nextLevel} : {xp: number, coins: number, level: Level, nextLevel: Level}) => {
    const { t } = useTranslation();
    
    return (
        <>
        <div>
            <div className="bg-[#5f5f5f]/10 border-2 text-white border-[#5f5f5f]/40 rounded-[12px] p-2 flex flex-row items-center gap-x-3">
                <img src={level?.img || "https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg"} alt={t("user.statistics.experience")} className="w-[80px] h-[80px]" />
                <div className="flex flex-col gap-y-1">
                    <h1 className="text-white text-xl">{level?.name}</h1>
                    <h1 className="text-md text-white/70">{xp} {t("user.statistics.points")}</h1>
                    <div className="w-full h-1 bg-[#5f5f5f]/20 rounded-md">
                        <div className="h-[4px] bg-[#5f5f5f]/40 rounded-md" style={{width: `${xp / nextLevel.xp * 100}%`}}></div>
                    </div>
                </div>
            </div>
                </div>
            <div>
                <div className="bg-[#5f5f5f]/10 border-2 text-white border-[#5f5f5f]/40 rounded-[12px] p-2 flex flex-row items-center gap-x-3">
                    <Image src={Wallet} alt={t("user.statistics.wallet")} className="w-20 h-20" />
                    <h1 className="text-xl font-bold text-white">{coins} HPC</h1>
                </div>
            </div>
        </>
    )
}