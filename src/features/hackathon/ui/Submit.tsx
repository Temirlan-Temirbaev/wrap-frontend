import { Button } from "@/shared/ui";
import { useState } from "react";
import { useSubmitProjectForHackathon} from "@/shared/api/generated"
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

interface SubmitProps {
    hackathon_id: string;
    team_id: string | null;
}

export const Submit = ({ hackathon_id, team_id }: SubmitProps) => {
    const [isModalVisible, setIsModalVisible] = useState<boolean>(false)
    const [repositoryUrl, setRepositoryUrl] = useState<string>("")
    const [presentationUrl, setPresentationUrl] = useState<string>("")
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
    const { t } = useTranslation();

    const { mutate: submitProject } = useSubmitProjectForHackathon({
        mutation: {
            onError: (error) => {
                setIsSubmitting(false)
                console.error("Failed to submit project:", error)
            },
            onSettled: () => {
                setIsSubmitting(false)
                toast.success("Project submitted successfully", {position: "top-right"})
                setIsModalVisible(false)
            }
        }
    })
    
    const handleSubmit = () => {
        setIsSubmitting(true)
        submitProject({
            id: hackathon_id,
            data: {
                repository_url: repositoryUrl,
                presentation_url: presentationUrl,
                team_id: team_id
            }
        })
    }
    
    return (
        <div>
            <Button onClick={() => setIsModalVisible(true)} className="bg-[#99FFBB] hover:bg-[#7ADDA0] text-black px-6 py-3 rounded-xl transition-all">
                {t("hackathons.submit.title")}
            </Button>
            <div onClick={() => setIsModalVisible(false)} className={isModalVisible ? "fixed top-0 left-0 right-0 bottom-0 bg-black/50 flex items-center justify-center" : "hidden"}>
                <div onClick={(e) => e.stopPropagation()} className="bg-[#2f2f2f]/50 text-white p-6 rounded-xl">
                    <h2 className="text-2xl font-bold mb-4">{t("hackathons.submit.title")}</h2>
                    <div>
                        <div className="mb-4">
                            <label htmlFor="repositoryUrl" className="block text-gray-300 mb-2">{t("hackathons.submit.repository")}</label>
                            <input 
                                type="text" 
                                id="repositoryUrl" 
                                value={repositoryUrl} 
                                onChange={(e) => setRepositoryUrl(e.target.value)} 
                                className="w-full bg-[#2A2A2A] text-white px-4 py-2 rounded-lg border border-[#3A3A3A] focus:border-[#99FFBB] outline-none"
                                placeholder={t("hackathons.submit.repository_placeholder")}
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="presentationUrl" className="block text-gray-300 mb-2">{t("hackathons.submit.presentation")}</label>
                            <input 
                                type="text" 
                                id="presentationUrl" 
                                value={presentationUrl} 
                                onChange={(e) => setPresentationUrl(e.target.value)} 
                                className="w-full bg-[#2A2A2A] text-white px-4 py-2 rounded-lg border border-[#3A3A3A] focus:border-[#99FFBB] outline-none"
                                placeholder={t("hackathons.submit.presentation_placeholder")}
                            />
                        </div>
                        <div className="flex justify-end gap-x-5 w-full">
                            <Button onClick={() => setIsModalVisible(false)} className="bg-[#2A2A2A] hover:bg-[#3A3A3A] text-white px-6 py-3 rounded-lg transition-all">
                                {t("hackathons.submit.cancel")}
                            </Button>
                            <Button 
                                onClick={handleSubmit} 
                                disabled={isSubmitting}
                                className="bg-[#99FFBB] hover:bg-[#7ADDA0] text-black px-6 py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? t("hackathons.submit.submitting") : t("hackathons.submit.submit_button")}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}