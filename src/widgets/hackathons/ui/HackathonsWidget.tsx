"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchHackathons } from "@/shared/api/generated";
import { SearchHackathonsFormat } from "@/shared/api/generated/model/searchHackathonsFormat";
import { Hackathon } from "@/shared/api/generated/model/hackathon";
import { SearchHackathonsParams } from "@/shared/api/generated/model/searchHackathonsParams";
import { HackathonFilters, HackathonList } from "@/features/hackathon/ui";
import { useTranslation } from "react-i18next";

export const HackathonsWidget = () => {
    const { t } = useTranslation();
    const [searchParams, setSearchParams] = useState({
        name: "",
        format: undefined as SearchHackathonsFormat | undefined,
        minPrizeFund: undefined as number | undefined,
        maxPrizeFund: undefined as number | undefined,
        startDateFrom: undefined as string | undefined,
        startDateTo: undefined as string | undefined,
        page: 1,
        take: 9
    });

    const [debouncedParams, setDebouncedParams] = useState(searchParams);
    const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
    const observerRef = useRef<IntersectionObserver | null>(null);
    const loadMoreRef = useRef<HTMLDivElement>(null);

    const getFilteredParams = (): SearchHackathonsParams => {
        const filtered: Partial<SearchHackathonsParams> = {};
        
        Object.entries(debouncedParams).forEach(([key, value]) => {
            if (value !== undefined && value !== "") {
                filtered[key as keyof SearchHackathonsParams] = value as any;
            }
        });
        
        return filtered as SearchHackathonsParams;
    };

    const { data, isLoading, isFetching } = useSearchHackathons(getFilteredParams());
    
    const [hackathons, setHackathons] = useState<Hackathon[]>([]);
    const [hasMore, setHasMore] = useState(true);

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

    useEffect(() => {
        if (data?.hackathons) {
            if (debouncedParams.page === 1) {
                setHackathons(data.hackathons);
            } else {
                setHackathons(prev => [...prev, ...data.hackathons || []]);
            }
            
            setHasMore((data.total || 0) > hackathons.length + (data.hackathons?.length || 0));
        }
    }, [data]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target as HTMLInputElement;
        
        if (type === 'number') {
            setSearchParams(prev => ({ ...prev, [name]: value ? Number(value) : undefined, page: 1 }));
        } else {
            setSearchParams(prev => ({ ...prev, [name]: value || undefined, page: 1 }));
        }
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            entries => {
                if (entries[0].isIntersecting && hasMore && !isLoading && !isFetching) {
                    setSearchParams(prev => ({ ...prev, page: prev.page + 1 }));
                }
            },
            { threshold: 0.1 }
        );
        
        observerRef.current = observer;
        
        return () => {
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
        };
    }, [hasMore, isLoading, isFetching]);

    useEffect(() => {
        const currentObserver = observerRef.current;
        const currentLoadMoreRef = loadMoreRef.current;
        
        if (currentObserver && currentLoadMoreRef) {
            currentObserver.observe(currentLoadMoreRef);
        }
        
        return () => {
            if (currentObserver && currentLoadMoreRef) {
                currentObserver.unobserve(currentLoadMoreRef);
            }
        };
    }, [loadMoreRef.current, observerRef.current]);

    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-[48px] text-white font-bold leading-[100%]">{t("hackathons.title")}</h1>
            
            <div className="flex gap-10">
                <HackathonFilters 
                    searchParams={searchParams}
                    onInputChange={handleInputChange}
                />
                
                <HackathonList 
                    hackathons={hackathons}
                    isLoading={isLoading}
                    page={debouncedParams.page}
                    loadMoreRef={loadMoreRef as React.RefObject<HTMLDivElement>}
                    hasMore={hasMore}
                    isFetching={isFetching}
                />
            </div>
        </div>
    );
}; 