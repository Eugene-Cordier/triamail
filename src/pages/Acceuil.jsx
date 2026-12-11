
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Discovery from "./components/Discovery";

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
