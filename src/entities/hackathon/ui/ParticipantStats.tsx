"use client"

import { Team, User } from "@/shared/api/generated"
import { Button } from "@/shared/ui"
import { useParams, useRouter } from "next/navigation"
import SoloIcon  from "@/../public/images/solo-icon.png"
import TeamIcon from "@/../public/images/team-icon.png"
import Image from "next/image"
import { useTranslation } from "react-i18next"

interface ParticipantStatsProps {
  teams: Team[],
  members: User[],
  winners?: User[]
}

export const ParticipantStats = ({ teams, members, winners }: ParticipantStatsProps) => {
  const router = useRouter()
  const params = useParams<{id: string}>()
  const { t } = useTranslation()
  
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-[54px] text-center font-bold text-white">{t("hackathons.detail.participants")}</h2>
      <div className="flex gap-8">
        <div className="bg-[#5f5f5f]/10 border-2 border-[#5f5f5f]/40 p-6 rounded-[20px] flex gap-3 w-1/2">
          <Image src={SoloIcon} alt="solo-icon" width={220} height={220}/>
          <div className="flex flex-col gap-3">
          <span className="text-white font-semibold text-3xl">{t("hackathons.detail.total_participants")}</span>
          <span className="text-3xl font-bold text-white">{members.length}</span>
          <Button
          onClick={() => router.push(`/hackathons/${params.id}/participants`)}
          className="border-white/10 border-[3px] text-white px-6 py-3 rounded-xl transition-all"
        >
          {winners && winners.length !== 0 ? t("hackathons.detail.view_participants") : t("hackathons.detail.register_solo")}
        </Button>
          </div>
        </div>
        <div className="bg-[#5f5f5f]/10 border-2 border-[#5f5f5f]/40 p-6 rounded-[20px] flex gap-3 w-1/2">
          <Image src={TeamIcon} alt="team-icon" width={220} height={220}/>
          <div className="flex flex-col gap-3">

          <span className="text-white font-semibold text-3xl">{t("hackathons.detail.total_teams")}</span>
          <span className="text-3xl font-bold text-white">{teams.length}</span>
          <Button
          onClick={() => router.push(`/hackathons/${params.id}/teams`)}
          className="border-white/10 border-[3px] text-white px-6 py-3 rounded-xl transition-all"
        >
          {winners && winners.length !== 0 ? t("hackathons.detail.view_teams") : t("hackathons.detail.register_team")}
          </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
