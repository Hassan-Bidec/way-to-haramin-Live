import Image from "next/image";
import Hero from "./components/hero";
import Simple from "./components/simple";
import Vehicle from "./components/Vehicle";
import TrustWay from "./components/TrustWay";
import AgentGroup from "./components/AgentGroup";
import Travelers from "./components/Travelers";
import Footer from "./components/Footer";
import Newsfeed from "./components/newsfeed";
import TrustedPartner from "./components/TrustedPartner";
import Navbar from "./components/Navbar";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Simple />
      <Vehicle />
      {/* <TrustWay /> */}
      {/* <AgentGroup /> */}
      <Newsfeed limit={4} />
      {/* <Travelers /> */}
      <TrustedPartner />
      <Footer />
    </>
  );
}

