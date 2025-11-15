"use client";
import { Friend } from "@/shared/api/generated"
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

interface FriendsListProps {
    friends: Friend[]
}
export const FriendsList = ({friends} : FriendsListProps) => {
    const router = useRouter()
    const { t } = useTranslation();
    
    return <div>
    <h3 className="text-xl font-semibold text-white mb-3">{t("user.friends.title")}</h3>
    <div className="flex flex-row flex-wrap flex-1 gap-3">
        {friends && friends.length > 0 ? (
            friends.map((friend, i) => (
                <div 
                onClick={() => router.push(`/user/${friend.user_id}`)}
                key={friend.user_id+i} 
                className="bg-[#5f5f5f]/10 border-2 cursor-pointer text-white border-[#5f5f5f]/40 rounded-lg p-3 flex items-center gap-x-3 w-full">
                    <img src={`https://ui-avatars.com/api/?name=${friend.username}`} className="w-10 h-10 rounded-full"/>
                    <h1 className="text-xl font-bold text-white">{friend.username}</h1>
                </div>
            ))
        ) : (
            <p className="text-white/50 italic">{t("user.friends.no_friends")}</p>
        )}
    </div>
</div>
}