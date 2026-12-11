
function TemplateCard({ template }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50 sm:p-6">

      <div className="mb-5 flex items-center justify-between">
        <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
          {template.category}
        </span>

        <span className="text-xs font-medium text-slate-400">
          Popularité : {template.popularity}%
        </span>
      </div>

      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-blue-100 text-violet-700">
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16v12H4z M4 7l8 6 8-6"
          />
        </svg>
      </div>

      <h3 className="mb-2 text-lg font-bold text-slate-900">
        {template.name}
      </h3>

      <p className="mb-6 flex-1 text-sm leading-6 text-slate-500">
        {template.description}
      </p>

      <div className="flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs text-slate-400">
          {template.profile}
        </span>

        <span className="text-sm font-semibold text-violet-700">
          Modèle de tri →
        </span>
      </div>
    </article>
  );
}

export default TemplateCard;
