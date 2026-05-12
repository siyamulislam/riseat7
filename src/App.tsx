import Header from "./components/Header";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import AgencySlider from "./components/AgencySlider";
import DemandSection from "./components/DemandSection";
import FeaturedWork from "./components/FeaturedWork";
import ServicesSection from "./components/ServicesSection";

function App() {
  return (
    <main className="relative min-h-screen bg-white">

      <Header />
      <Banner />
      <AgencySlider />
      <DemandSection />
      <FeaturedWork />
       <ServicesSection />
      <Footer />
    </main>
  );
}

export default App;
