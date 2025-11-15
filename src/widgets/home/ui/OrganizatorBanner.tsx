import Organizator from "@/../public/images/organizator.png"
import { useCreateOrganizerRequest } from "@/shared/api/generated";
import { Button } from "@/shared/ui"
import Image from "next/image"
import { useState } from "react";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export const OrganizatorBanner = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [message, setMessage] = useState("");
    const { t } = useTranslation();
    const {mutateAsync: sendOrganizatorRequest} = useCreateOrganizerRequest({
        mutation: {
            onSuccess: () => {
                toast.success("Request sent successfully", {position: "top-right"});
            },
            onError: () => {
                toast.error("Failed to send request", {position: "top-right"});
            }
        }
    });

    const handleSubmit = async () => {
        try {
            await sendOrganizatorRequest({data: {reason: message}});
            setMessage("");
            setIsModalOpen(false);
        } catch (error) {
            console.error("Failed to send request:", error);
        }
    };

    return (
        <>
            <div className="w-1/3 border-[1px] border-[#5f5f5f]/40 bg-[#5f5f5f]/10 rounded-[40px]">
                <Image src={Organizator} alt="organizator" className="w-full h-2/3 object-cover" />
                <div className="px-10 flex flex-col items-center justify-center flex-1 gap-y-5">
                    <p className="leading-[120%] text-sm text-white/60 font-regular text-center">
                    {t("home.organizator.description")}
                    </p>
                    <Button 
                        onClick={() => setIsModalOpen(true)}
                        className="border-[3px] border-white/10 rounded-xl smooth-corners-lg w-[200px] h-[50px] hover:border-none hover:bg-[#99FFBB] hover:text-black transition-all duration-300 text-white text-base tracking-tighter font-semibold"
                    >
                        {t("home.organizator.button")}
                    </Button>
                </div>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                    <div className="bg-[#1A1A1A] rounded-2xl p-8 w-full max-w-md">
                        <h3 className="text-xl font-semibold mb-4 text-white">{t("home.organizator.modal.title")}</h3>
                        <div className="mb-6">
                            <label className="block text-white/80 text-sm mb-2" htmlFor="message">
                                {t("home.organizator.modal.message_label")}
                            </label>
                            <textarea
                                id="message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full bg-[#2A2A2A] text-white border border-[#3A3A3A] rounded-lg p-3 min-h-[100px]"
                                placeholder={t("home.organizator.modal.placeholder")}
                            />
                        </div>
                        <div className="flex justify-end gap-3">
                            <Button 
                                onClick={() => setIsModalOpen(false)}
                                className="border border-white/10 bg-transparent hover:bg-[#2A2A2A] text-white px-4 py-2 rounded-lg"
                            >
                                {t("home.organizator.modal.cancel")}
                            </Button>
                            <Button 
                                onClick={handleSubmit}
                                className="bg-[#99FFBB] text-black px-4 py-2 rounded-lg hover:bg-[#7AEEA5]"
                            >
                                {t("home.organizator.modal.send")}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}