import { Button } from "@/shared/ui";
import { FormEvent } from "react";
import { useTranslation } from "react-i18next";

interface SkillProps {
    skills: string[];
    isMe: boolean;
    handleRemoveSkill: (skill: string) => void;
    handleAddSkill: (e: FormEvent) => void;
    newSkill: string;
    setNewSkill: (skill: string) => void;
    addSkillMutation: any;
}

export const Skills = ({skills, isMe, handleRemoveSkill, handleAddSkill, newSkill, setNewSkill, addSkillMutation}: SkillProps) => {
    const { t } = useTranslation();
    
    return <div>
        <h3 className="text-xl font-semibold text-white mb-3">{t("user.skills.title")}</h3>
        <div className="flex flex-row flex-wrap flex-1 gap-3">
            {skills && skills.length > 0 && skills.map((skill, i) => (
                <div 
                    key={skill+i} 
                    className={`bg-[#5f5f5f]/10 border-2 text-white border-[#5f5f5f]/40 rounded-lg p-2 relative ${isMe ? 'cursor-pointer hover:bg-[#5f5f5f]/30 transition-colors' : ''}`}
                    onClick={() => isMe && handleRemoveSkill(skill)}
                    title={isMe ? t("user.skills.remove_tooltip") : undefined}
                >
                    {skill}
                </div>
            ))}
        </div>
    
        {isMe && (
            <form onSubmit={handleAddSkill} className="mt-4 flex gap-2">
                <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder={t("user.skills.add_skill")}
                    className="bg-[#5f5f5f]/10 border-2 text-white border-[#5f5f5f]/40 rounded-lg p-2 flex-1"
                />
                <Button 
                    type="submit"
                    className="border-2 border-[#5f5f5f]/40 text-white bg-[#5f5f5f]/10 rounded-lg py-2 px-4"
                    disabled={!newSkill.trim() || addSkillMutation.isPending}
                >
                    {addSkillMutation.isPending ? t("user.skills.adding") : t("user.skills.add")}
                </Button>
            </form>
        )}
    </div>
}