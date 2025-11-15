"use client"

import { AuthContext } from "@/entities/user/model";
import { useGetTopPlayersByXp } from "@/shared/api/generated"
import { Button } from "@/shared/ui";
import { withLayout } from "@/shared/ui/layout"
import Link from "next/link";
import { useContext, useEffect, useRef, useState } from "react";

const Leaderboard = () => {
    const [limit, setLimit] = useState(5);
    const { data, isLoading, refetch } = useGetTopPlayersByXp(limit);
    const { user } = useContext(AuthContext);
    const tableRef = useRef<HTMLDivElement>(null);
    const observerRef = useRef<IntersectionObserver | null>(null);
    const loadMoreRef = useRef<HTMLDivElement>(null);

    // Refetch when limit changes
    useEffect(() => {
        refetch();
    }, [limit, refetch]);

    // Set up intersection observer for infinite scrolling
    useEffect(() => {
        if (observerRef.current) {
            observerRef.current.disconnect();
        }

        observerRef.current = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && data && data.length >= limit) {
                    // Load more users when we reach the bottom
                    setLimit(prevLimit => prevLimit + 10);
                }
            },
            { threshold: 0.5 }
        );

        if (loadMoreRef.current) {
            observerRef.current.observe(loadMoreRef.current);
        }

        return () => {
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
        };
    }, [data, limit]);

    return (
        <div className="flex flex-col gap-8 py-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white">Leaderboard</h1>
                <div className="text-white/70">
                    {isLoading ? 'Loading...' : `Showing top ${data?.length || 0} players`}
                </div>
            </div>
            
            <div className="bg-[#5f5f5f]/10 border-[2px] border-[#5f5f5f]/40 rounded-xl p-6">
                {isLoading && limit === 20 ? (
                    <div className="text-center py-8 text-gray-400">
                        Loading leaderboard...
                    </div>
                ) : data && data.length > 0 ? (
                    <div className="overflow-x-auto" ref={tableRef}>
                        <table className="min-w-full divide-y divide-gray-700">
                            <thead>
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                        Rank
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                        Username
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                        Skills
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                        XP
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                        Profile
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {data && data.map((player, index) => {
                                    const isCurrentUser = user && player.user_id === user.user_id;
                                    return (
                                        <tr 
                                            key={player._id} 
                                            className={`hover:bg-[#5f5f5f]/20 ${isCurrentUser ? 'bg-[#99FFBB]/10 border-l-4 border-[#99FFBB]' : ''}`}
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                                                {index + 1}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                                                {player.username}
                                                {player.full_name && ` (${player.full_name})`}
                                                {isCurrentUser && ' (You)'}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                                                <div className="flex flex-wrap gap-1">
                                                    {player.skills?.slice(0, 3).map(skill => (
                                                        <span key={skill} className="bg-[#5F5F5F]/30 text-white text-xs px-2 py-1 rounded-md">
                                                            {skill}
                                                        </span>
                                                    ))}
                                                    {player.skills && player.skills.length > 3 && (
                                                        <span className="bg-[#5F5F5F]/30 text-white text-xs px-2 py-1 rounded-md">
                                                            +{player.skills.length - 3} more
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <span className="text-[#99FFBB]">{player.xp || 0}</span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <Link href={`/user/${player.user_id}`}>
                                                    <Button className="bg-[#99FFBB] hover:bg-[#7ADDA0] text-black px-4 py-2 rounded-lg transition-all">
                                                        View Profile
                                                    </Button>
                                                </Link>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                        
                        {/* Invisible element for intersection observer */}
                        <div 
                            ref={loadMoreRef} 
                            className="h-10 w-full"
                        />
                        
                        {isLoading && limit > 20 && (
                            <div className="text-center py-4 text-gray-400">
                                Loading more players...
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-400">
                        No players found
                    </div>
                )}
            </div>
        </div>
    );
};

export default withLayout(Leaderboard);