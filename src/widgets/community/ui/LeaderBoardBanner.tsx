import { useGetTopPlayersByXp } from "@/shared/api/generated"
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

export const LeaderBoardBanner = () => {
    const { data, isLoading } = useGetTopPlayersByXp(3);
    const router = useRouter();
    const { t } = useTranslation();
    const maxHeight = 280;
    const baseColors = [
        // { bg: "bg-[#3B82F6]/10", border: "border-[#3B82F6]/30", button: "border-[#3B82F6]", hover: "bg-[#3B82F6]" },
        // { bg: "bg-[#F97316]/10", border: "border-[#F97316]/30", button: "border-[#F97316]", hover: "bg-[#F97316]" },
        // { bg: "bg-[#A855F7]/10", border: "border-[#A855F7]/30", button: "border-[#A855F7]", hover: "bg-[#A855F7]" },
        { bg: "bg-[#10B981]/10", border: "border-[#10B981]/30", button: "border-[#10B981]", hover: "bg-[#10B981]" },
        { bg: "bg-[#EF4444]/10", border: "border-[#EF4444]/30", button: "border-[#EF4444]", hover: "bg-[#EF4444]" },
        { bg: "bg-[#F59E0B]/10", border: "border-[#F59E0B]/30", button: "border-[#F59E0B]", hover: "bg-[#F59E0B]" }
    ];

    if (!data || isLoading) return <div>{t("community.leaderboard.loading")}</div>;

    data[1] = {...data[1], xp : 3000}

    const sortedUsers = [...data].sort((a, b) => a.xp - b.xp);

    const users = [sortedUsers[0], sortedUsers[2], sortedUsers[1]]


    return (
        <div className="flex flex-col items-center w-full">
            <div className="w-full flex flex-row items-center justify-between">
                <h1 className="text-white text-4xl font-bold leading-[100%] mb-6">{t("community.leaderboard.top_3")}</h1>
                <Link href="/community/leaderboard" className="text-white underline">
                    {t("community.leaderboard.view_all")}
                </Link>
            </div>
            <div className="flex justify-center items-end gap-8 mt-16">
                {users.map((user, index) => {
                    const maxPrizeFund = Math.max(...data.map(t => t.xp || 0));
                    const height = (user.xp / maxPrizeFund) * maxHeight;
                    const colors = baseColors[index];
                    return (
                        <div
                            onClick={() => router.push(`/user/${user.user_id}`)}
                            key={user.user_id}
                            style={{
                                height: `${height}px`
                            }} 
                            className={`w-full cursor-pointer sm:w-[calc(33%-1rem)] max-w-sm rounded-[20px] p-8 flex flex-col items-center border-[1px] min-h-[120px] ${colors.bg} ${colors.border}`}
                        >
                            <h3 className="text-xl font-bold mb-4 text-white">{user.username}</h3>
                            <p className="text-white/70 mb-8 flex-grow">{user.xp}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    )
}