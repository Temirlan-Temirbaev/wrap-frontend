import Crown from "@/../public/images/crown.png";
import { Button } from "@/shared/ui";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export const Banner = () => {
    const { t } = useTranslation();
    
    return <div className="flex justify-between items-center w-full bg-[#5f5f5f]/10 border-[#5f5f5f]/40 rounded-[40px] p-[52px]">
        <div className="w-[60%]">
            <div className="mb-10">
                <h1 className="text-white text-[60px] leading-[90%] tracking-tighter font-bold mb-2.5 transition-all duration-500">{t("store.banner.title")}</h1>
                <p className="text-white/80 text-xl leading-[100%] tracking-tighter font-medium transition-all duration-500">{t("store.banner.subtitle")}</p>
            </div>
            <p className="text-white/60 text-sm leading-[140%] tracking-tighter font-regular transition-all duration-500">{t("store.banner.description")}</p>
            <Button 
        className="mt-10 border-[3px] border-[#99FFBB] rounded-xl smooth-corners-lg w-[200px] h-[50px] hover:border-none hover:bg-[#99FFBB] hover:text-black transition-all duration-300 text-white text-base tracking-tighter font-semibold">
            {t("store.banner.button")}
        </Button>
        </div>
        <div className="w-[40%] transition-opacity duration-500">
        <Image className="w-full" src={Crown} alt={""}/>
    </div>
    </div>        
}