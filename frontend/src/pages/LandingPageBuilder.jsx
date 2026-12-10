
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import "./LandingPageBuilder.css";

const defaultSections = [
  { sectionType: "About", title: "About the Event", content: "", image: "", isVisible: true, order: 1 },
  { sectionType: "Schedule", title: "Event Schedule", content: "", image: "", isVisible: true, order: 2 },
  { sectionType: "Speakers", title: "Our Speakers", content: "", image: "", isVisible: true, order: 3 },
  { sectionType: "Sponsors", title: "Our Sponsors", content: "", image: "", isVisible: true, order: 4 },
  { sectionType: "Venue", title: "Event Venue", content: "", image: "", isVisible: true, order: 5 },
  { sectionType: "FAQs", title: "Frequently Asked Questions", content: "", image: "", isVisible: true, order: 6 },
  { sectionType: "Contact", title: "Contact Us", content: "", image: "", isVisible: true, order: 7 },
  { sectionType: "Highlights", title: "Event Highlights", content: "", image: "", isVisible: true, order: 8 }
];

function LandingPageBuilder() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    template: "Modern",
    heading: "",
    subheading: "",
    description: "",
    bannerImage: "",
    sections: defaultSections,
    theme: {
      primaryColor: "#426B50",
      backgroundColor: "#FFFFFF",
      fontFamily: "Arial"
    },
    isPublished: false
  });

  useEffect(() => {
    const loadLandingPage = async () => {
      try {
        const response = await api.get(`/landing-pages/${id}`);
        const page = response.data.landingPage;

        if (page) {
          setFormData({
            template: page.template || "Modern",
            heading: page.heading || "",
            subheading: page.subheading || "",
            description: page.description || "",
            bannerImage: page.bannerImage || "",
            sections: page.sections?.length ? page.sections : defaultSections,
            theme: {
              primaryColor: page.theme?.primaryColor || "#426B50",
              backgroundColor: page.theme?.backgroundColor || "#FFFFFF",
              fontFamily: page.theme?.fontFamily || "Arial"
            },
            isPublished: page.isPublished || false
          });
        }
      } catch (err) {
        if (err.response?.status !== 404) {
          setError(
            err.response?.data?.message || "Unable to load landing page."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    loadLandingPage();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleThemeChange = (e) => {
    setFormData({
      ...formData,
      theme: {
        ...formData.theme,
        [e.target.name]: e.target.value
      }
    });
  };

  const handleSectionChange = (index, field, value) => {
    const updatedSections = [...formData.sections];
    updatedSections[index] = {
      ...updatedSections[index],
      [field]: value
    };

    setFormData({ ...formData, sections: updatedSections });
  };

  const addSection = () => {
    const availableTypes = [
      "About", "Schedule", "Speakers", "Sponsors",
      "Venue", "FAQs", "Contact", "Highlights"
    ];

    const usedTypes = formData.sections.map(
      (section) => section.sectionType
    );

    const nextType = availableTypes.find(
      (type) => !usedTypes.includes(type)
    );

    if (!nextType) {
      alert("All available section types have been added.");
      return;
    }

    setFormData({
      ...formData,
      sections: [
        ...formData.sections,
        {
          sectionType: nextType,
          title: nextType,
          content: "",
          image: "",
          isVisible: true,
          order: formData.sections.length + 1
        }
      ]
    });
  };

  const removeSection = (index) => {
    const updatedSections = formData.sections
      .filter((_, i) => i !== index)
      .map((section, i) => ({ ...section, order: i + 1 }));

    setFormData({ ...formData, sections: updatedSections });
  };

  const handleSubmit = async (publish) => {
    setSaving(true);
    setError("");

    try {
      const payload = {
        ...formData,
        isPublished: publish
      };

      try {
        await api.get(`/landing-pages/${id}`);
        await api.put(`/landing-pages/${id}`, payload);
      } catch (err) {
        if (err.response?.status === 404) {
          await api.post(`/landing-pages/${id}`);
          await api.put(`/landing-pages/${id}`, payload);
        } else {
          throw err;
        }
      }

      setFormData(payload);
      alert(publish ? "Landing page published!" : "Landing page saved!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save landing page."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading landing page builder...</p>;

  return (
    <div className="landing-builder-page">
      <main className="landing-builder-content">
        <button
          className="landing-back-button"
          onClick={() => navigate(`/events/${id}`)}
        >
          ← Back to Event
        </button>

        <div className="landing-builder-header">
          <div>
            <h1>Landing Page Builder</h1>
            <p>Customize the public page for your event.</p>
          </div>
        </div>

        {error && <p className="landing-error">{error}</p>}

        <form
          className="landing-builder-form"
          onSubmit={(e) => e.preventDefault()}
        >
          <h2>Page Template</h2>

          <div className="landing-field">
            <label>Choose Template</label>
            <select
              name="template"
              value={formData.template}
              onChange={handleChange}
            >
              <option value="Modern">Modern</option>
              <option value="Professional">Professional</option>
              <option value="Minimal">Minimal</option>
            </select>
          </div>

          <h2>Event Content</h2>

          <div className="landing-field">
            <label>Main Heading</label>
            <input
              name="heading"
              value={formData.heading}
              onChange={handleChange}
              placeholder="Enter your event heading"
            />
          </div>

          <div className="landing-field">
            <label>Subheading</label>
            <input
              name="subheading"
              value={formData.subheading}
              onChange={handleChange}
              placeholder="A short tagline for your event"
            />
          </div>

          <div className="landing-field">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your event..."
            />
          </div>

          <div className="landing-field">
            <label>Banner Image URL</label>
            <input
              name="bannerImage"
              value={formData.bannerImage}
              onChange={handleChange}
              placeholder="https://example.com/banner.jpg"
            />
          </div>

          <h2>Customize Theme</h2>

          <div className="landing-theme-grid">
            <div className="landing-field">
              <label>Primary Color</label>
              <input
                type="color"
                name="primaryColor"
                value={formData.theme.primaryColor}
                onChange={handleThemeChange}
              />
            </div>

            <div className="landing-field">
              <label>Background Color</label>
              <input
                type="color"
                name="backgroundColor"
                value={formData.theme.backgroundColor}
                onChange={handleThemeChange}
              />
            </div>

            <div className="landing-field">
              <label>Font Family</label>
              <select
                name="fontFamily"
                value={formData.theme.fontFamily}
                onChange={handleThemeChange}
              >
                <option value="Arial">Arial</option>
                <option value="Georgia">Georgia</option>
                <option value="Verdana">Verdana</option>
                <option value="Inter">Inter</option>
              </select>
            </div>
          </div>

          <h2>Manage Page Sections</h2>

          {formData.sections.map((section, index) => (
            <div className="landing-section-card" key={section._id || section.sectionType}>
              <div className="landing-section-top">
                <h3>{section.sectionType}</h3>

                <label className="landing-visibility">
                  <input
                    type="checkbox"
                    checked={section.isVisible}
                    onChange={(e) =>
                      handleSectionChange(index, "isVisible", e.target.checked)
                    }
                  />
                  Visible
                </label>
              </div>

              <div className="landing-field">
                <label>Section Title</label>
                <input
                  value={section.title}
                  onChange={(e) =>
                    handleSectionChange(index, "title", e.target.value)
                  }
                />
              </div>

              <div className="landing-field">
                <label>Section Content</label>
                <textarea
                  value={section.content}
                  onChange={(e) =>
                    handleSectionChange(index, "content", e.target.value)
                  }
                  placeholder={`Write content for ${section.sectionType}...`}
                />
              </div>

              <button
                type="button"
                className="landing-remove-button"
                onClick={() => removeSection(index)}
              >
                Remove Section
              </button>
            </div>
          ))}

          <button
            type="button"
            className="landing-add-button"
            onClick={addSection}
          >
            + Add Section
          </button>

          <div className="landing-actions">
            <button
              type="button"
              className="landing-save-button"
              disabled={saving}
              onClick={() => handleSubmit(false)}
            >
              {saving ? "Saving..." : "Save Draft"}
            </button>

            <button
              type="button"
              className="landing-publish-button"
              disabled={saving}
              onClick={() => handleSubmit(true)}
            >
              {saving ? "Saving..." : "Publish Landing Page"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default LandingPageBuilder;
