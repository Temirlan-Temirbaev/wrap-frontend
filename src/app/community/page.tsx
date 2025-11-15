"use client"
import { Button } from "@/shared/ui";
import { withLayout } from "@/shared/ui/layout";
import BaitcIcon from "@/../public/images/baitc.png"
import Image from "next/image";
import { EventsSearch, LeaderBoardBanner, UsersSearch } from "@/widgets/community/ui";
import { useTranslation } from "react-i18next";

const CommunityPage = () => {
    const { t } = useTranslation();
    
    return (
        <div className="flex flex-col gap-y-10 pb-10">
            <div className="bg-[#5f5f5f]/10 p-[52px] border-[1px] border-[#5f5f5f]/40 rounded-[30px] smooth-corners-sm w-full h-full max-h-[520px] flex justify-between items-center">
                <div className="w-[60%] h-full flex flex-col justify-center">
                    <div>
                        <div className="mb-10">
                            <h1 className="text-white text-[60px] leading-[90%] tracking-tighter font-bold mb-2.5 transition-all duration-500">
                                {t("community.banner.title")}
                            </h1>
                            <p className="text-white/80 text-xl leading-[100%] tracking-tighter font-medium transition-all duration-500">
                                {t("community.banner.subtitle")}
                            </p>
                        </div>
                        <p className="text-white/60 text-sm leading-[140%] tracking-tighter font-regular transition-all duration-500">
                            {t("community.banner.description")}
                        </p>
                    </div>
                    <Button className="mt-10 border-[3px] border-[#99FFBB] rounded-xl smooth-corners-lg w-[200px] h-[50px] hover:border-none hover:bg-[#99FFBB] hover:text-black transition-all duration-300 text-white text-base tracking-tighter font-semibold">
                        {t("community.banner.explore")}
                    </Button>
                </div>
                <div className="w-[40%] transition-opacity duration-500">
                    <Image src={BaitcIcon} alt="BAITC" width={400} height={400} className="w-full" />
                </div>
            </div>
            <EventsSearch />
            <LeaderBoardBanner />
            <UsersSearch />
        </div>
    );
};

export default withLayout(CommunityPage);
