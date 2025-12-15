const FloatingInput = ({
  label,
  textarea = false,
  select = false,
  options = [],
  error,
  formName,   // Google Forms entry ID
  id,
  ...props
}) => {
  const handleSelectChange = (e) => {
    if (e.target.value) {
      e.target.setAttribute("data-has-value", "true");
    } else {
      e.target.removeAttribute("data-has-value");
    }
    props.onChange(e);
  };

  const inputId = id || props.name;

  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      {/* VISIBLE FIELD (REACT CONTROLLED) */}
      {textarea ? (
        <textarea
          id={inputId}
          placeholder=" "
          {...props}
        />
      ) : select ? (
        <select
          id={inputId}     
          {...props}                 // name="usage", value, onChange
          onChange={handleSelectChange}
          onBlur={props.onBlur}
        >
          <option value="" disabled hidden />
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : (
        <input placeholder=" "  id={inputId} {...props} />
      )}

      <label htmlFor={inputId} >{label}</label>

      {/* {error && <span className="error-text">{error}</span>} */}
      {error && (
        <span className="error-text" style={{ pointerEvents: "none" }}>
          {error}
        </span>
      )}
      {/* HIDDEN FIELD (GOOGLE FORM SUBMISSION) */}
      <input type="hidden" name={formName} value={props.value || ""} />
    </div>
  );
};

export default FloatingInput;
