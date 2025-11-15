"use client"

import { checkIfParticipating, checkIfSubmitted } from "@/entities/hackathon/utils"
import { AuthContext } from "@/entities/user/model"
import { useGetHackathonById } from "@/shared/api/generated/hackathon"
import { useGetTeamsByHackathonId, useRequestToJoinTeam, useLeaveTeam, useProcessJoinRequest, useRemoveTeamMember } from "@/shared/api/generated/team"
import { Button } from "@/shared/ui"
import { withLayout } from "@/shared/ui/layout"
import { useParams, useRouter, useSearchParams } from "next/navigation"
import { useContext, useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { ProcessJoinRequestBodyStatus, TeamJoinRequestStatus } from "@/shared/api/generated/model"
import { Submit } from "@/features/hackathon/ui/Submit"
import Image from "next/image"
import { TelegramLinkCatcherContext } from "@/shared/providers"
import { useTranslation } from "react-i18next"

const TeamsPage = () => {
  const params = useParams<{id: string, team_id?: string}>()
  const searchParams = useSearchParams();
  const {createLink} = useContext(TelegramLinkCatcherContext)
  const router = useRouter()
  const { data: teams, isLoading, refetch } = useGetTeamsByHackathonId(params.id)
  const { data: hackathon, isLoading: isHackathonLoading } = useGetHackathonById(params.id)
  const { user } = useContext(AuthContext)
  const { t } = useTranslation()
  const [joiningTeamId, setJoiningTeamId] = useState<string | null>(null)
  const [leavingTeam, setLeavingTeam] = useState(false)
  const [expandedTeamId, setExpandedTeamId] = useState<string | null>(null)
  const [processingRequestId, setProcessingRequestId] = useState<string | null>(null)
  const [processedRequests, setProcessedRequests] = useState<Record<string, ProcessJoinRequestBodyStatus>>({})
  const [removingMemberId, setRemovingMemberId] = useState<string | null>(null)
  const [removedMembers, setRemovedMembers] = useState<string[]>([])

  useEffect(() => {
    const team_id = searchParams.get("team_id");
    if (team_id) {
      const element = document.getElementById(team_id)
      element?.scrollIntoView({ behavior: "smooth" })
      
      setExpandedTeamId(team_id)
    }
  }, [searchParams, teams])

  const joinTeamMutation = useRequestToJoinTeam({
    mutation: {
      onSuccess: () => {
        setJoiningTeamId(null)
        refetch()
      },
      onError: (error) => {
        setJoiningTeamId(null)
        console.error("Join request failed:", error)
      }
    }
  })

  const leaveTeamMutation = useLeaveTeam({
    mutation: {
      onSuccess: () => {
        setLeavingTeam(false)
        refetch()
      },
      onError: (error) => {
        setLeavingTeam(false)
        console.error("Leave team failed:", error)
      }
    }
  })

  const processJoinRequestMutation = useProcessJoinRequest({
    mutation: {
      onSuccess: () => {
        setProcessingRequestId(null)
        refetch()
      },
      onError: (error) => {
        setProcessingRequestId(null)
        setProcessedRequests(prev => {
          const newState = {...prev}
          if (processingRequestId) {
            delete newState[processingRequestId]
          }
          return newState
        })
        console.error("Process join request failed:", error)
      }
    }
  })

  const removeTeamMemberMutation = useRemoveTeamMember({
    mutation: {
      onSuccess: () => {
        setRemovingMemberId(null)
        refetch()
      },
      onError: (error) => {
        setRemovingMemberId(null)
        setRemovedMembers(prev => prev.filter(id => id !== removingMemberId))
        console.error("Remove team member failed:", error)
      }
    }
  })

  const handleJoinRequest = (teamId: string) => {
    setJoiningTeamId(teamId)
    joinTeamMutation.mutate({ id: teamId })
  }

  const handleLeaveTeam = (teamId: string) => {
    setLeavingTeam(true)
    leaveTeamMutation.mutate({ id: teamId })
  }

  const handleProcessJoinRequest = (teamId: string, requestId: string, status: ProcessJoinRequestBodyStatus) => {
    setProcessingRequestId(requestId)
    setProcessedRequests(prev => ({
      ...prev,
      [requestId]: status
    }))
    
    processJoinRequestMutation.mutate({ 
      id: teamId, 
      requestId: requestId, 
      data: { status } 
    })
  }

  const handleRemoveMember = (teamId: string, memberId: string) => {
    setRemovingMemberId(memberId)
    setRemovedMembers(prev => [...prev, memberId])
    
    removeTeamMemberMutation.mutate({ 
      id: teamId, 
      memberId: memberId
    })
  }

  const toggleExpandTeam = (teamId: string) => {
    if (expandedTeamId === teamId) {
      setExpandedTeamId(null)
    } else {
      setExpandedTeamId(teamId)
    }
  }

  const userTeam = useMemo(() => {
    if (!user?.user_id || !teams) return null
    return teams.find(team => 
      team.members?.some(member => member.user?.user_id === user.user_id)
    )
  }, [teams, user])

  const isTeamLeader = useMemo(() => {
    if (!userTeam || !user?.user_id) return false
    return userTeam.members?.some(member => 
      member.user?.user_id === user.user_id && member.role === 'leader'
    )
  }, [userTeam, user])

  const pendingJoinRequests = useMemo(() => {
    if (!userTeam || !isTeamLeader) return []
    
    return userTeam.join_requests?.filter(request => 
      request.status === TeamJoinRequestStatus.pending && 
      !processedRequests[request._id]
    ) || []
  }, [userTeam, isTeamLeader, processedRequests])

  const filteredTeamMembers = useMemo(() => {
    if (!userTeam?.members) return []
    return userTeam.members.filter(member => 
      !removedMembers.includes(member._id) && 
      member.user?.user_id !== user?.user_id
    )
  }, [userTeam, removedMembers, user])

  const isParticipating = user?.user_id 
    ? checkIfParticipating(
        user.user_id, 
        hackathon?.participants || [], 
        hackathon?.teams || []
      )
    : false

  if (isLoading || isHackathonLoading || !hackathon) {
    return <div className="py-8 text-center text-gray-400">{t("hackathons.list.loading")}</div>
  }

  const otherTeams = teams?.filter(team => team._id !== userTeam?._id) || []

  const renderSkills = (userSkills: unknown) => {
    if (Array.isArray(userSkills) && userSkills.length > 0) {
      return userSkills.slice(0, 5).join(", ");
    }
    return t("hackathons.teams.no_skills");
  }

  const handleShare = () => {
    if (!userTeam) return;
    createLink(`hackathons-${params.id}-teams--team_id=${userTeam._id}`, `Join to my team ${userTeam.name}`)
  }

  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">{t("hackathons.teams.title")}</h1>
        {!isParticipating && (hackathon?.winners?.length === 0 || !hackathon.winners) && (
          <Button
            onClick={() => router.push(`/hackathons/${params.id}/teams/create`)}
            className="bg-[#99FFBB] hover:bg-[#7ADDA0] text-black px-6 py-3 rounded-xl transition-all"
          >
            {t("hackathons.teams.create_team")}
          </Button>
        )}
        {isParticipating && userTeam && !checkIfSubmitted(null, userTeam?._id || null, hackathon.submits || []) && (
          <Submit team_id={userTeam._id || ""} hackathon_id={params.id}/>
        )}
      </div>
      {userTeam && (
        <div className="bg-[#5f5f5f]/10 border-[#5f5f5f]/40 border-[2px] rounded-xl p-6 mb-6">
          <h2 className="text-2xl font-bold text-white mb-4">{t("hackathons.teams.your_team")}</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t("hackathons.teams.team_name")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t("hackathons.teams.description")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t("hackathons.teams.members")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t("hackathons.teams.actions")}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr id={userTeam._id || ""} className="hover:bg-[#2A2A2A]/50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-semibold">
                    {userTeam.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-300">
                    {userTeam.description || t("hackathons.teams.no_description")}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                    <div className="flex items-center">
                      <span>{userTeam.members?.length || 0} members</span>
                      <Button 
                        onClick={() => toggleExpandTeam(userTeam._id || "")}
                        className="ml-2 bg-transparent hover:bg-[#3A3A3A] text-gray-300 px-2 py-1 rounded-lg text-xs"
                      >
                        {expandedTeamId === userTeam._id ? "Hide" : "Show"}
                      </Button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm flex gap-x-5">
                    <Button
                      onClick={() => userTeam._id && handleLeaveTeam(userTeam._id)}
                      disabled={leavingTeam}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed max-h-[50px]"
                    >
                      {leavingTeam ? "Leaving..." : "Leave Team"}
                    </Button>
                    {isTeamLeader && (
                      <>
                        <Button 
                          onClick={handleShare}
                          className="ml-2 bg-transparent hover:bg-[#2A2A2A] text-white px-3 py-2 rounded-lg transition-all flex items-center"
                        >
                          <Image src="/icons/share.svg" alt="Share" width={24} height={24} />
                          {t("hackathons.teams.share")}
                        </Button>
                      </>
                    )}
                    {!isTeamLeader && (
                      <Button
                        onClick={() => handleLeaveTeam(userTeam._id || "")}
                        disabled={leavingTeam}
                        className="ml-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg transition-all disabled:opacity-50"
                      >
                        {t("hackathons.teams.leave")}
                      </Button>
                    )}
                  </td>
                </tr>
                {expandedTeamId === userTeam._id && userTeam.members && userTeam.members.length > 0 && (
                  <tr key={userTeam._id + "-members"}>
                    <td colSpan={4} className="px-6 py-4 bg-[#5f5f5f]/30">
                      <div className="p-4 rounded-lg">
                        <h4 className="text-white font-medium mb-3">{t("hackathons.teams.members")}</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                          {userTeam.members && userTeam.members?.map(member => (
                            <div key={member._id} className="bg-[#2A2A2A] p-4 rounded-xl">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <div className="font-medium text-white">{member.user?.username}</div>
                                  <div className="text-sm text-gray-400">
                                    {member.role === 'leader' ? t("hackathons.teams.leader") : t("hackathons.teams.member")}
                                  </div>
                                </div>
                                {isTeamLeader && member.user?.user_id !== user?.user_id && (
                                  <Button
                                    onClick={() => handleRemoveMember(userTeam._id || "", member._id)}
                                    disabled={removedMembers.includes(member._id)}
                                    className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 text-xs rounded transition-all disabled:opacity-50"
                                  >
                                    {t("hackathons.teams.remove")}
                                  </Button>
                                )}
                              </div>
                              <div className="text-sm text-gray-300 mt-2">
                                <div className="mb-1 text-gray-400">{t("hackathons.teams.skills")}:</div>
                                <div>{renderSkills(member.user?.skills) || t("hackathons.teams.no_skills")}</div>
                              </div>
                              <div className="mt-3">
                                <Link 
                                  href={`/profile/${member.user?.user_id}`}
                                  className="text-[#99FFBB] hover:text-[#7ADDA0] text-sm"
                                >
                                  {t("hackathons.teams.view_profile")}
                                </Link>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {isTeamLeader && (pendingJoinRequests.length > 0 || Object.keys(processedRequests).length > 0) && (
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-white mb-4">{t("hackathons.teams.pending_requests")}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pendingJoinRequests && pendingJoinRequests.map(request => (
                  <div key={request._id} className="bg-[#2A2A2A] p-4 rounded-xl">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-white">{request.user?.username}</div>
                        <div className="text-sm text-gray-300 mt-2">
                          <div className="mb-1 text-gray-400">{t("hackathons.teams.skills")}:</div>
                          <div>{renderSkills(request.user?.skills) || t("hackathons.teams.no_skills")}</div>
                        </div>
                        <div className="mt-3">
                          <Link 
                            href={`/profile/${request.user?.user_id}`}
                            className="text-[#99FFBB] hover:text-[#7ADDA0] text-sm"
                          >
                            {t("hackathons.teams.view_profile")}
                          </Link>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button
                          onClick={() => handleProcessJoinRequest(userTeam._id || "", request._id, ProcessJoinRequestBodyStatus.approved)}
                          disabled={processingRequestId === request._id}
                          className="bg-[#99FFBB] hover:bg-[#7ADDA0] text-black px-3 py-1 text-sm rounded-lg transition-all disabled:opacity-50"
                        >
                          {t("hackathons.teams.approve")}
                        </Button>
                        <Button
                          onClick={() => handleProcessJoinRequest(userTeam._id || "", request._id, ProcessJoinRequestBodyStatus.rejected)}
                          disabled={processingRequestId === request._id}
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 text-sm rounded-lg transition-all disabled:opacity-50"
                        >
                          {t("hackathons.teams.decline")}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isTeamLeader && pendingJoinRequests.length === 0 && (
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-white mb-4">{t("hackathons.teams.pending_requests")}</h3>
              <div className="text-gray-400 text-center py-4">{t("hackathons.teams.no_pending")}</div>
            </div>
          )}
        </div>
      )}
      
      {otherTeams.length > 0 ? (
        <div className="bg-[#5f5f5f]/10 border-[#5f5f5f]/40 border-[2px] rounded-xl p-6">
          <h2 className="text-2xl font-bold text-white mb-4">{t("hackathons.teams.other_teams")}</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t("hackathons.teams.team_name")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t("hackathons.teams.description")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t("hackathons.teams.members")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t("hackathons.teams.actions")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {otherTeams.map(team => [
                  <tr 
                    key={team._id}
                    id={team._id || ""} 
                    className={`hover:bg-[#2A2A2A]/50 ${expandedTeamId === team._id ? 'bg-[#2A2A2A]/30' : ''}`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-semibold">
                      {team.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-300">
                      {team.description || t("hackathons.teams.no_description")}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                      {team.members?.length || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm flex items-center">
                      <Button
                        onClick={() => toggleExpandTeam(team._id || "")}
                        className="bg-transparent hover:bg-[#2A2A2A] text-white px-3 py-2 rounded-lg transition-all"
                      >
                        {expandedTeamId === team._id ? t("hackathons.teams.collapse") : t("hackathons.teams.expand")}
                      </Button>
                      {isParticipating && !userTeam && (
                        <Button
                          onClick={() => handleJoinRequest(team._id || "")}
                          disabled={joiningTeamId === team._id}
                          className="ml-2 bg-[#99FFBB] hover:bg-[#7ADDA0] text-black px-3 py-2 rounded-lg transition-all disabled:opacity-50"
                        >
                          {joiningTeamId === team._id ? t("hackathons.teams.joining") : t("hackathons.teams.join")}
                        </Button>
                      )}
                    </td>
                  </tr>,
                  expandedTeamId === team._id && (
                    <tr key={`${team._id}-expanded`}>
                      <td colSpan={4} className="px-6 py-4 bg-[#5f5f5f]/30">
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                          {team.members && team.members.map((member, idx) => (
                            <div key={idx} className="bg-[#2A2A2A] p-4 rounded-xl">
                              <div className="flex justify-between">
                                <div>
                                  <div className="font-medium text-white">{member.user?.username}</div>
                                  <div className="text-sm text-gray-400">
                                    {member.role === 'leader' ? t("hackathons.teams.leader") : t("hackathons.teams.member")}
                                  </div>
                                </div>
                              </div>
                              <div className="text-sm text-gray-300 mt-2">
                                <div className="mb-1 text-gray-400">{t("hackathons.teams.skills")}:</div>
                                <div>{renderSkills(member.user?.skills)}</div>
                              </div>
                              <div className="mt-3">
                                <Link 
                                  href={`/profile/${member.user?.user_id}`}
                                  className="text-[#99FFBB] hover:text-[#7ADDA0] text-sm"
                                >
                                  {t("hackathons.teams.view_profile")}
                                </Link>
                              </div>
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )
                ].filter(Boolean))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-[#5f5f5f]/10 border-[#5f5f5f]/40 border-[2px] rounded-xl p-6 text-center py-10">
          <h2 className="text-2xl font-bold text-white mb-4">{t("hackathons.teams.other_teams")}</h2>
          <p className="text-gray-400">{t("hackathons.teams.no_teams")}</p>
        </div>
      )}
    </div>
  )
}

export default withLayout(TeamsPage)
