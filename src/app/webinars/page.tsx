"use client"
import { useGetWebinars } from "@/shared/api/generated/community"
import { Button } from "@/shared/ui/Button"
import { withLayout } from "@/shared/ui/layout"
import Image from "next/image"
import { useRouter } from "next/navigation"

const WebinarsPage = () => {
    const {data: webinars, isLoading} = useGetWebinars()
    const router = useRouter()
    if (isLoading || !webinars) {
        return <div>Loading...</div>
    }
    return <div className="flex flex-col gap-y-10">
        <h1 className="text-[52px] text-white font-bold leading-[100%]">Webinars</h1>
        <div className="flex flex-row flex-wrap gap-[40px] w-full">
        {webinars.map((webinar) => {
            return <div key={webinar._id} className="rounded-[40px] smooth-corners-md border-[1px] border-[#5F5F5F]/40 bg-[#5F5F5F]/10 flex flex-col w-1/3 max-w-[360px]">
            <img src={`${process.env.NEXT_PUBLIC_STATIC_URL}${webinar.cardImage}`} className="w-full h-[300px] object-cover rounded-t-[40px]" />
            <div className="px-[30px] py-[20px] min-h-[200px] flex flex-col justify-between gap-y-10">
                <div>
                <h2 className="text-[24px] text-white font-semibold leading-[120%] mb-1">{webinar.title}</h2>
                </div>
                <Button 
                onClick={() => router.push(`/webinars/${webinar._id}`)}
                className="w-full h-[50px] rounded-xl border-[3px] border-white/10 !justify-between px-10">
                    <p className="text-[16px] text-white font-semibold">
                        Learn More
                    </p>
                    <Image src="/icons/ref-arrow.svg" alt="Reference Arrow" width={24} height={24} />
                </Button>
            </div>
        </div>
        })}
        </div>
    </div>
}

export default withLayout(WebinarsPage);