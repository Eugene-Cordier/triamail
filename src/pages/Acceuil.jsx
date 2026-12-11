
import Header from "@components/Header";
import Footer from "@components/Footer";
import Hero from "@/components/Acceuil/Hero";
import Benefits from "@/components/Acceuil/Benefits";
import Discovery from "@/components/Acceuil/Discovery";

export default function Acceuil() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Discovery />
      </main>
      <Footer />
    </>
  );
}
