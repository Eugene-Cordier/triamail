
import { useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TemplateCard from "../components/templates/TemplateCard";
import TemplateFilters from "../components/templates/TemplateFilters";
import { templates, categories } from "../data/templates";

function Bibliotheque() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tous");

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const matchesCategory =
        activeCategory === "Tous" ||
        template.category === activeCategory;

      const matchesSearch =
        template.name.toLowerCase().includes(search.toLowerCase()) ||
        template.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main>
        {/* Introduction */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-blue-50 px-5 py-16 sm:py-20 lg:py-24">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />

          <div className="relative mx-auto max-w-6xl text-center">
            <span className="mb-5 inline-flex rounded-full border border-violet-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-violet-700">
              Bibliothèque Triamail
            </span>

            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Une organisation adaptée à{" "}
              <span className="bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent">
                votre quotidien.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Découvrez des modèles de tri conçus pour vous aider à mieux
              organiser vos emails et retrouver l'essentiel.
            </p>
          </div>
        </section>

        {/* Bibliothèque */}
        <section className="px-5 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl">

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Explorez nos modèles
              </h2>
              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                Trouvez une organisation qui correspond à vos besoins.
              </p>
            </div>

            {/* Recherche */}
            <div className="mb-6">
              <div className="relative">
                <svg
                  className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m16 16 4 4" />
                </svg>

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Rechercher un modèle..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                />
              </div>
            </div>

            {/* Filtres */}
            <div className="mb-8">
              <TemplateFilters
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />
            </div>

            {/* Résultats */}
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-slate-500">
                <strong className="text-slate-900">
                  {filteredTemplates.length}
                </strong>{" "}
                modèle(s) trouvé(s)
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTemplates.map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                />
              ))}
            </div>

            {filteredTemplates.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
                <h3 className="text-lg font-semibold text-slate-900">
                  Aucun modèle trouvé
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Essayez un autre mot-clé ou une autre catégorie.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("Tous");
                  }}
                  className="mt-5 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Appel à l'action */}
        <section className="px-5 pb-16">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-r from-violet-700 to-blue-600 px-6 py-12 text-center sm:px-12 sm:py-16">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Prêt à retrouver une boîte mail organisée ?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-violet-100 sm:text-base">
              Découvrez les offres Triamail et trouvez la formule adaptée
              à vos besoins.
            </p>

            <a
              href="/tarifs"
              className="mt-8 inline-flex rounded-xl bg-white px-6 py-3 font-semibold text-violet-700 transition hover:bg-violet-50"
            >
              Découvrir nos tarifs
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Bibliotheque;
