import { Track } from "@/shared/api/generated";
import Image from "next/image";
import Crown from "@/../public/images/gold-crown.png"
import { useTranslation } from "react-i18next";

export const PrizeFund = ({prize_fund, tracks} : {prize_fund: number, tracks?: Track[]}) => {
    const { t } = useTranslation();
    const maxHeight = 280;
    
    const getColorForIndex = (index: number) => {
        const baseColors = [
            { bg: "bg-[#3B82F6]/10", border: "border-[#3B82F6]/30", text: "text-[#3B82F6]", },
            { bg: "bg-[#F97316]/10", border: "border-[#F97316]/30", text: "text-[#F97316]", },
            { bg: "bg-[#A855F7]/10", border: "border-[#A855F7]/30", text: "text-[#A855F7]", },
            { bg: "bg-[#10B981]/10", border: "border-[#10B981]/30", text: "text-[#10B981]", },
            { bg: "bg-[#EF4444]/10", border: "border-[#EF4444]/30", text: "text-[#EF4444]", },
            { bg: "bg-[#F59E0B]/10", border: "border-[#F59E0B]/30", text: "text-[#F59E0B]", }
        ];
        
        return baseColors[index % baseColors.length];
    };
    
    return (
        <div className="flex flex-col items-center w-full gap-y-10">        
            <h2 className="text-3xl font-bold text-white text-center mb-6">{t("hackathons.detail.prize_fund")}</h2>
            {tracks && tracks.length > 0 && (
                <div className="w-full max-w-4xl">
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-36 h-36 rounded-full bg-yellow-100/10 flex items-center justify-center mb-6">
                            <Image src={Crown} alt="" width={96} height={96} />
                        </div>
                        <h2 className="text-white text-3xl font-bold mb-2">{t("hackathons.detail.track_winners")}</h2>
                        <p className="text-white/70 text-lg">{t("hackathons.detail.track_prizes")}</p>
                    </div>
                    
                    <div className="flex flex-wrap justify-center items-end gap-8 mt-16">
                        {tracks && tracks.map((track, index) => {
                            if (!track.prize_fund) return null;
                            
                            const maxPrizeFund = Math.max(...tracks.filter(t => t.prize_fund !== null).map(t => t.prize_fund || 0));
                            const height = (track.prize_fund / maxPrizeFund) * maxHeight;
                            const colors = getColorForIndex(index);
                            
                            return (
                                <div key={track.name} className="flex flex-col items-center">
                                    <div 
                                        className={`w-48 md:w-60 border-2 ${colors.border} ${colors.bg} rounded-lg p-6 flex flex-col items-center justify-center min-h-[120px]`}
                                        style={{ height: `${height}px` }}
                                    >
                                        <div className="flex flex-col items-center">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className={`${colors.text} font-bold text-center`}>{track.name}</span>
                                            </div>
                                            <span className={`${colors.text} text-2xl md:text-3xl font-bold`}>
                                                ${track.prize_fund.toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
            <div className="flex items-center flex-col mb-12">
                <h1 className="text-white text-6xl font-bold">${prize_fund.toLocaleString()}</h1>
                <p className="text-white text-4xl font-medium">Total in prizes</p>
            </div>
        </div>
    );
}