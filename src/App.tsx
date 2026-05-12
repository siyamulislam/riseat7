import Header from "./components/Header";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import AgencySlider from "./components/AgencySlider";
import DemandSection from "./components/DemandSection";
import FeaturedWork from "./components/FeaturedWork";
import ServicesSection from "./components/ServicesSection";
import ChasingConsumers from "./components/ChasingConsumers";
import LegacySection from "./components/LegacySection";
import WhatsNew from "./components/WhatsNew";
import CallToAction from "./components/CallToAction";

function App() {
  return (
    <main className="relative min-h-screen bg-white">
      <Header />
      <Banner />
      <AgencySlider />
      <DemandSection />
      <FeaturedWork />
      <ServicesSection />
      <ChasingConsumers />
      <LegacySection />
      <WhatsNew />
      <CallToAction /> 
      <Footer />
    </main>
  );
}

export default App;
