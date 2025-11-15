import Wallet from "@/../public/images/wallet.png"
import Image from "next/image"
import { useTranslation } from "react-i18next";

export const Balance = ({balance}: {balance: number}) => {
    const { t } = useTranslation();
    
    return <div className="w-1/3 border-[1px] border-[#5f5f5f]/40 bg-[#5f5f5f]/10 rounded-[40px]">
        <Image src={Wallet} alt="wallet" className="w-full" />
        <div className="px-10 flex flex-col gap-y-1.5 pt-5 mb-5">
            <h1 className="text-white/80 text-2xl leading-[120%] font-semibold">
                {t("store.balance.title")}
            </h1>
            <h1 className="text-white font-semibold text-2xl leading-[120%]">
                {balance} {t("store.balance.coins")}
            </h1>
            <p className="leading-[120%] text-sm text-white/60 font-regular">{t("store.balance.hint")}</p>
        </div>
    </div>
}