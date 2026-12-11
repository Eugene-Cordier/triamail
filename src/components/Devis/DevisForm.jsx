
import useDevisForm from "@hooks/useDevisForm";

import DevisInput from "@components/devis/DevisInput";
import DevisTextarea from "@components/devis/DevisTextarea";

import {
  devisTextFields,
  employeeOptions,
} from "@data/devisFields";

function DevisForm() {
    const {
    form,
    errors,
    submitted,
    handleChange,
    handleSubmit,
    resetForm,
  } = useDevisForm();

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
        {devisTextFields.map((field) => (
          <DevisInput
            key={field.name}
            {...field}
            value={form[field.name]}
            onChange={handleChange}
            error={errors[field.name]}
          />
        ))}

        <div>
            <label
            htmlFor="employees"
            className="text-sm font-semibold text-slate-700"
            >
                Taille de votre équipe *
            </label>
           <select
            id="employees"
            name="employees"
            required
            value={form.employees}
            onChange={handleChange}
            aria-invalid={Boolean(errors.employees)}
            aria-describedby={
              errors.employees ? "employees-error" : undefined
            }
            className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100 ${
              errors.employees ? "border-red-400" : "border-slate-200"
            }`}
            >
                <option value="">Sélectionnez une taille</option>
                {employeeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
           </select>
           {errors.employees && (
            <p id="employees-error" className="mt-1 text-xs text-red-600">
              {errors.employees}
            </p>
          )}
        </div>

        <DevisTextarea
          value={form.need}
          onChange={handleChange}
          error={errors.need}
        />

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
            Les champs ont été validés. Aucune demande n'a cependant été
            envoyée : le service d'envoi n'est pas encore connecté.

            <button
              type="button"
              onClick={resetForm}
              className="mt-3 block font-semibold underline"
            >
              Réinitialiser le formulaire
            </button>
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
