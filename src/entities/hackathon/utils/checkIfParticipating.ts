import { Team, User } from "@/shared/api/generated";

export const checkIfParticipating = (user_id: string, participants: User[], teams: Team[]) => {
    if (participants.some(participant => participant._id === user_id)) {
        return true
    }
    if (teams.some(team => team.members.some(member => member.user.user_id === user_id))) {
        return true
    }
    return false
}