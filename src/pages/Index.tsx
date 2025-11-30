import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyChoose from "@/components/WhyChoose";
import ProofVideo from "@/components/ProofVideo";
import Packages from "@/components/Packages";
import PaymentMethods from "@/components/PaymentMethods";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <WhyChoose />
      <ProofVideo />
      <Packages />
      <PaymentMethods />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
