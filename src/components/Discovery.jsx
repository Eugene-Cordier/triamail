
export default function Discovery() {
  return (
    <section id="modeles" className="bg-slate-50 px-5 py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-violet-600">
            La bibliothèque Triamail
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Un tri qui s'adapte à votre quotidien.
          </h2>

          <p className="mt-5 leading-7 text-slate-600">
            Que vous soyez indépendant, salarié ou responsable d'une équipe,
            découvrez des modèles de tri conçus pour répondre à différents besoins.
          </p>

          <a
            href="/bibliotheque"
            className="mt-8 inline-flex rounded-full bg-violet-600 px-7 py-4 font-semibold text-white transition hover:bg-violet-700"
          >
            Explorer la bibliothèque
            <span className="ml-3">→</span>
          </a>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-700 p-6 text-white shadow-xl shadow-violet-200 sm:p-10">
          <p className="text-sm font-medium text-violet-200">
            EXEMPLE DE MODÈLE
          </p>

          <div className="mt-6 rounded-2xl bg-white p-5 text-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Profil professionnel</h3>
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                Populaire
              </span>
            </div>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Un exemple de modèle pour organiser les emails liés à votre activité.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-violet-100 px-3 py-2 text-xs font-medium text-violet-700">
                Professionnel
              </span>
              <span className="rounded-full bg-sky-100 px-3 py-2 text-xs font-medium text-sky-700">
                Prioritaire
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600">
                Organisation
              </span>
            </div>
          </div>

          <p className="mt-5 text-sm text-violet-100">
            Des exemples de modèles à découvrir dans notre bibliothèque.
          </p>
        </div>
      </div>
    </section>
  );
}
