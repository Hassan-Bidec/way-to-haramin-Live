import Hero from "../components/hero";
import TrustWay from "../components/TrustWay";
import AgentGroup from "../components/AgentGroup";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const dynamic = "force-dynamic";

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <Hero />

            {/* Add extra top padding to separate from Hero */}
            <div className="px-4 md:px-8 lg:px-16 pt-24 pb-12 space-y-12">
                <TrustWay />
                <AgentGroup />
            </div>

            <Footer />
        </>
    );
}