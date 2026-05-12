import Header from "./components/Header";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import AgencySlider from "./components/AgencySlider";
import DemandSection from "./components/DemandSection";

function App() {
  return (
    <main className="relative min-h-screen bg-white">

      <Header />
      <Banner />
      <AgencySlider />
      <DemandSection />
      
      <Footer />
    </main>
  );
}

export default App;
