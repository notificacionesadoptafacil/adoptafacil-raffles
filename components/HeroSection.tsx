"use client"

import { motion } from "framer-motion"

export default function HeroSection() {
    return (
        <section className="w-full py-16 md:py-24 lg:py-32 flex flex-col items-center justify-center text-center px-4 md:px-6">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-6 max-w-4xl"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="inline-block rounded-full bg-muted/50 border px-4 py-1.5 text-sm md:text-base font-medium text-muted-foreground mb-2"
                >
                    🐾 Rifas con propósito
                </motion.div>

                <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight">
                    Tu ayuda salva{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-blue-600 to-purple-600 dark:from-blue-400 dark:via-blue-500 dark:to-purple-500">
                        Vidas
                    </span>
                </h1>

                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl lg:text-2xl leading-relaxed">
                    Participa en nuestras rifas solidarias para apoyar el rescate, cuidado y adopción de mascotas. ¡Cada boleta cuenta!
                </p>
            </motion.div>
        </section>
    )
}
