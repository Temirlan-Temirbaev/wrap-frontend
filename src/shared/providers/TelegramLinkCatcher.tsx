import { shareURL } from "@telegram-apps/sdk"
import { usePathname, useSearchParams, useRouter } from "next/navigation"
import { createContext, JSX, Suspense, useEffect } from "react"

export const TelegramLinkCatcherContext = createContext<{
    createLink : (url: string, text: string) => void
}>({
    createLink: () => {}
})

export const TelegramLinkCatcherProvider = ({children} : {children : JSX.Element}) => {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();
  
    const createLink = (url: string, text: string) => {
        if (shareURL.isAvailable()) {
            shareURL(`${process.env.NEXT_PUBLIC_BOT_URL}?startapp=${url}`, text)
        } else {
            console.log("Share URL is not available");
        }
    }

    useEffect(() => {
        const redirectUrl = searchParams.get("tgWebAppStartParam");
        if (redirectUrl) {
            router.replace(`${redirectUrl.replace(/--/g, "?").replace(/-/g, "/")}`);
        }
    }, [pathname, searchParams])
    
    return <TelegramLinkCatcherContext.Provider value={{createLink}}>
        <Suspense>{children}</Suspense>
    </TelegramLinkCatcherContext.Provider>
}