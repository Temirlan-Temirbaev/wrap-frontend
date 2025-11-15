"use client"

import { checkIfParticipating, checkIfSubmitted } from "@/entities/hackathon/utils"
import { AuthContext } from "@/entities/user/model"
import { useGetHackathonById, useRegisterSoloForHackathon } from "@/shared/api/generated/hackathon"
import { Button } from "@/shared/ui"
import { withLayout } from "@/shared/ui/layout"
import { useParams } from "next/navigation"
import { useContext, useState } from "react"
import Link from "next/link"
import { Submit } from "@/features/hackathon/ui/Submit"
import { useTranslation } from "react-i18next"

const ParticipantsPage = () => {
  const params = useParams<{id: string}>()
  const [isRegistering, setIsRegistering] = useState(false)
  const { t } = useTranslation()
  
  const { data: hackathon, isLoading } = useGetHackathonById(params.id)
  const { user } = useContext(AuthContext)

  const registerMutation = useRegisterSoloForHackathon({
    mutation: {
      onSuccess: () => {
        setIsRegistering(false)
      },
      onError: (error) => {
        setIsRegistering(false)
        console.error("Registration failed:", error)
      }
    }
  })

  const handleRegister = () => {
    setIsRegistering(true)
    registerMutation.mutate({ id: params.id })
  }

  if (isLoading || !hackathon) {
    return <div>{t("hackathons.list.loading")}</div>
  }

  const isParticipating = user?.user_id 
    ? checkIfParticipating(
        user.user_id, 
        hackathon.participants || [], 
        hackathon.teams || []
      )
    : false

  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">{t("hackathons.participants.title")}</h1>
        <div className="flex gap-4">
          {!isParticipating && (hackathon?.winners?.length === 0 || !hackathon.winners) &&(
            <Button
              onClick={handleRegister}
              disabled={isRegistering}
              className="bg-[#99FFBB] hover:bg-[#7ADDA0] text-black px-6 py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isRegistering ? t("hackathons.participants.registering") : t("hackathons.participants.register")}
            </Button>
          )}
          {isParticipating && !checkIfSubmitted(user?.user_id || null, null, hackathon.submits || []) && (
            <Submit team_id={null} hackathon_id={params.id}/>
          )}
        </div>
      </div>
      
      <div className="bg-[#5f5f5f]/10 border-[2px] border-[#5f5f5f]/40 rounded-xl p-6">
        {hackathon.participants.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            {t("hackathons.participants.no_participants")}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t("hackathons.participants.username")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t("hackathons.participants.skills")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t("hackathons.participants.xp")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {t("hackathons.participants.profile")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {hackathon.participants && hackathon.participants.map((participant, index) => (
                  <tr key={index} className="hover:bg-[#5f5f5f]/20">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                      {participant.username}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                      {participant.skills?.slice(0, 5).join(", ") || t("hackathons.participants.no_skills")}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                      {participant.xp || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <Link href={`/user/${participant.user_id}`}>
                        <Button className="bg-[#99FFBB] hover:bg-[#7ADDA0] text-black px-4 py-2 rounded-lg transition-all">
                          {t("hackathons.participants.view_profile")}
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default withLayout(ParticipantsPage)
