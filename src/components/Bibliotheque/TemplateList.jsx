
import TemplateCard from "@components/Bibliotheque/TemplateCard";

function TemplateList({ templates, onReset }) {
  if (templates.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
        <h3 className="text-lg font-semibold text-slate-900">
          Aucun modèle trouvé
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Essayez un autre mot-clé ou une autre catégorie.
        </p>

        <button
          onClick={onReset}
          className="mt-5 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
        >
          Réinitialiser les filtres
        </button>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-5 text-sm text-slate-500">
        <strong className="text-slate-900">
          {templates.length}
        </strong>{" "}
        modèle(s) trouvé(s)
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
          />
        ))}
      </div>
    </div>
  );
}

export default TemplateList;
