import { siteConfig } from "@/config/site"
import { FaHeart } from "react-icons/fa"

export default function Footer() {
    return (
        <footer className="w-full py-10 text-center border-t bg-muted/20">
            <div className="flex flex-col items-center justify-center space-y-4 max-w-5xl mx-auto px-4">
                <h3 className="text-xl font-bold tracking-tight">{siteConfig.name}</h3>
                <p className="text-muted-foreground max-w-md mx-auto">{siteConfig.description}</p>
                <p className="flex items-center text-muted-foreground mt-4 font-medium">
                    Hecho con <FaHeart className="mx-2 text-rose-500 animate-pulse" /> para ayudar
                </p>
                <div className="w-full h-px bg-border my-6"></div>
                <p className="text-sm text-muted-foreground/60 pb-4">
                    © {new Date().getFullYear()} {siteConfig.name}. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    )
}
