"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import RaffleProgress from "./RaffleProgress"
import TicketOptions from "./TicketOptions"

interface Raffle {
    id: string;
    title: string;
    description: string;
    totalTickets: number;
    soldTickets: number;
    pricePerTicket: number;
    image: string;
    status: string;
}

export default function RaffleCard({ raffle }: { raffle: Raffle }) {
    return (
        <section className="w-full max-w-5xl mx-auto px-4 md:px-6 py-12">
            <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
                <Card className="overflow-hidden border shadow-2xl bg-card rounded-3xl">
                    <div className="md:flex">
                        <div className="md:w-5/12">
                            <img
                                src={raffle.image}
                                alt={raffle.title}
                                className="w-full h-72 md:h-full object-cover"
                            />
                        </div>
                        <CardContent className="md:w-7/12 p-8 md:p-12 flex flex-col justify-center">
                            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">{raffle.title}</h2>
                            <p className="text-muted-foreground mb-6 text-lg md:text-xl leading-relaxed">{raffle.description}</p>

                            <div className="bg-muted/50 border p-5 rounded-2xl mb-8 flex justify-between items-center">
                                <span className="font-semibold text-lg md:text-xl text-foreground">Valor por boleta:</span>
                                <span className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-green-700 dark:from-green-400 dark:to-green-600">
                                    {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(raffle.pricePerTicket)}
                                </span>
                            </div>

                            <RaffleProgress soldTickets={raffle.soldTickets} totalTickets={raffle.totalTickets} />

                            <div className="mt-10">
                                <h3 className="text-xl md:text-2xl font-bold mb-4">Selecciona tu aporte:</h3>
                                <TicketOptions raffleTitle={raffle.title} />
                            </div>
                        </CardContent>
                    </div>
                </Card>
            </motion.div>
        </section>
    )
}
