
import Header from "@components/Header";
import Footer from "@components/Footer";
import PricingCard from "@components/Tarifs/PricingCard";
import { offers } from "@data/offers";

function Tarifs() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main>
        {/* Introduction */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-blue-50 px-5 py-16 sm:py-20 lg:py-24">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-violet-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-violet-700">
              Nos tarifs
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Une offre adaptée à{" "}
              <span className="bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent">
                vos besoins.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Que vous soyez particulier ou professionnel, découvrez
              la formule Triamail qui vous correspond.
            </p>
          </div>
        </section>

        {/* Offres */}
        <section className="px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 text-center">
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Choisissez votre formule
              </h2>
              <p className="mt-3 text-sm text-slate-500 sm:text-base">
                Des tarifs simples et transparents.
              </p>
            </div>

            <div className="grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {offers.map((offer) => (
                <PricingCard key={offer.id} offer={offer} />
              ))}
            </div>

            <p className="mt-8 text-center text-xs leading-5 text-slate-400">
              Les tarifs affichés sont ceux de notre grille tarifaire.
              Les modalités précises sont à confirmer selon l'offre.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="px-5 pb-16">
          <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-violet-700 to-blue-600 px-6 py-12 text-center sm:px-12 sm:py-16">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Besoin d'une solution personnalisée ?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-violet-100 sm:text-base">
              Notre offre Entreprise peut être adaptée à votre
              organisation et à la taille de votre équipe.
            </p>

            <a
              href="/devis"
              className="mt-8 inline-flex rounded-xl bg-white px-6 py-3 font-semibold text-violet-700 transition hover:bg-violet-50"
            >
              Contacter notre équipe
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Tarifs;
