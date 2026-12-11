
import { Link } from "react-router-dom";

function DevisInfo() {
  const benefits = [
    {
      title: "Une offre adaptée",
      description: "Une formule pensée selon la taille et les besoins de votre entreprise.",
      icon: "01",
    },
    {
      title: "Un accompagnement dédié",
      description: "Échangez avec notre équipe pour définir votre projet.",
      icon: "02",
    },
    {
      title: "Une tarification personnalisée",
      description: "Un devis adapté à votre organisation.",
      icon: "03",
    },
  ];

  return (
    <div className="flex flex-col">
      <span className="mb-5 w-fit rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-violet-700">
        Offre Entreprise
      </span>

      <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
        Organisez vos emails à l'échelle de votre équipe.
      </h2>

      <p className="mt-5 text-base leading-7 text-slate-600">
        Chaque entreprise a ses propres besoins. Présentez-nous votre
        organisation et vos attentes pour obtenir une proposition adaptée.
      </p>

      <div className="mt-9 space-y-6">
        {benefits.map((benefit) => (
          <div key={benefit.icon} className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-sm font-bold text-violet-700">
              {benefit.icon}
            </div>

            <div>
              <h3 className="font-semibold text-slate-900">
                {benefit.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                {benefit.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5">
        <p className="text-sm font-semibold text-slate-900">
          Vous souhaitez comparer nos formules ?
        </p>

        <Link
          to="/tarifs"
          className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-violet-700 hover:text-violet-900"
        >
          Consulter nos tarifs
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}

export default DevisInfo;
