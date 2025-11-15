"use client"
import { FriendRequest, useGetUserById } from "@/shared/api/generated"
import { useAcceptFriendRequest, useCancelFriendRequest } from "@/shared/api/generated/friend-requests";
import { Button } from "@/shared/ui";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

export const FriendRequests = ({requests}: {requests: FriendRequest[]}) => {
    const {mutateAsync: acceptMutation, isPending: acceptIsPending} = useAcceptFriendRequest()
    const {mutateAsync: rejectMutation, isPending: rejectIsPending} = useCancelFriendRequest()
    const router = useRouter()
    const { t } = useTranslation();

    return <div>
        <h3 className="text-xl font-semibold text-white mb-3">{t("user.friend_requests.title")}</h3>
        <div className="flex flex-col flex-1 gap-3">
            {requests && requests.length > 0 ? (
                requests.map((request, i) => {
                    const {data} = useGetUserById(request.sender_id);
                    return <div
                    key={request._id}
                    onClick={() => router.push(`/user/${request.sender_id}`)}
                    className="bg-[#5f5f5f]/10 border-2 cursor-pointer text-white border-[#5f5f5f]/40 rounded-lg p-3 flex items-center justify-between gap-x-3 w-full">
                        <p>{data?.username}</p>
                        <div className="flex flex-row gap-x-3" onClick={e => e.stopPropagation()}>
                            <Button onClick={() => acceptMutation({data: {request_id: request._id}}).then(() => location.reload())} disabled={acceptIsPending} className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded">
                                {t("user.friend_requests.accept")}
                            </Button>
                            <Button onClick={() => rejectMutation({data: {request_id: request._id}}).then(() => location.reload())} disabled={rejectIsPending} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded">
                                {t("user.friend_requests.decline")}
                            </Button>
                        </div>
                    </div>
                })
            ) : (
                <p className="text-white/50 italic">{t("user.friend_requests.no_requests")}</p>
            )}
        </div>
    </div>
}