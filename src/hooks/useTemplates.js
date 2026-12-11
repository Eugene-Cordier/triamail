
import { useMemo, useState } from "react";
import { templates, categories } from "@data/templates";

function useTemplates() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tous");

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const normalizedSearch = search.trim().toLowerCase();

      const matchesCategory =
        activeCategory === "Tous" ||
        template.category === activeCategory;

      const matchesSearch =
        template.name.toLowerCase().includes(normalizedSearch) ||
        template.description.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  function resetFilters() {
    setSearch("");
    setActiveCategory("Tous");
  }

  return {
    search,
    setSearch,
    activeCategory,
    setActiveCategory,
    filteredTemplates,
    categories,
    resetFilters,
  };
}

export default useTemplates;
