const TYPES = ["Quiz", "Lab", "Assignment", "Midterm", "Final"];

function today() {
  return new Date().toISOString().slice(0, 10);
}

const rules = {
  course(value) {
    return /^[A-Z]{3,4}\d{3}$/.test(value.trim().toUpperCase())
      ? ""
      : "Enter a valid course code, such as CIT331.";
  },
  type(value) {
    return TYPES.includes(value) ? "" : "Choose an assessment type.";
  },
  obtained(value) {
    if (value.trim() === "" || !Number.isFinite(Number(value))) {
      return "Enter a valid number of marks obtained.";
    }
    return Number(value) >= 0 ? "" : "Marks obtained cannot be negative.";
  },
  total(value) {
    const total = Number(value);
    return value.trim() !== "" && Number.isInteger(total) && total >= 1 && total <= 200
      ? ""
      : "Total marks must be a whole number from 1 to 200.";
  },
  date(value) {
    return value !== "" && value <= today()
      ? ""
      : "Choose a valid date that is not in the future.";
  }
};

function validateRecord(data) {
  const errors = {};

  Object.entries(rules).forEach(([field, validate]) => {
    const message = validate(String(data[field] ?? ""));
    if (message) errors[field] = message;
  });

  if (!errors.obtained && !errors.total && Number(data.obtained) > Number(data.total)) {
    errors.obtained = "Marks obtained cannot be more than the total.";
  }

  return errors;
}
