
export function validateDevisForm(form) {
  const errors = {};

  if (!form.company.trim()) {
    errors.company = "Le nom de l'entreprise est obligatoire.";
  }

  if (!form.name.trim()) {
    errors.name = "Votre nom est obligatoire.";
  }

  if (!form.email.trim()) {
    errors.email = "Votre adresse email est obligatoire.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Veuillez saisir une adresse email valide.";
  }

  if (!form.employees) {
    errors.employees = "Veuillez sélectionner la taille de votre équipe.";
  }

  return errors;
}
