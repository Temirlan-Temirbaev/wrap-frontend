"use client"

import { withLayout } from "@/shared/ui/layout"
import { useParams } from "next/navigation";
import { useAddSkill, useGetUserById, useRemoveSkill, useSetPrimaryAuth } from "@/shared/api/generated";
import { useContext, useState, FormEvent } from "react";
import { AuthContext } from "@/entities/user/model";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import apiInstance from "@/shared/api/instance";
import { ProfileEditModal, Statistics, Description, Skills, ProfileHeader, FriendsList, SendFriendRequestModal, FriendRequests, Certificates, Hackathons } from "@/widgets/user/ui";
import { useGetReceivedFriendRequests, useGetSendedFriendRequests, useSendFriendRequest } from "@/shared/api/generated/friend-requests";
import { useTranslation } from "react-i18next";

interface Level {
    name : string;
    xp: number;
    img: string;
}

const UserPage = () => {
    const {id} = useParams<{id: string}>();
    const queryClient = useQueryClient();
    const {data, isLoading, refetch} = useGetUserById(id, {query: {queryKey: [`/user/user-id/${id}`]}});
    const {data: levels} = useQuery({
        queryKey: ["getLevels"],
        queryFn: () => {
            return apiInstance<Level[]>({
                url: "/get-levels",
                method: "GET"
            }).then((r) => r)
        }
    })
    const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
    const [isFriendRequestModalOpen, setIsFriendRequestModalOpen] = useState<boolean>(false);
    const [newSkill, setNewSkill] = useState<string>("");
    const { t } = useTranslation();
    
    const userQueryKey = [`/user/user-id/${id}`];

    const addSkillMutation = useAddSkill({
        mutation: {
            onMutate: async (newData) => {
                await queryClient.cancelQueries({ queryKey: userQueryKey });
                const previousData = queryClient.getQueryData(userQueryKey);
                if (data) {
                    const skillToAdd = typeof newData.data === 'object' && newData.data !== null 
                        ? (newData.data as { skill: string }).skill 
                        : '';
                    const optimisticData = {
                        ...data,
                        skills: [...data.skills, skillToAdd]
                    };
                    queryClient.setQueryData(userQueryKey, optimisticData);
                }
                return { previousData };
            },
            onError: (err, newData, context) => {
                if (context?.previousData) {
                    queryClient.setQueryData(userQueryKey, context.previousData);
                }
            },
            onSettled: () => {
                refetch();
                setNewSkill("");
            }
        }
    });
    
    const removeSkillMutation = useRemoveSkill({
        mutation: {
            onMutate: async (newData) => {
                await queryClient.cancelQueries({ queryKey: userQueryKey });
                const previousData = queryClient.getQueryData(userQueryKey);
                if (data) {
                    const skillToRemove = typeof newData.data === 'object' && newData.data !== null 
                        ? (newData.data as { skill: string }).skill 
                        : '';
                    const optimisticData = {
                        ...data,
                        skills: data.skills.filter(skill => skill !== skillToRemove)
                    };
                    queryClient.setQueryData(userQueryKey, optimisticData);
                }
                
                return { previousData };
            },
            onError: (err, newData, context) => {
                if (context?.previousData) {
                    queryClient.setQueryData(userQueryKey, context.previousData);
                }
            },
            onSettled: () => {
                refetch();
            }
        }
    });

    const sendFriendRequest = useSendFriendRequest({mutation: {
        onSettled: () => {
            setIsFriendRequestModalOpen(false);
            // location.reload();
        }
    }})

    const {data: sendedRequests} = useGetSendedFriendRequests()

    const {data: receivedRequests} = useGetReceivedFriendRequests()

    const primaryAuthMutation = useSetPrimaryAuth({
        mutation: {
            onSettled: () => {
                setIsEditModalOpen(false);
                location.reload();
            }
        }
    });
    
    const {user} = useContext(AuthContext); 
    const isMe = user?.user_id === id;

    if (isLoading || !data || !levels) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="animate-pulse text-xl">{t("user.loading")}</div>
            </div>
        );
    }
    const currentLevelIndex: number = levels?.findIndex((level, index) => { 
        const nextLevel = levels[index + 1];
        return data.xp >= level.xp && (!nextLevel || data.xp < nextLevel.xp);
    }) || 0;
    const handleAddSkill = (e: FormEvent) => {
        e.preventDefault();
        if (newSkill.trim() && !data.skills.includes(newSkill.trim())) {
            addSkillMutation.mutate({data: {skill: newSkill.trim()}});
        }
    };
    const handleRemoveSkill = (skill: string) => {
        removeSkillMutation.mutate({data: {skill}});
    };
    const handleProfileSubmit = (formData: {
        full_name: string;
        age: string;
        auth_platform_source: string;
        auth_platform_interests: string;
    }) => {
        const age = formData.age ? parseInt(formData.age, 10) : undefined;
        primaryAuthMutation.mutate({
            data: {
                full_name: formData.full_name,
                age: age,
                auth_platform_source: formData.auth_platform_source,
                auth_platform_interests: formData.auth_platform_interests
            }
        });
    };    

    const handleFriendRequestSubmit = (formData: {
        message: string;
    }) => {
        sendFriendRequest.mutate({
            data: {
                message: formData.message,
                receiver_id: data.user_id
            }
        })
    }

    const isInSendedFriendRequests = sendedRequests?.some(request => request.receiver_id === id)
    const isFriend = !isMe && user?.friends?.some(friend => friend.user_id === id)

    return (
        <div className="p-6 flex justify-between items-start gap-x-10">
            <div className="w-2/3 flex flex-col gap-y-6 flex-1">
                <ProfileHeader
                isFriend={isFriend || false}
                setFriendRequestModal={setIsFriendRequestModalOpen}
                setIsEditModalOpen={setIsEditModalOpen}
                age={data.age || undefined}
                full_name={data.full_name || undefined}
                isMe={isMe}
                username={data.username} 
                isInSendedFriendRequests={isInSendedFriendRequests || false}
                requestId={sendedRequests?.find(request => request.receiver_id === id)?._id || undefined}
                id={data.user_id} />
                <Description 
                    description={data.description} 
                    isMe={isMe} 
                    userId={data.user_id}
                />
                {data.hackathons && <Hackathons hackathons={data.hackathons}/>}
                {data.certificates && <Certificates certificates={data.certificates}/>}
            </div>
            <div className="w-1/3 flex flex-col gap-y-6">
                <Statistics 
                    xp={data.xp}
                    coins={data.coins}
                    nextLevel={levels[currentLevelIndex + 1]}
                    level={levels[currentLevelIndex]}
                />
                <Skills 
                skills={data.skills} 
                isMe={isMe}
                handleRemoveSkill={handleRemoveSkill}
                handleAddSkill={handleAddSkill}
                newSkill={newSkill}
                setNewSkill={setNewSkill}
                addSkillMutation={addSkillMutation}
                 />
                <FriendsList friends={data.friends}/>
                {receivedRequests && <FriendRequests requests={receivedRequests}/>}
            </div>
            <ProfileEditModal 
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                onSubmit={handleProfileSubmit}
                isPending={primaryAuthMutation.isPending}
                initialData={{
                    full_name: data.full_name || undefined,
                    age: data.age || undefined,
                    auth_platform_source: data.auth_platform_source || undefined,
                    auth_platform_interests: data.auth_platform_interests || undefined
                }}
            />
            <SendFriendRequestModal 
                isOpen={isFriendRequestModalOpen}
                onClose={() => setIsFriendRequestModalOpen(false)}
                onSubmit={handleFriendRequestSubmit}
                isPending={sendFriendRequest.isPending}
            />
        </div>
    );
}

export default withLayout(UserPage);