import { Track } from "@/shared/api/generated";
import { Button } from "@/shared/ui";
import { useTranslation } from "react-i18next";

interface TracksProps {
    tracks: Track[];
}

export const Tracks = ({ tracks }: TracksProps) => {
    const { t } = useTranslation();

    const getColorForIndex = (index: number) => {
        const baseColors = [
            { bg: "bg-[#3B82F6]/10", border: "border-[#3B82F6]/30", button: "border-[#3B82F6]", hover: "bg-[#3B82F6]" },
            { bg: "bg-[#F97316]/10", border: "border-[#F97316]/30", button: "border-[#F97316]", hover: "bg-[#F97316]" },
            { bg: "bg-[#A855F7]/10", border: "border-[#A855F7]/30", button: "border-[#A855F7]", hover: "bg-[#A855F7]" },
            { bg: "bg-[#10B981]/10", border: "border-[#10B981]/30", button: "border-[#10B981]", hover: "bg-[#10B981]" },
            { bg: "bg-[#EF4444]/10", border: "border-[#EF4444]/30", button: "border-[#EF4444]", hover: "bg-[#EF4444]" },
            { bg: "bg-[#F59E0B]/10", border: "border-[#F59E0B]/30", button: "border-[#F59E0B]", hover: "bg-[#F59E0B]" }
        ];
        
        return baseColors[index % baseColors.length];
    };

    return (
        <div className="bg-[#5f5f5f]/10 border-[2px] border-[#5f5f5f]/40 rounded-[30px] p-8">
            <h2 className="text-3xl font-bold text-white text-center mb-10">{t("hackathons.detail.tracks")}</h2>
            <div className="flex flex-wrap justify-center gap-6 w-full">
                {tracks && tracks.map((track, index) => {
                    const colors = getColorForIndex(index);
                    return (
                        <div 
                            key={track.name} 
                            className={`w-full sm:w-[calc(33%-1rem)] max-w-sm rounded-[30px] smooth-corners-lg p-8 flex flex-col border-[1px] ${colors.bg} ${colors.border}`}
                        >
                            <h3 className="text-xl font-bold mb-4 text-white">{track.name}</h3>
                            <p className="text-white/70 mb-8 flex-grow">{track.info}</p>
                            {/* <Button 
                                className={`border-[3px] ${colors.button} hover:${colors.hover} hover:text-black transition-all duration-300 text-white rounded-xl smooth-corners-lg w-full h-[50px] text-center text-base tracking-tighter font-semibold`}
                            >
                                Apply for {track.name}
                            </Button> */}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}