import { siteConfig } from "@/config/site";
import { FaPaw, FaWhatsapp, FaHeart } from "react-icons/fa";

export default function HowItWorks() {
    const steps = [
        {
            title: "Elige la Rifa",
            description: "Conoce la historia del peludito que estás ayudando.",
            icon: <FaPaw className="w-8 h-8 text-blue-500" />
        },
        {
            title: "Selecciona Boletas",
            description: "Escoge la cantidad de boletas que deseas adquirir.",
            icon: <FaWhatsapp className="w-8 h-8 text-green-500" />
        },
        {
            title: "Haz tu Donación",
            description: "Completa el pago vía WhatsApp de forma segura.",
            icon: <FaHeart className="w-8 h-8 text-rose-500" />
        }
    ];

    return (
        <section className="w-full py-16 px-4 md:px-6 bg-muted/30">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">¿Cómo Funciona?</h2>
                    <p className="text-muted-foreground md:text-lg">Tres simples pasos para hacer la diferencia.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl bg-background border shadow-sm relative z-10 hover:shadow-md transition-shadow">
                            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-2">
                                {step.icon}
                            </div>
                            <h3 className="text-xl font-bold">{step.title}</h3>
                            <p className="text-muted-foreground">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
