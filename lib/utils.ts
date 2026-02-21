import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { siteConfig } from "@/config/site"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateWhatsAppLink(quantity: number, raffleTitle: string) {
  const message = `🐾 Hola ${siteConfig.name}!\nQuiero participar en la ${raffleTitle}\n\n🎟 Cantidad de boletas: ${quantity}\n\n¿Me compartes los pasos para completar la donación? 💚`;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedMessage}`;
}
