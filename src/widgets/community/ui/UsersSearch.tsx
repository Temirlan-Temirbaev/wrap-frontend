import { useSearchUsers } from "@/shared/api/generated"
import { SearchUsersParams } from "@/shared/api/generated/model/searchUsersParams"
import { User } from "@/shared/api/generated/model/user"
import { Markdown } from "@/shared/ui"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"

export const UsersSearch = () => {
    const router = useRouter()
    const { t } = useTranslation();
    const [searchParams, setSearchParams] = useState<SearchUsersParams>({
        name: "",
        skills: [],
        minXp: undefined,
        maxXp: undefined,
    });

    const [skillInput, setSkillInput] = useState("");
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
    const getFilteredParams = (): SearchUsersParams => {
        const filtered: Partial<SearchUsersParams> = {};
        
        Object.entries(debouncedParams).forEach(([key, value]) => {
            if (value !== undefined && value !== "" && (Array.isArray(value) ? value.length > 0 : true)) {
                filtered[key as keyof SearchUsersParams] = value as any;
            }
        });
        
        return filtered as SearchUsersParams;
    };

    const { data, isLoading } = useSearchUsers(getFilteredParams());

    // Handle input changes
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setSearchParams(prev => ({ ...prev, [name]: value || undefined }));
    };

    // Handle number input changes
    const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const numberValue = value ? parseInt(value) : undefined;
        setSearchParams(prev => ({ ...prev, [name]: numberValue }));
    };

    // Handle adding a skill
    const handleAddSkill = () => {
        if (skillInput.trim() && !searchParams.skills?.includes(skillInput.trim())) {
            setSearchParams(prev => ({
                ...prev,
                skills: [...(prev.skills || []), skillInput.trim()]
            }));
            setSkillInput("");
        }
    };

    // Handle removing a skill
    const handleRemoveSkill = (skillToRemove: string) => {
        setSearchParams(prev => ({
            ...prev,
            skills: prev.skills?.filter(skill => skill !== skillToRemove) || []
        }));
    };

    // Handle skill input key press (add on Enter)
    const handleSkillKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddSkill();
        }
    };

    return (
        <div className="w-full">
            <div className="mb-8">
                <div className="w-full bg-[#5F5F5F]/10 rounded-[30px] smooth-corners-sm border-[1px] border-[#5F5F5F]/50 p-6">
                    <h2 className="text-[24px] text-white font-semibold mb-4">{t("community.users.search.title")}</h2>
                    
                    <div className="flex flex-wrap items-end gap-3">
                        {/* Name search */}
                        <div className="flex-1 min-w-[150px]">
                            <label className="text-white/80 text-sm block mb-1">{t("community.users.search.name")}</label>
                            <input
                                type="text"
                                name="name"
                                value={searchParams.name || ""}
                                onChange={handleInputChange}
                                className="w-full bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white"
                                placeholder={t("community.users.search.name_placeholder")}
                            />
                        </div>
                        
                        {/* Skills input */}
                        <div className="flex-1 min-w-[150px]">
                            <label className="text-white/80 text-sm block mb-1">{t("community.users.search.skills")}</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={skillInput}
                                    onChange={(e) => setSkillInput(e.target.value)}
                                    onKeyPress={handleSkillKeyPress}
                                    className="w-full bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white"
                                    placeholder={t("community.users.search.skills_placeholder")}
                                />
                                <button
                                    onClick={handleAddSkill}
                                    className="bg-[#99FFBB] hover:bg-[#7ADDA0] text-black px-3 py-2 rounded-xl transition-all"
                                >
                                    {t("community.users.search.skills_add")}
                                </button>
                            </div>
                            {searchParams.skills && searchParams.skills.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {searchParams.skills.map(skill => (
                                        <div key={skill} className="bg-[#5F5F5F]/30 text-white px-2 py-1 rounded-md flex items-center gap-1">
                                            <span>{skill}</span>
                                            <button 
                                                onClick={() => handleRemoveSkill(skill)}
                                                className="text-white/70 hover:text-white"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        
                        {/* Min XP filter */}
                        <div className="flex-1 min-w-[120px]">
                            <label className="text-white/80 text-sm block mb-1">{t("community.users.search.min_xp")}</label>
                            <input
                                type="number"
                                name="minXp"
                                value={searchParams.minXp || ""}
                                onChange={handleNumberChange}
                                className="w-full bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white"
                                placeholder={t("community.users.search.min_xp_placeholder")}
                                min="0"
                            />
                        </div>
                        
                        {/* Max XP filter */}
                        <div className="flex-1 min-w-[120px]">
                            <label className="text-white/80 text-sm block mb-1">{t("community.users.search.max_xp")}</label>
                            <input
                                type="number"
                                name="maxXp"
                                value={searchParams.maxXp || ""}
                                onChange={handleNumberChange}
                                className="w-full bg-[#5F5F5F]/20 border border-[#5F5F5F]/50 rounded-xl p-2 text-white"
                                placeholder={t("community.users.search.max_xp_placeholder")}
                                min="0"
                            />
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Display search results */}
            {data && data.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.map((user: User) => (
                        <div 
                            key={user._id}
                            onClick={() => router.push(`/user/${user.user_id}`)}
                            className="bg-[#5F5F5F]/10 rounded-[30px] smooth-corners-sm border-[1px] border-[#5F5F5F]/50 p-5 flex flex-col gap-3 hover:opacity-50 transition-all duration-300 ease-linear cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                <div>
                                    <h3 className="text-[18px] text-white font-semibold">{user.username} {user.full_name && `(${user.full_name})`}</h3>
                                    <p className="text-white/60 text-sm">XP: {user.xp}</p>
                                </div>
                            </div>
                            
                            {user.description && (
                                <div className="text-white">
                                    <Markdown markdown={user.description.length > 100 ? user.description.slice(0, 100) + '...' : user.description} />
                                </div>
                            )}
                            
                            {user.skills && user.skills.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-1">
                                    {user.skills.slice(0, 5).map(skill => (
                                        <span key={skill} className="bg-[#5F5F5F]/30 text-white text-xs px-2 py-1 rounded-md">
                                            {skill}
                                        </span>
                                    ))}
                                    {user.skills.length > 5 && (
                                        <span className="bg-[#5F5F5F]/30 text-white text-xs px-2 py-1 rounded-md">
                                            {t("community.users.more_skills", { count: user.skills.length - 5 })}
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-10">
                    {isLoading ? (
                        <p className="text-white/70 text-lg">{t("community.users.loading")}</p>
                    ) : (
                        <p className="text-white/70 text-lg">{t("community.users.not_found")}</p>
                    )}
                </div>
            )}
        </div>
    )
}