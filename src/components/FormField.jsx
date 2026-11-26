function FormField({
  label,
  type = "text",
  placeholder,
  registration,
  error,
}) {
  const fieldId = registration.name;

  return (
    <div className="form-field">
      <label htmlFor={fieldId}>
        {label}
      </label>

      <input
        id={fieldId}
        type={type}
        placeholder={placeholder}
        {...registration}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : undefined}
      />

      {error && (
        <p
          className="field-error"
          id={`${fieldId}-error`}
          role="alert"
        >
          {error.message}
        </p>
      )}
    </div>
  );
}

export default FormField;