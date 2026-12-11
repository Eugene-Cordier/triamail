
import { Link } from "react-router-dom";

function PricingCard({ offer }) {
  return (
    <article
      className={`relative flex flex-col rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
        offer.highlighted
          ? "border-violet-500 bg-white shadow-xl shadow-violet-100"
          : "border-slate-200 bg-white"
      }`}
    >
      {offer.highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-violet-600 px-4 py-1 text-xs font-semibold text-white">
          Le plus populaire
        </span>
      )}

      <h2 className="text-xl font-bold text-slate-900">
        {offer.name}
      </h2>

      <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
        {offer.description}
      </p>

      <div className="my-6">
        <span className="text-4xl font-bold tracking-tight text-slate-900">
          {offer.price}
        </span>
        {offer.period && (
          <span className="ml-1 text-sm text-slate-500">
            {offer.period}
          </span>
        )}
      </div>

      <Link
        to={offer.link}
        className={`mb-7 rounded-xl px-5 py-3 text-center text-sm font-semibold transition ${
          offer.highlighted
            ? "bg-violet-600 text-white hover:bg-violet-700"
            : "border border-slate-200 text-slate-700 hover:border-violet-300 hover:text-violet-700"
        }`}
      >
        {offer.button}
      </Link>

      <div className="border-t border-slate-100 pt-6">
        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Ce qui est inclus
        </p>

        <ul className="space-y-4">
          {offer.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-slate-600">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700">
                ✓
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default PricingCard;
