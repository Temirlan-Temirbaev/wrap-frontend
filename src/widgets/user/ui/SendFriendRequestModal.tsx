import { Button } from "@/shared/ui"
import { useState } from "react"
import { useTranslation } from "react-i18next"

export const SendFriendRequestModal = ({ 
    isOpen, 
    onClose, 
    onSubmit, 
    isPending,
}: { 
    isOpen: boolean; 
    onClose: () => void; 
    onSubmit: (formData: {
        message: string;
    }) => void; 
    isPending: boolean;
}) => {
    
    const [message, setMessage] = useState('')
    const { t } = useTranslation()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target
        setMessage(value)
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-[#121212] border-2 border-[#5f5f5f]/40 rounded-lg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-bold text-white mb-4">{t("user.friend_request_modal.title")}</h2>
                
                <form onSubmit={(e) => {
                    e.preventDefault()
                    onSubmit({message})
                }}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="message" className="block text-white mb-1">{t("user.friend_request_modal.message")}</label>
                            <input
                                id="message"
                                name="message"
                                type="text"
                                value={message}
                                onChange={handleChange}
                                placeholder={t("user.friend_request_modal.message_placeholder")}
                                className="bg-[#5f5f5f]/10 border-2 text-white border-[#5f5f5f]/40 rounded-lg p-3 w-full"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                        <Button
                            type="button"
                            onClick={onClose}
                            className="border-2 border-[#5f5f5f]/40 text-white bg-[#5f5f5f]/10 rounded-lg py-2 px-4"
                        >
                            {t("user.friend_request_modal.cancel")}
                        </Button>
                        <Button
                            type="submit"
                            className="border-2 border-[#5f5f5f]/40 text-white bg-[#5f5f5f]/10 rounded-lg py-2 px-4"
                            disabled={isPending}
                        >
                            {t("user.friend_request_modal.send")}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}