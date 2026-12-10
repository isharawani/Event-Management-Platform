
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import "./RegistrationFormBuilder.css";

const initialFields = [
  {
    label: "Full Name",
    type: "shortText",
    placeholder: "Enter your full name",
    isRequired: true,
    options: [],
    order: 1
  },
  {
    label: "Email Address",
    type: "email",
    placeholder: "Enter your email",
    isRequired: true,
    options: [],
    order: 2
  },
  {
    label: "Phone Number",
    type: "phone",
    placeholder: "Enter your phone number",
    isRequired: true,
    options: [],
    order: 3
  }
];

const fieldTypes = [
  "shortText",
  "longText",
  "email",
  "phone",
  "number",
  "dropdown",
  "radio",
  "checkbox",
  "date"
];

function RegistrationFormBuilder() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formTitle, setFormTitle] = useState("");
  const [description, setDescription] = useState("");
  const [fields, setFields] = useState(initialFields);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadForm = async () => {
      try {
        const response = await api.get(`/registration-forms/${id}`);
        const savedForm = response.data.registrationForm;

        if (savedForm) {
          setFormTitle(savedForm.formTitle || "");
          setDescription(savedForm.description || "");
          setFields(
            savedForm.fields?.length
              ? savedForm.fields.map((field) => ({
                  ...field,
                  type: field.fieldType || field.type
                }))
              : initialFields
          );
        }
      } catch (err) {
        if (err.response?.status !== 404) {
          setError(
            err.response?.data?.message || "Unable to load registration form."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    loadForm();
  }, [id]);

  const updateField = (index, property, value) => {
    const updated = [...fields];
    updated[index] = {
      ...updated[index],
      [property]: value
    };
    setFields(updated);
  };

  const addField = () => {
    setFields([
      ...fields,
      {
        label: "",
        type: "shortText",
        placeholder: "",
        isRequired: false,
        options: [],
        order: fields.length + 1
      }
    ]);
  };

  const removeField = (index) => {
    setFields(
      fields
        .filter((_, i) => i !== index)
        .map((field, i) => ({ ...field, order: i + 1 }))
    );
  };

  const updateOptions = (index, value) => {
    updateField(
      index,
      "options",
      value.split(",").map((option) => option.trim()).filter(Boolean)
    );
  };

  const handleSave = async () => {
    if (!formTitle.trim()) {
      setError("Please enter a registration form title.");
      return;
    }

    if (fields.some((field) => !field.label.trim())) {
      setError("Please provide a label for every field.");
      return;
    }

    if (
      fields.some(
        (field) =>
          ["dropdown", "radio", "checkbox"].includes(field.type) &&
          (!field.options || field.options.length === 0)
      )
    ) {
      setError("Add at least one option to every choice field.");
      return;
    }

    setSaving(true);
    setError("");

    const payload = {
      formTitle,
      description,
      fields: fields.map((field, index) => ({
        label: field.label,
        fieldType: field.type,
        placeholder: field.placeholder || "",
        isRequired: field.isRequired,
        options: field.options || [],
        order: index + 1
      }))
    };    

    try {
      try {
        await api.get(`/registration-forms/${id}`);
        await api.put(`/registration-forms/${id}`, payload);
      } catch (err) {
        if (err.response?.status === 404) {
          await api.post(`/registration-forms/${id}`, payload);
        } else {
          throw err;
        }
      }

      alert("Registration form saved successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save registration form."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading registration form...</p>;

  return (
    <div className="registration-builder-page">
      <main className="registration-builder-content">
        <button
          className="registration-back-button"
          onClick={() => navigate(`/events/${id}`)}
        >
          ← Back to Event
        </button>

        <div className="registration-builder-header">
          <div>
            <h1>Registration Form Builder</h1>
            <p>Create custom questions for event participants.</p>
          </div>
        </div>

        {error && <p className="registration-error">{error}</p>}

        <section className="registration-builder-card">
          <h2>Form Information</h2>

          <div className="registration-field">
            <label>Form Title</label>
            <input
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
              placeholder="Event Registration Form"
            />
          </div>

          <div className="registration-field">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell participants about this registration form."
            />
          </div>
        </section>

        <section className="registration-builder-card">
          <div className="registration-section-header">
            <h2>Custom Form Fields</h2>
            <button
              className="registration-add-button"
              onClick={addField}
            >
              + Add Field
            </button>
          </div>

          {fields.map((field, index) => (
            <div className="registration-field-card" key={index}>
              <div className="registration-field-heading">
                <h3>Field {index + 1}</h3>
                <button
                  className="registration-remove-button"
                  onClick={() => removeField(index)}
                >
                  Remove
                </button>
              </div>

              <div className="registration-field-grid">
                <div className="registration-field">
                  <label>Field Label</label>
                  <input
                    value={field.label}
                    onChange={(e) =>
                      updateField(index, "label", e.target.value)
                    }
                    placeholder="Enter field label"
                  />
                </div>

                <div className="registration-field">
                  <label>Field Type</label>
                  <select
                    value={field.type}
                    onChange={(e) =>
                      updateField(index, "type", e.target.value)
                    }
                  >
                    {fieldTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="registration-field">
                  <label>Placeholder</label>
                  <input
                    value={field.placeholder || ""}
                    onChange={(e) =>
                      updateField(index, "placeholder", e.target.value)
                    }
                    placeholder="Enter placeholder"
                  />
                </div>

                {["dropdown", "radio", "checkbox"].includes(field.type) && (
                  <div className="registration-field">
                    <label>Options (comma separated)</label>
                    <input
                      value={(field.options || []).join(", ")}
                      onChange={(e) =>
                        updateOptions(index, e.target.value)
                      }
                      placeholder="Beginner, Intermediate, Advanced"
                    />
                  </div>
                )}
              </div>

              <label className="registration-required">
                <input
                  type="checkbox"
                  checked={field.isRequired}
                  onChange={(e) =>
                    updateField(index, "isRequired", e.target.checked)
                  }
                />
                Required field
              </label>
            </div>
          ))}

          <button
            className="registration-add-button"
            onClick={addField}
          >
            + Add Another Field
          </button>
        </section>

        <div className="registration-actions">
          <button
            className="registration-save-button"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Registration Form"}
          </button>
        </div>
      </main>
    </div>
  );
}

export default RegistrationFormBuilder;
