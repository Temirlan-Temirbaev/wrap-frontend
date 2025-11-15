import { Submit } from "@/shared/api/generated";

export const checkIfSubmitted = (user_id: string | null, team_id: string | null, submits: Submit[]) => {
    if (team_id) {
        return submits.some(s => s.team_id === team_id)
    } else if (user_id) {
        return submits.some(s => s.user_id === user_id)
    }
    return false
}