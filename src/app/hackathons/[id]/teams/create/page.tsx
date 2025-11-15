"use client"

import { useRegisterTeamForHackathon } from "@/shared/api/generated/hackathon"
import { useCreateTeam } from "@/shared/api/generated/team"
import { Button } from "@/shared/ui"
import { withLayout } from "@/shared/ui/layout"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"

const CreateTeamPage = () => {
  const params = useParams<{id: string}>()
  const router = useRouter()
  const [teamName, setTeamName] = useState("")
  const [isCreating, setIsCreating] = useState(false)
  const [error, setError] = useState("")
  const { t } = useTranslation()
  
  const createTeamMutation = useCreateTeam({
    mutation: {
      onSuccess: (data) => {
        if (data?._id) {
          registerTeamMutation.mutate({ 
            id: params.id,
            teamId: data._id
          })
        }
      },
      onError: (error) => {
        setIsCreating(false)
        setError(t("hackathons.teams.creation_error"))
        console.error("Team creation failed:", error)
      }
    }
  })

  const registerTeamMutation = useRegisterTeamForHackathon({
    mutation: {
      onSuccess: () => {
        setIsCreating(false)
        router.push(`/hackathons/${params.id}/teams`)
      },
      onError: (error) => {
        setIsCreating(false)
        setError(t("hackathons.teams.registration_error"))
        console.error("Team registration failed:", error)
      }
    }
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!teamName.trim()) {
      setError(t("hackathons.teams.name_required"))
      return
    }
    
    setIsCreating(true)
    setError("")
    
    createTeamMutation.mutate({data: {name: teamName, hackathon_id: params.id}})
  }

  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="flex items-center">
        <Button
          onClick={() => router.back()}
          className="mr-4 bg-transparent hover:bg-[#2A2A2A] text-white px-3 py-2 rounded-lg transition-all"
        >
          ← {t("common.back")}
        </Button>
        <h1 className="text-3xl font-bold text-white">{t("hackathons.teams.create_team")}</h1>
      </div>
      
      <div className="bg-[#5f5f5f]/10 border-[#5f5f5f]/40 border-[2px] rounded-xl p-6 max-w-md">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="teamName" className="text-gray-300">{t("hackathons.teams.team_name")}</label>
            <input
              id="teamName"
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              className="bg-[#2A2A2A] text-white px-4 py-3 rounded-lg border border-[#3A3A3A] focus:border-[#99FFBB] outline-none"
              placeholder={t("hackathons.teams.team_name_placeholder")}
            />
          </div>
          {error && (
            <div className="text-red-400 text-sm">{error}</div>
          )}
          
          <Button
            type="submit"
            disabled={isCreating}
            className="bg-[#99FFBB] hover:bg-[#7ADDA0] text-black px-6 py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {isCreating ? t("hackathons.teams.creating") : t("hackathons.teams.create_team")}
          </Button>
        </form>
      </div>
    </div>
  )
}

export default withLayout(CreateTeamPage)
