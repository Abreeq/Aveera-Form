import { useState } from "react";
import FloatingInput from "./FloatingInput";
import CONFIG from "../config/aveera.config";
import "../styles/aveera.css";

const initialState = {
  name: "",
  phone: "",
  email: "",
  company: "",
  usage: "",
  message: "",
};

const AveeraLaunch = () => {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState({});

  /* ---------- VALIDATION ---------- */
  const validate = (data) => {
    const err = {};

    if (!data.name.trim()) err.name = "Name is required";

    if (!data.phone.trim()) err.phone = "Phone is required";
    else if (!/^\d{7,15}$/.test(data.phone))
      err.phone = "Enter a valid phone number";

    if (!data.email.trim()) err.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      err.email = "Enter a valid email address";

    if (!data.usage) err.usage = "Please select usage type";

    return err;
  };

  const errorsNow = validate(form);
  const isFormValid = Object.keys(errorsNow).length === 0;

  /* ---------- HANDLERS ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setTouched({
      name: true,
      phone: true,
      email: true,
      usage: true,
    });

    if (!isFormValid) {
      setErrors(errorsNow);
      return;
    }

    try {
      setSubmitting(true);

      await fetch(CONFIG.googleForm.actionURL, {
        method: "POST",
        mode: "no-cors",
        body: new FormData(e.target),
      });

      setSubmitted(true);
      setForm(initialState);
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------- UI ---------- */
  return (
    <div className="aveera-wrapper">
      <div className="bg-gradient" />
      <div className="bg-pattern" />
       
      <div className="form-container">
        <h4 className="heading">Aveera.sa</h4>
        <div className="glass-card">
          <div className="logo-wrapper">
            <img src="/logo.svg" alt="Aveera Logo" />
          </div>

          <h1>Contact Us</h1>

          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate>
              <FloatingInput
                label="Name *"
                name="name"
                value={form.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.name && errorsNow.name}
                formName={CONFIG.googleForm.fields.name}
              />

              <FloatingInput
                label="Phone *"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.phone && errorsNow.phone}
                formName={CONFIG.googleForm.fields.phone}
              />

              <FloatingInput
                label="Email *"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email && errorsNow.email}
                formName={CONFIG.googleForm.fields.email}
              />

              <FloatingInput
                label="Company"
                name="company"
                value={form.company}
                onChange={handleChange}
                formName={CONFIG.googleForm.fields.company}
              />

            <FloatingInput
              label="Usage Type *"
              select
              name="usage"                    // React state key
              value={form.usage}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.usage && errorsNow.usage}
              formName={CONFIG.googleForm.fields.usage}  // Google entry ID
              options={[
                "Offices",
                "Schools",
                "Healthcare",
                "Premium Hotels",
                "Fitness & Gyms",
                "HoReCa",
              ]}
            />


              <FloatingInput
                label="Message"
                textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                formName={CONFIG.googleForm.fields.message}
              />

              <button type="submit" disabled={submitting}>
                {submitting ? "Sending..." : "Send"}
              </button>
            </form>
          ) : (
            <div className="success">
              ✅ Thank you! We’ll contact you shortly.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AveeraLaunch;
