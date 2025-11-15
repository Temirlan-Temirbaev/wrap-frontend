"use client";

import { SearchHackathonsFormat } from "@/shared/api/generated/model/searchHackathonsFormat";
import { useTranslation } from "react-i18next";

interface HackathonFiltersProps {
    searchParams: {
        name: string;
        format: SearchHackathonsFormat | undefined;
        minPrizeFund: number | undefined;
        maxPrizeFund: number | undefined;
        startDateFrom: string | undefined;
        startDateTo: string | undefined;
    };
    onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

export const HackathonFilters = ({ searchParams, onInputChange }: HackathonFiltersProps) => {
    const { t } = useTranslation();
    
    return (
        <div className="w-1/4 bg-[#5F5F5F]/10 rounded-[30px] smooth-corners-md border-[1px] border-[#5F5F5F]/50 p-6">
            <h2 className="text-[24px] text-white font-semibold mb-6">{t("hackathons.filters.title")}</h2>
            
                <div className="flex flex-col gap-2 mb-5">
                    <label className="text-white/80 text-sm">{t("hackathons.filters.search_name")}</label>
                    <input
                        type="text"
                        name="name"
                        value={searchParams.name || ""}
                        onChange={onInputChange}
                        className="bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white"
                        placeholder={t("hackathons.filters.name_placeholder")}
                    />
                </div>
                
                <div className="flex flex-col gap-2 mb-5">
                    <label className="text-white/80 text-sm">{t("hackathons.filters.format")}</label>
                    <select
                        name="format"
                        value={searchParams.format || ""}
                        onChange={onInputChange}
                        className="bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white"
                    >
                        <option value="">{t("hackathons.filters.all_formats")}</option>
                        <option value={SearchHackathonsFormat.online}>{t("hackathons.filters.online")}</option>
                        <option value={SearchHackathonsFormat.offline}>{t("hackathons.filters.offline")}</option>
                    </select>
                </div>
                
                <div className="flex flex-col gap-2 mb-5">
                    <label className="text-white/80 text-sm">{t("hackathons.filters.prize_fund")}</label>
                    <div className="flex gap-2">
                        <input
                            type="number"
                            name="minPrizeFund"
                            value={searchParams.minPrizeFund || ""}
                            onChange={onInputChange}
                            className="bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white w-1/2"
                            placeholder={t("hackathons.filters.min")}
                        />
                        <input
                            type="number"
                            name="maxPrizeFund"
                            value={searchParams.maxPrizeFund || ""}
                            onChange={onInputChange}
                            className="bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white w-1/2"
                            placeholder={t("hackathons.filters.max")}
                        />
                    </div>
                </div>
                
                <div className="flex flex-col gap-2 mb-5">
                    <label className="text-white/80 text-sm">{t("hackathons.filters.start_date")}</label>
                    <div className="flex gap-2">
                        <input
                            type="date"
                            name="startDateFrom"
                            value={searchParams.startDateFrom || ""}
                            onChange={onInputChange}
                            className="bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white w-1/2"
                        />
                        <input
                            type="date"
                            name="startDateTo"
                            value={searchParams.startDateTo || ""}
                            onChange={onInputChange}
                            className="bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white w-1/2"
                        />
                    </div>
                </div>
        </div>
    );
}; 