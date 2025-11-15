import { useRemoveFriend } from "@/shared/api/generated";
import { useCancelFriendRequest } from "@/shared/api/generated/friend-requests";
import { TelegramLinkCatcherContext } from "@/shared/providers"
import { Button } from "@/shared/ui"
import { useContext } from "react"
import { useTranslation } from "react-i18next";

interface ProfileHeaderProps {
    username: string
    id: string;
    isMe: boolean;
    setIsEditModalOpen: (open: boolean) => void;
    age? : number;
    full_name?: string;
    setFriendRequestModal: (open: boolean) => void;
    isInSendedFriendRequests: boolean;
    requestId?: string;
    isFriend: boolean;
}

export const ProfileHeader = ({username, id, isMe, setIsEditModalOpen, age, full_name, setFriendRequestModal, isInSendedFriendRequests, requestId, isFriend}: ProfileHeaderProps) => {
    const {mutateAsync: cancelFriendRequest} = useCancelFriendRequest()
    const {mutateAsync: removeFriend} = useRemoveFriend()
    const {createLink} = useContext(TelegramLinkCatcherContext)
    const { t } = useTranslation();
    
    return <div className="flex items-center justify-between">
    <div className="flex items-center gap-x-4">
        <img src={`https://ui-avatars.com/api/?name=${username}`} className="w-20 h-20 rounded-full"/>
        <div className="flex flex-col">
                <h1 className="text-3xl font-bold text-white">{username}</h1>
            <h3 className="text-white/70">{full_name && full_name || t("user.profile.no_fullname")}, <span className="text-white/40">{age && `${age} ${t("user.profile.years")}` || t("user.profile.no_age")}</span></h3>
        </div>
    </div>
    <div className="flex flex-row gap-x-3">
        <Button 
            className="border-2 border-[#5f5f5f]/40 text-white bg-[#5f5f5f]/10 rounded-lg py-2 px-4"
            onClick={() => createLink(`user-${id}`, `https://t.me/${username}`)}>
            {t("user.profile.share")}
        </Button>
        {!isMe && !isInSendedFriendRequests && !isFriend && (
            <Button 
                onClick={() => setFriendRequestModal(true)}
                className="border-2 border-[#5f5f5f]/40 text-white bg-[#5f5f5f]/10 rounded-lg py-2 px-4"
                >
                {t("user.profile.add_friend")}
            </Button>
        )}
        {isFriend && (
            <Button
                onClick={() => {
                    removeFriend({data : {friend_id: id}}).then(() => location.reload())
                }}
                className="border-2 border-[#5f5f5f]/40 text-white bg-[#5f5f5f]/10 rounded-lg py-2 px-4"
                >
                {t("user.profile.remove_friend")}
            </Button>
        )}
        {isInSendedFriendRequests && (
            <Button
                onClick={() => {
                    cancelFriendRequest({data : {request_id: requestId}}).then(() => location.reload())
                    // location.reload()
                }}
                className="border-2 border-[#5f5f5f]/40 text-white bg-[#5f5f5f]/10 rounded-lg py-2 px-4"
                >
                {t("user.profile.cancel_request")}
            </Button>
        )}
        {isMe && (
            <Button 
                className="border-2 border-[#5f5f5f]/40 text-white bg-[#5f5f5f]/10 rounded-lg py-2 px-4"
                onClick={() => setIsEditModalOpen(true)}>
                {t("user.profile.edit")}
            </Button>
        )}
    </div>
</div>
}