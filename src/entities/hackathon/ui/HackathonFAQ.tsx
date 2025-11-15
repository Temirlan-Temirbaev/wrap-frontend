import { useTranslation } from "react-i18next";
import { FaqItem } from "@/shared/api/generated/model";
import { Markdown } from "@/shared/ui";
import { useState } from "react";

interface HackathonFAQProps {
    faq: FaqItem[];
}

export const HackathonFAQ = ({ faq }: HackathonFAQProps) => {
    const { t } = useTranslation();
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    
    return (
        <div className="bg-[#5f5f5f]/10 border-[2px] border-[#5f5f5f]/40 rounded-[30px] p-8">
            <h2 className="text-3xl font-bold text-white text-center mb-10">{t("hackathons.detail.faq")}</h2>
            {faq && faq.length > 0 ? (
                <div className="flex flex-col gap-4">
                    {faq.map((item, index) => (
                        <div 
                            key={index} 
                            className="border border-[#5f5f5f]/40 rounded-xl overflow-hidden"
                        >
                            <button 
                                className="w-full flex justify-between items-center p-4 bg-[#2f2f2f]/50 text-left text-white text-lg font-medium"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                {item.question}
                                <span className="text-2xl">
                                    {openIndex === index ? '−' : '+'}
                                </span>
                            </button>
                            {openIndex === index && (
                                <div className="p-4 bg-[#1f1f1f]/30 text-white/80">
                                    <Markdown markdown={item.answer} />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-center text-white/70">{t("hackathons.detail.no_faq")}</p>
            )}
        </div>
    );
}; 