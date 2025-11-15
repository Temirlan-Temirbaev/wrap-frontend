import { useState } from "react";
import { useEditDescription } from "@/shared/api/generated";
import { Markdown } from "@/shared/ui/Markdown";
import { MarkdownEditor } from "@/shared/ui/MarkdownEditor";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

export const Description = ({description, isMe, userId}: {description: string, isMe: boolean, userId: string}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editedDescription, setEditedDescription] = useState(description);
    const { t } = useTranslation();
    
    const {mutate, isPending} = useEditDescription({
        mutation: {
            onSuccess: () => location.reload(),
            onError: () => {
                // Handle error if needed
                setIsEditing(false);
            }
        }
    });

    const handleSave = () => {
        mutate({data: {description: editedDescription}});
    };

    return (
        <div className="flex-1">
            <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                    <h3 className="text-xl font-semibold text-white">{t("user.description.title")}</h3>
                    {isMe && !isEditing && (
                        <button 
                            onClick={() => setIsEditing(true)}
                            className="text-sm text-blue-400 hover:text-blue-300 transition"
                        >
                            {t("user.description.edit")}
                        </button>
                    )}
                </div>
                
                {isEditing ? (
                    <div className="bg-[#5f5f5f]/10 border-2 text-white border-[#5f5f5f]/40 rounded-lg p-4">
                        <MarkdownEditor 
                            value={editedDescription}
                            onChange={setEditedDescription}
                            placeholder={t("user.description.placeholder")}
                            height="200px"
                        />
                        <div className="flex justify-end mt-3 space-x-2">
                            <button
                                onClick={() => {
                                    setIsEditing(false);
                                    setEditedDescription(description);
                                }}
                                className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition"
                                disabled={isPending}
                            >
                                {t("user.description.cancel")}
                            </button>
                            <button
                                onClick={handleSave}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                                disabled={isPending}
                            >
                                {isPending ? t("user.description.saving") : t("user.description.save")}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="bg-[#5f5f5f]/10 border-2 text-white border-[#5f5f5f]/40 rounded-lg p-4">
                        {description ? (
                            <Markdown markdown={description} />
                        ) : (
                            <p className="text-gray-400">{t("user.description.no_description")}</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}