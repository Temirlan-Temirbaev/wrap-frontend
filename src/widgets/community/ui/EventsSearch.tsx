import { useSearchCommunityEvents } from "@/shared/api/generated/community"
import { SearchCommunityEventsFormat } from "@/shared/api/generated/model/searchCommunityEventsFormat"
import { SearchCommunityEventsParams } from "@/shared/api/generated/model/searchCommunityEventsParams"
import { CommunityEvent } from "@/shared/api/generated/model/communityEvent"
import { Button } from "@/shared/ui/Button"
import { CommunityEventsList } from "@/features/community/ui/CommunityEventsList"
import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"

export const EventsSearch = () => {
    const { t } = useTranslation();
    const [searchParams, setSearchParams] = useState<SearchCommunityEventsParams>({
        name: "",
        format: undefined,
        location: "",
        date: undefined,
        fromDate: undefined,
    });

    const [debouncedParams, setDebouncedParams] = useState(searchParams);
    const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

    // Update debounced params after a delay when searchParams changes
    useEffect(() => {
        if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
        }
        
        debounceTimerRef.current = setTimeout(() => {
            setDebouncedParams(searchParams);
        }, 500);

        return () => {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
        };
    }, [searchParams]);

    // Get filtered params (remove empty values)
    const getFilteredParams = (): SearchCommunityEventsParams => {
        const filtered: Partial<SearchCommunityEventsParams> = {};
        
        Object.entries(debouncedParams).forEach(([key, value]) => {
            if (value !== undefined && value !== "") {
                filtered[key as keyof SearchCommunityEventsParams] = value as any;
            }
        });
        
        return filtered as SearchCommunityEventsParams;
    };

    const { data, refetch, isLoading } = useSearchCommunityEvents(getFilteredParams());

    // Handle input changes
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setSearchParams(prev => ({ ...prev, [name]: value || undefined }));
    };

    // Handle date input changes
    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setSearchParams(prev => ({ ...prev, [name]: value || undefined }));
    };

    return (
        <div className="w-full">
            <div className="mb-8">
                <div className="w-full bg-[#5F5F5F]/10 rounded-[30px] smooth-corners-sm border-[1px] border-[#5F5F5F]/50 p-6">
                    <h2 className="text-[24px] text-white font-semibold mb-4">{t("community.events.search.title")}</h2>
                    
                    <div className="flex flex-wrap items-end gap-3">
                        {/* Name search */}
                        <div className="flex-1 min-w-[150px]">
                            <label className="text-white/80 text-sm block mb-1">{t("community.events.search.name")}</label>
                            <input
                                type="text"
                                name="name"
                                value={searchParams.name || ""}
                                onChange={handleInputChange}
                                className="w-full bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white"
                                placeholder={t("community.events.search.name_placeholder")}
                            />
                        </div>
                        
                        {/* Format filter */}
                        <div className="flex-1 min-w-[120px]">
                            <label className="text-white/80 text-sm block mb-1">{t("community.events.search.format")}</label>
                            <select
                                name="format"
                                value={searchParams.format || ""}
                                onChange={handleInputChange}
                                className="w-full bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white"
                            >
                                <option value="">{t("community.events.search.format_all")}</option>
                                <option value={SearchCommunityEventsFormat.online}>{t("community.events.search.format_online")}</option>
                                <option value={SearchCommunityEventsFormat.offline}>{t("community.events.search.format_offline")}</option>
                            </select>
                        </div>
                        
                        {/* Location search */}
                        <div className="flex-1 min-w-[150px]">
                            <label className="text-white/80 text-sm block mb-1">{t("community.events.search.location")}</label>
                            <input
                                type="text"
                                name="location"
                                value={searchParams.location || ""}
                                onChange={handleInputChange}
                                className="w-full bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white"
                                placeholder={t("community.events.search.location_placeholder")}
                            />
                        </div>
                        
                        {/* Date filter */}
                        <div className="flex-1 min-w-[120px]">
                            <label className="text-white/80 text-sm block mb-1">{t("community.events.search.specific_date")}</label>
                            <input
                                type="date"
                                name="date"
                                value={searchParams.date || ""}
                                onChange={handleDateChange}
                                className="w-full bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white"
                            />
                        </div>
                        
                        {/* From Date filter */}
                        <div className="flex-1 min-w-[120px]">
                            <label className="text-white/80 text-sm block mb-1">{t("community.events.search.from_date")}</label>
                            <input
                                type="date"
                                name="fromDate"
                                value={searchParams.fromDate || ""}
                                onChange={handleDateChange}
                                className="w-full bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white"
                            />
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Display search results */}
            {data && data.length > 0 ? (
                <CommunityEventsList title={t("community.events.title")} events={data as CommunityEvent[]} />
            ) : (
                <div className="text-center py-10">
                    {isLoading ? (
                        <p className="text-white/70 text-lg">{t("community.events.loading")}</p>
                    ) : (
                        <p className="text-white/70 text-lg">{t("community.events.not_found")}</p>
                    )}
                </div>
            )}
        </div>
    )
}