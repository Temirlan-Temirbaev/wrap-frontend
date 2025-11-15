"use client"

import { User } from "@/shared/api/generated"
import { useEffect, useRef } from "react"
import confetti from "canvas-confetti"
import { useRouter } from "next/navigation"
import Image from "next/image"
import WinnersImage from "@/../public/images/winners.png"
import { useTranslation } from "react-i18next"

interface WinnersProps {
    winners: User[]
}

export const Winners = ({winners}: WinnersProps) => {
    const winnersRef = useRef<HTMLDivElement>(null)
    const router = useRouter();
    const { t } = useTranslation();

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        // Trigger confetti animation
                        confetti({
                            particleCount: 100,
                            spread: 70,
                            origin: { y: 0.6 },
                            colors: ['#99FFBB', '#FF99BB', '#BB99FF', '#FFBB99']
                        })
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.1 }
        )

        if (winnersRef.current) {
            observer.observe(winnersRef.current)
        }

        return () => observer.disconnect()
    }, [])

    if (!winners || winners.length === 0) return null

    return (
        <div ref={winnersRef} className="py-16 px-4 bg-[#5f5f5f]/10  rounded-2xl">
            <h2 className="text-4xl font-bold text-center mb-12 text-white">{t("hackathons.detail.winners")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {winners && winners.map((winner, index) => (
                    <div
                        onClick={() => router.push(`/user/${winner.user_id}`)}
                        key={winner._id}
                        className="cursor-pointer bg-white/5 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-transform duration-300"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#99FFBB] to-[#FF99BB] flex items-center justify-center text-xl font-bold text-white">
                                {index + 1}
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-white">{winner.full_name || winner.username}</h3>
                                <p className="text-gray-400">{winner.username}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}