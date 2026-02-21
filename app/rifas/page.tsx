import HeroSection from "@/components/HeroSection";
import RaffleCard from "@/components/RaffleCard";
import HowItWorks from "@/components/HowItWorks";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import fs from "fs";
import path from "path";

// Fetch data statically
async function getActiveRaffle() {
    const filePath = path.join(process.cwd(), "data", "raffles.json");
    const fileContents = fs.readFileSync(filePath, "utf8");
    const raffles = JSON.parse(fileContents);

    return raffles.find((r: any) => r.status === "active");
}

export default async function RifasPage() {
    const activeRaffle = await getActiveRaffle();

    if (!activeRaffle) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
                <h1 className="text-3xl font-bold mb-2">No hay rifas activas</h1>
                <p className="text-muted-foreground">Vuelve pronto para ayudar a más peluditos.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col w-full min-h-screen relative overflow-hidden bg-background">
            <HeroSection />

            <div className="relative z-10 -mt-10 px-4">
                <RaffleCard raffle={activeRaffle} />
            </div>

            <HowItWorks />
            <FaqSection />
            <Footer />
        </div>
    );
}
