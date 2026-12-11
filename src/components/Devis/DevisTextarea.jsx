
function DevisTextarea({ value, onChange, error }) {
  return (
    <div>
      <label
        htmlFor="need"
        className="text-sm font-semibold text-slate-700"
      >
        Présentez-nous votre besoin
      </label>

      <textarea
        id="need"
        name="need"
        rows={4}
        value={value}
        onChange={onChange}
        placeholder="Décrivez votre organisation et vos attentes..."
        className={`mt-2 w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100 ${
          error ? "border-red-400" : "border-slate-200"
        }`}
      />

      {error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}

export default DevisTextarea;
