
import { useState } from "react";

const initialForm = {
  company: "",
  jobTitle: "",
  location: "",
  jobType: "Full-time",
  salary: "",
  jobUrl: "",
  status: "Applied",
  appliedDate: new Date().toISOString().split("T")[0],
  interviewDate: "",
  followUpDate: "",
  notes: "",
};

function ApplicationForm({ onSubmit, onCancel, application }) {
  const [formData, setFormData] = useState(() => {
  if (!application) return initialForm;

  return {
    company: application.company || "",
    jobTitle: application.jobTitle || "",
    location: application.location || "",
    jobType: application.jobType || "Full-time",
    salary: application.salary || "",
    jobUrl: application.jobUrl || "",
    status: application.status || "Applied",
    appliedDate: new Date(
  Date.now() - new Date().getTimezoneOffset() * 60000
).toISOString().split("T")[0],
    interviewDate: application.interviewDate
      ? application.interviewDate.split("T")[0]
      : "",
    followUpDate: application.followUpDate
      ? application.followUpDate.split("T")[0]
      : "",
    notes: application.notes || "",
  };
});

const [error, setError] = useState("");
const [isSubmitting, setIsSubmitting] = useState(false);
const [isDirty, setIsDirty] = useState(false);

  const handleChange = (e) => {
  const { name, value } = e.target;

  setIsDirty(true);

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

const handleCancel = () => {
  if (isDirty) {
    const confirmed = window.confirm(
      "You have unsaved changes. Are you sure you want to discard them?"
    );

    if (!confirmed) return;
  }

  onCancel();
};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (isSubmitting) return;

  setError("");

  if (!formData.company.trim() || !formData.jobTitle.trim()) {
    setError("Company and job title are required.");
    return;
  }

  setIsSubmitting(true);

  try {
    await onSubmit(formData);
  } catch (err) {
    setError(
      err.response?.data?.message || "Unable to save application."
    );
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <div className="form-overlay">
      <div className="application-form">
        <h2>{application ? "Edit Job Application" : "Add Job Application"}</h2>
        <p>
          {application
            ? "Update your job application details."
            : "Enter the details of your job application."}
        </p>

        <form onSubmit={handleSubmit}>
          <label>Company Name *</label>
          <input
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="e.g. Google"
            required
          />

          <label>Job Title *</label>
          <input
            name="jobTitle"
            value={formData.jobTitle}
            onChange={handleChange}
            placeholder="e.g. Software Engineer"
            required
          />

          <label>Location</label>
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Bangalore"
          />

          <label>Job Type</label>
          <select name="jobType" value={formData.jobType} onChange={handleChange}>
            <option>Full-time</option>
            <option>Internship</option>
            <option>Part-time</option>
            <option>Contract</option>
          </select>

          <label>Salary</label>
          <input
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="e.g. 30000"
          />

          <label>Job URL</label>
          <input
            type="url"
            name="jobUrl"
            value={formData.jobUrl}
            onChange={handleChange}
            placeholder="https://..."
          />

          <label>Application Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option>Applied</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
            <option>Withdrawn</option>
          </select>

          <label>Applied Date</label>
          <input
            type="date"
            name="appliedDate"
            value={formData.appliedDate}
            onChange={handleChange}
          />

          <label>Interview Date</label>
          <input
            type="date"
            name="interviewDate"
            value={formData.interviewDate}
            onChange={handleChange}
          />

          <label>Follow-up Date</label>
          <input
            type="date"
            name="followUpDate"
            value={formData.followUpDate}
            onChange={handleChange}
          />

          <label>Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Additional information..."
            rows="3"
          />

          {error && <p className="error-message">{error}</p>}

          <div className="form-actions">
            <button type="button" onClick={handleCancel} className="cancel-button">
  Cancel
</button>

            <button
  type="submit"
  className="add-button"
  disabled={isSubmitting}
>
  {isSubmitting
    ? "Saving..."
    : application
      ? "Update Application"
      : "Save Application"}
</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ApplicationForm;
