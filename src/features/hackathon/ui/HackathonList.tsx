"use client";

import { Hackathon } from "@/shared/api/generated/model/hackathon";
import { HackathonCard } from "@/entities/hackathon/ui";
import { useTranslation } from "react-i18next";

interface HackathonListProps {
    hackathons: Hackathon[];
    isLoading: boolean;
    page: number;
    loadMoreRef: React.RefObject<HTMLDivElement>;
    hasMore: boolean;
    isFetching: boolean;
}

export const HackathonList = ({ 
    hackathons, 
    isLoading, 
    page, 
    loadMoreRef, 
    hasMore, 
    isFetching 
}: HackathonListProps) => {
    const { t } = useTranslation();
    
    return (
        <div className="w-3/4">
            {isLoading && page === 1 ? (
                <div className="flex justify-center items-center h-40">
                    <p className="text-white">{t("hackathons.list.loading")}</p>
                </div>
            ) : hackathons.length === 0 ? (
                <div className="flex justify-center items-center h-40">
                    <p className="text-white">{t("hackathons.list.no_results")}</p>
                </div>
            ) : (
                <div className="grid grid-cols-3 gap-6">
                    {hackathons.map((hackathon) => (
                        <HackathonCard key={hackathon._id} hackathon={hackathon} />
                    ))}
                </div>
            )}
            
            {hasMore && (
                <div ref={loadMoreRef} className="flex justify-center items-center h-20 mt-6">
                    {isFetching && page > 1 && (
                        <p className="text-white/60">{t("hackathons.list.loading_more")}</p>
                    )}
                </div>
            )}
        </div>
    );
}; 