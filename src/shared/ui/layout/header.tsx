import Link from "next/link"
import Image from "next/image"
import { useContext } from "react"
import { AuthContext } from "@/entities/user/model"
import { useTranslation } from "react-i18next"
import { LanguageSwitcher } from "@/shared/ui"

export const Header = () => {
    const { user } = useContext(AuthContext)
    const { t } = useTranslation()
    
    const links : {title: string, href: string, translationKey: string}[] = [
        {
            title: "Home",
            href: "/",
            translationKey: "header.home"
        },
        {
            title: "Hackathons",
            href: "/hackathons",
            translationKey: "header.hackathons"
        },
        // {
        //     title: "Case Cups",
        //     href: "/case-cups"
        // },
        {
            title: "Webinars",
            href: "/webinars",
            translationKey: "header.webinars"
        },
        {
            title: "Store",
            href: "/store",
            translationKey: "header.store"
        },
        {
            title: "Community",
            href: "/community",
            translationKey: "header.community"
        }, 
        {
            title: "FAQ",
            href: "/faq",
            translationKey: "header.faq"
        }, 
    ]

    if (!user) return null;
    return <header className="bg-[#5f5f5f]/10 rounded-[30px] w-full border-[1px] border-[#5f5f5f]/50 smooth-corners-lg flex justify-between items-center min-h-[80px] px-[60px]" >
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => location.href = "/"}>
            <Image src="/icons/logo.svg" alt="Logo" width={36} height={36} />
            <h1 className="text-white text-2xl font-bold">Hacking Platform</h1>
        </div>
        <nav className="flex gap-[30px]">
            {links.map((link) => (
                <Link 
                key={link.title + link.href} href={link.href} 
                className="text-white text-base font-medium hover:text-white/70 transition-all duration-300">
                    {t(link.translationKey)}
                </Link>
            ))}
        </nav>
        <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Link href={`/user/${user.user_id}`}>
                <Image src="/icons/profile.svg" alt="Profile" width={32} height={32} />
            </Link>
        </div>
    </header>
}