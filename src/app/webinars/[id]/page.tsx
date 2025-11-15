"use client"

import { useGetWebinarById } from "@/shared/api/generated/community";
import { withLayout } from "@/shared/ui/layout";
import { useParams } from "next/navigation";
import { useTranslation } from "react-i18next";

const WebinarPage = () => {
    const params = useParams<{id: string}>();
    const { data, isLoading } = useGetWebinarById(params.id);
    const { t } = useTranslation();

    if (!data || isLoading) {
        return <div className="flex justify-center items-center min-h-[60vh]">
            <p className="text-white/70 text-lg">{t("webinars.loading")}</p>
        </div>;
    }

    // Extract video ID from YouTube iframe src
    const srcMatch = data.youtubeIframe.match(/src="([^"]+)"/);
    const videoSrc = srcMatch ? srcMatch[1] : "";

    return (
        <div className="flex flex-col gap-y-8 py-8">
            <h1 className="text-4xl font-bold text-white">{data.title}</h1>
            
            {/* Video Player Container */}
            <div className="relative w-full bg-[#5f5f5f]/10 border-[1px] border-[#5f5f5f]/40 rounded-[30px] overflow-hidden">
                {/* 16:9 Aspect Ratio Container */}
                <div className="relative pt-[56.25%]">
                    <iframe 
                        className="absolute top-0 left-0 w-full h-full"
                        src={videoSrc}
                        title={data.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        style={{
                            borderRadius: "24px",
                            padding: "16px",
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default withLayout(WebinarPage);