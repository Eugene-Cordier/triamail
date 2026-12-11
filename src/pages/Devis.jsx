
import Header from "@components/Header";
import Footer from "@components/Footer";
import DevisInfo from "@components/devis/DevisInfo";
import DevisForm from "@components/devis/DevisForm";

function Devis() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main>
        {/* Introduction */}
        <section className="bg-gradient-to-br from-violet-50 via-white to-blue-50 px-5 py-14 sm:py-16">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex rounded-full border border-violet-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-violet-700">
              Parlons ensemble
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Construisons votre{" "}
              <span className="bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent">
                solution sur mesure.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Vous souhaitez équiper votre équipe avec Triamail ?
              Présentez-nous votre projet.
            </p>
          </div>
        </section>

        {/* Contenu principal */}
        <section className="px-5 py-14 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <DevisInfo />
            </div>

            <DevisForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Devis;
