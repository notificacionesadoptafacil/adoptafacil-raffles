"use client"

import { Progress } from "@/components/ui/progress"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function RaffleProgress({ soldTickets, totalTickets }: { soldTickets: number, totalTickets: number }) {
    const percentage = Math.round((soldTickets / totalTickets) * 100);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => setProgress(percentage), 300);
        return () => clearTimeout(timer);
    }, [percentage]);

    return (
        <div className="space-y-3 mt-4">
            <div className="flex justify-between items-center text-sm md:text-base">
                <span className="font-medium text-muted-foreground">{soldTickets} de {totalTickets} boletas vendidas</span>
                <span className="font-bold text-primary">{percentage}%</span>
            </div>
            <Progress value={progress} className="h-3 md:h-4 w-full" />
        </div>
    )
}
