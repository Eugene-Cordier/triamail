
function DevisInput({
  name,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
}) {
  const inputClass = `
    mt-2 w-full rounded-xl border bg-white px-4 py-3
    text-sm text-slate-800 outline-none transition
    placeholder:text-slate-400
    focus:border-violet-400 focus:ring-4 focus:ring-violet-100
    ${error ? "border-red-400" : "border-slate-200"}
  `;

  return (
    <div>
      <label
        htmlFor={name}
        className="text-sm font-semibold text-slate-700"
      >
        {label} *
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputClass}
      />

      {error && (
        <p id={`${name}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default DevisInput;
