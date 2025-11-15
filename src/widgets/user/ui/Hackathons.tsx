import { UserHackathon } from "@/shared/api/generated"
import { useTranslation } from "react-i18next";

interface HackathonsProps {
    hackathons: UserHackathon[]
}

export const Hackathons = ({hackathons}: HackathonsProps) => {
    const { t } = useTranslation();
    
    return (
        <div className="w-full mt-6">
            <h2 className="text-2xl font-bold text-white mb-4">{t("user.hackathons.title")}</h2>
            {hackathons.length === 0 ? (
                <p className="text-white/60">{t("user.hackathons.no_hackathons")}</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {hackathons && hackathons.map((hackathon) => (
                        <div 
                            key={hackathon._id}
                            className="bg-[#5F5F5F]/10 rounded-[20px] overflow-hidden border-[1px] border-[#5F5F5F]/50"
                        >
                            <img 
                                src={`${process.env.NEXT_PUBLIC_STATIC_URL}${hackathon.card_image}`} 
                                alt={hackathon.name}
                                className="w-full h-[140px] object-cover"
                            />
                            <div className="p-4">
                                <h3 className="text-lg font-semibold text-white">{hackathon.name}</h3>
                                {hackathon.is_winner && (
                                    <div className="mt-2 inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 text-black text-sm px-3 py-1 rounded-full font-medium">
                                        {t("user.hackathons.winner")} 🏆
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}