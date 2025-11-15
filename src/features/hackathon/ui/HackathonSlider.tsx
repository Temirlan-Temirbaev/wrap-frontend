"use client"; 
import { useGetHackathons } from "@/shared/api/generated";
import { Button } from "@/shared/ui";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export const HackathonSlider = () => {
  const {data} = useGetHackathons()
  const [activeSlide, setActiveSlide] = useState(0);
  const [isClickedOnce, setIsClickedOnce] = useState(false);
  const router = useRouter();
  
  useEffect(() => {
    const interval = setInterval(() => {
      if (data && !isClickedOnce) {
        if (activeSlide === data.length - 1) {
          setActiveSlide(0);
        } else {
          setActiveSlide((prev) => (prev + 1) % Math.min(data.length, 3));
        }
      }
    }, 10000);
    
    return () => clearInterval(interval);
  }, [data]);
  
  if (!data) return null;
  
  return <div className="bg-[#5F5F5F]/10 rounded-[40px] smooth-corners-lg border-[1px] border-[#5F5F5F]/50 p-[52px] flex w-full h-full max-h-[520px] justify-between items-center relative">
    <div className="w-[60%] h-full">
        <div>
        <div className="mb-10">
                <h1 className="text-white text-[60px] leading-[90%] tracking-tighter font-bold mb-2.5 transition-all duration-500">{data[activeSlide].banner.title}</h1>
                <p className="text-white/80 text-xl leading-[100%] tracking-tighter font-medium transition-all duration-500">{data[activeSlide].banner.subtitle}</p>
                <div className="flex gap-x-3 items-center">
                <div className="flex justify-center items-center bg-[#10B981]/10 border-[#10B981]/30 w-[120px] mt-3 py-2 rounded-[8px] smooth-corners-lg">
                    <p className="text-[#10B981] text-lg font-semibold">#{data[activeSlide].format}</p>
                </div>
                {data[activeSlide].location_info && <p className="text-white/60 text-sm">{data[activeSlide].location_info}</p>}
                </div>
            </div>
            <p className="text-white/60 text-sm leading-[140%] tracking-tighter font-regular transition-all duration-500">{data[activeSlide].banner.description}</p>
        </div>
        <Button 
        onClick={() => router.push(`/hackathons/${data[activeSlide]._id}`)}
        className="mt-10 border-[3px] border-[#99FFBB] rounded-xl smooth-corners-lg w-[200px] h-[50px] hover:border-none hover:bg-[#99FFBB] hover:text-black transition-all duration-300 text-white text-base tracking-tighter font-semibold">
            {data[activeSlide].banner.button_text}
        </Button>
    </div>
    <div className="w-[40%] transition-opacity duration-500">
        <img className="w-full" src={`${process.env.NEXT_PUBLIC_STATIC_URL}${data[activeSlide].banner.image}`} alt={""}/>
    </div>
    <div className="absolute left-1/2 -translate-x-1/2 bottom-10">
        <div className="flex gap-2">
            {data.slice(0, 3).map((item, index) => (
                <div 
                onClick={() => {
                    setActiveSlide(index);
                    setIsClickedOnce(true);
                }}
                key={item._id} 
                className={`w-[50px] h-[4px] rounded-lg smooth-corners-lg cursor-pointer transition-all duration-300 ${index === activeSlide ? "bg-[#5f5f5f]" : "bg-[#5f5f5f]/50"}`}></div>
            ))}
        </div>
    </div>
  </div>;
};