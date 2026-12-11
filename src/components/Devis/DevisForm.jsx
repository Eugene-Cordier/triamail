
import { useState } from "react";

const initialForm = {
  company: "",
  name: "",
  email: "",
  employees: "",
  need: "",
};

const inputClass =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100";

function DevisForm() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    // Démonstration uniquement : aucune donnée n'est envoyée.
    setSubmitted(true);
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Parlons de votre projet
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Complétez les informations ci-dessous pour préparer votre demande.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="company" className="text-sm font-semibold text-slate-700">
            Nom de l'entreprise *
          </label>
          <input
            id="company"
            name="company"
            type="text"
            required
            value={form.company}
            onChange={handleChange}
            placeholder="Ex. : Entreprise Dupont"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="name" className="text-sm font-semibold text-slate-700">
            Votre nom *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Prénom et nom"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-semibold text-slate-700">
            Adresse email professionnelle *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="vous@entreprise.fr"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="employees" className="text-sm font-semibold text-slate-700">
            Taille de votre équipe *
          </label>
          <select
            id="employees"
            name="employees"
            required
            value={form.employees}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Sélectionnez une taille</option>
            <option value="1 à 5 personnes">1 à 5 personnes</option>
            <option value="6 à 10 personnes">6 à 10 personnes</option>
            <option value="11 à 25 personnes">11 à 25 personnes</option>
            <option value="26 à 50 personnes">26 à 50 personnes</option>
            <option value="Plus de 50 personnes">Plus de 50 personnes</option>
          </select>
        </div>

        <div>
          <label htmlFor="need" className="text-sm font-semibold text-slate-700">
            Présentez-nous votre besoin
          </label>
          <textarea
            id="need"
            name="need"
            rows="4"
            value={form.need}
            onChange={handleChange}
            placeholder="Décrivez votre organisation et vos attentes..."
            className={`${inputClass} resize-y`}
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-700 focus:outline-none focus:ring-4 focus:ring-violet-200"
        >
          Préparer ma demande
          <span className="ml-2" aria-hidden="true">→</span>
        </button>

        {submitted && (
          <div
            role="status"
            className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800"
          >
            Démonstration : les champs ont été validés, mais aucune demande
            n'a été envoyée. Un service d'envoi devra être connecté pour
            recevoir les demandes de devis.
          </div>
        )}

        <p className="text-center text-xs leading-5 text-slate-400">
          Les champs marqués d'un astérisque sont obligatoires.
        </p>
      </form>
    </div>
  );
}

export default DevisForm;
