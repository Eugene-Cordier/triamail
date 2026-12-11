
import { useState } from "react";
import { validateDevisForm } from "@utils/devisValidation";

const initialForm = {
  company: "",
  name: "",
  email: "",
  employees: "",
  need: "",
};

function useDevisForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateDevisForm(form);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    // Démonstration : aucune donnée n'est envoyée.
    setSubmitted(true);
  }

  function resetForm() {
    setForm(initialForm);
    setErrors({});
    setSubmitted(false);
  }

  return {
    form,
    errors,
    submitted,
    handleChange,
    handleSubmit,
    resetForm,
  };
}

export default useDevisForm;
