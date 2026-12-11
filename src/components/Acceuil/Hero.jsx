
import AbstractVisual from "./AbstractVisual";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="overflow-hidden bg-gradient-to-br from-white via-violet-50/50 to-sky-50"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:gap-8 md:py-24 lg:px-8">
        <div className="text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 text-xs font-semibold text-violet-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-violet-500" />
            Une nouvelle façon de gérer ses emails
          </span>

          <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Une boîte mail
            <span className="block text-violet-600">claire. Enfin.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-slate-600 md:mx-0 md:text-lg">
            Retrouvez une messagerie organisée et plus agréable à utiliser.
            Avec Triamail, faites de la place pour l'essentiel.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <a
              href="#essai"
              className="rounded-full bg-violet-600 px-7 py-4 text-center font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 hover:bg-violet-700"
            >
              Commencer gratuitement
            </a>
            <a
              href="#modeles"
              className="rounded-full border border-slate-200 bg-white px-7 py-4 text-center font-semibold text-slate-700 transition hover:border-violet-300 hover:text-violet-700"
            >
              Découvrir les modèles
            </a>
          </div>

          <p className="mt-5 text-xs text-slate-400">
            Essai gratuit de 14 jours · Sans engagement
          </p>
        </div>

        <AbstractVisual />
      </div>
    </section>
  );
}
