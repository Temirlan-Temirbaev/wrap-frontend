"use client"

import { ParticipantStats } from "./ParticipantStats"
import { Team, User } from "@/shared/api/generated"

interface AllParticipantsProps {
    teams: Team[],
    participants: User[],
    winners?: User[]
}

export const AllParticipants = ({ teams, participants, winners }: AllParticipantsProps) => {
    
    return (
        <div className="flex flex-col gap-6" id="participate">
            <ParticipantStats winners={winners} teams={teams} members={participants} />
        </div>
    )
}