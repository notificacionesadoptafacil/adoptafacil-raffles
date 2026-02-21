"use client"

import { generateWhatsAppLink } from "@/lib/utils"
import { siteConfig } from "@/config/site"
import { motion } from "framer-motion"

export default function TicketOptions({ raffleTitle }: { raffleTitle: string }) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mt-6">
            {siteConfig.ticketOptions.map((amount) => (
                <motion.a
                    key={amount}
                    href={generateWhatsAppLink(amount, raffleTitle)}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative inline-flex items-center justify-center px-4 py-3 md:py-4 text-base md:text-lg font-bold text-white transition-all duration-200 rounded-xl 
          bg-gradient-to-r from-green-400 to-green-600 dark:from-green-600 dark:to-green-700 
          shadow-[0_0_15px_rgba(74,222,128,0.4)] hover:shadow-[0_0_25px_rgba(74,222,128,0.7)] 
          dark:shadow-[0_0_15px_rgba(22,163,74,0.4)] dark:hover:shadow-[0_0_25px_rgba(22,163,74,0.7)]"
                >
                    🎟 {amount} boleta{amount > 1 ? 's' : ''}
                </motion.a>
            ))}
        </div>
    )
}
