import { useTranslation } from "react-i18next";
import { Markdown } from "@/shared/ui";

export const Schedule = ({ schedule }: { schedule: string }) => {
    const { t } = useTranslation();
    
    return (
        <div className="border-[2px] rounded-[30px] border-[#5f5f5f]/40 text-white p-8">
            <h2 className="text-3xl text-center text-white font-bold mb-10">{t("hackathons.detail.schedule")}</h2>
            <Markdown markdown={schedule} />
        </div>
    );
};