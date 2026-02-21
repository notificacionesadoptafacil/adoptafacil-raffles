import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

export default function FaqSection() {
    const faqs = [
        {
            question: "¿Cómo se elige al ganador?",
            answer: "El ganador se elige mediante un sorteo transparente en vivo a través de nuestras redes sociales una vez se vendan todas las boletas de la meta."
        },
        {
            question: "¿Puedo comprar más de una boleta?",
            answer: "¡Por supuesto! Puedes comprar todas las boletas que desees. Entre más boletas tengas, más oportunidades tienes de ganar y más ayudas a los peluditos."
        },
        {
            question: "¿Qué métodos de pago aceptan?",
            answer: "Aceptamos pagos a través de transferencia bancaria, Nequi y Daviplata. Toda la información de pago se te proporcionará por WhatsApp al seleccionar tu aporte."
        }
    ];

    return (
        <section className="w-full py-20 px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">Preguntas Frecuentes</h2>
                    <p className="text-muted-foreground md:text-lg">Todo lo que necesitas saber sobre nuestras rifas solidarias.</p>
                </div>
                <Accordion type="single" collapsible className="w-full bg-card border rounded-2xl px-6 py-2 shadow-sm">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="border-b last:border-0">
                            <AccordionTrigger className="text-left text-lg font-semibold py-4 hover:no-underline">{faq.question}</AccordionTrigger>
                            <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-4">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    )
}
