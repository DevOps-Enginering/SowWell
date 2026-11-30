export function TextField({ label, error, ...inputProps }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input aria-invalid={error ? 'true' : 'false'} {...inputProps} />
      {error ? <span className="field-error">{error}</span> : null}
    </label>
  )
}
