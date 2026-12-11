
function TemplateFilters({ categories, activeCategory, onCategoryChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
            activeCategory === category
              ? "bg-violet-600 text-white shadow-lg shadow-violet-200"
              : "border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default TemplateFilters;
