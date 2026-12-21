/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesColumn,
  Settings,
  Plus,
  Search,
  Bell,
  ArrowUpRight,
} from "lucide-react";
import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} from "./services/api";

import ApplicationForm from "./components/ApplicationForm";

function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editingApplication, setEditingApplication] = useState(null);
  const [activePage, setActivePage] = useState("Dashboard");
  // Fetch applications from backend
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await getApplications();
        setApplications(response.data.data);
      } catch (err) {
        setError("Unable to load applications. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  // Calculate dashboard statistics
  const totalApplications = applications.length;

  const interviewCount = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const offerCount = applications.filter(
    (app) => app.status === "Offer"
  ).length;

  const rejectedCount = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  const recentApplications = applications.slice(0, 5);

  const formatDate = (date) => {
  if (!date) return "-";

  const datePart = date.split("T")[0];
  const [year, month, day] = datePart.split("-").map(Number);

  const localDate = new Date(year, month - 1, day);

  return localDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

  const handleCreateApplication = async (formData) => {
  const response = await createApplication(formData);

  setApplications((prev) => [
    response.data.data,
    ...prev,
  ]);

  setError("");
  setShowForm(false);
};


const handleUpdateApplication = async (formData) => {
  const response = await updateApplication(
    editingApplication._id,
    formData
  );

  setApplications((prev) =>
    prev.map((application) =>
      application._id === editingApplication._id
        ? response.data.data
        : application
    )
  );

  setShowForm(false);
  setEditingApplication(null);
};

const handleDelete = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this application?"
  );

  if (!confirmed) return;

  try {
    await deleteApplication(id);

    setApplications((prev) =>
      prev.filter((application) => application._id !== id)
    );
  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Unable to delete application."
    );
  }
};

const filteredApplications = applications.filter((application) => {
  const searchMatch =
    application.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    application.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());

  const statusMatch =
    statusFilter === "All" || application.status === statusFilter;

  return searchMatch && statusMatch;
});

const handleEdit = (application) => {
  setEditingApplication(application);
  setShowForm(true);
};

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h2 className="logo">HireTrack<span>.</span></h2>

        <p className="menu-label">MENU</p>

        <nav>
  <button
    className={`nav-item ${activePage === "Dashboard" ? "active" : ""}`}
    onClick={() => setActivePage("Dashboard")}
  >
    <LayoutDashboard size={19} /> Dashboard
  </button>

  <button
    className={`nav-item ${activePage === "Applications" ? "active" : ""}`}
    onClick={() => setActivePage("Applications")}
  >
    <BriefcaseBusiness size={19} /> Applications
  </button>

  <button
    className={`nav-item ${activePage === "Interviews" ? "active" : ""}`}
    onClick={() => setActivePage("Interviews")}
  >
    <CalendarDays size={19} /> Interviews
  </button>

  <button
    className={`nav-item ${activePage === "Analytics" ? "active" : ""}`}
    onClick={() => setActivePage("Analytics")}
  >
    <ChartNoAxesColumn size={19} /> Analytics
  </button>
</nav>
        <div className="sidebar-bottom">
          <button className="nav-item">
            <Settings size={19} /> Settings
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
  <div>
    <h2>{activePage}</h2>
    <p>
      {activePage === "Dashboard" &&
        "Welcome back! Here's your job search overview."}

      {activePage === "Applications" &&
        "View and manage all your job applications."}

      {activePage === "Interviews" &&
        "Track your upcoming interview opportunities."}

      {activePage === "Analytics" &&
        "Explore insights from your job applications."}
    </p>
  </div>

          <div className="topbar-actions">
            <button className="icon-button" aria-label="Search">
              <Search size={20} />
            </button>

            <button className="icon-button" aria-label="Notifications">
              <Bell size={20} />
            </button>

            <div className="avatar">H</div>
          </div>
        </header>
{activePage === "Dashboard" && (
  <>
        <section className="dashboard-heading">
        
          <div>
            <h1>My Dashboard</h1>
            <p>Track and manage your job applications.</p>
          </div>

          <button
            className="add-button"
            onClick={() => setShowForm(true)}
          >
            <Plus size={18} /> Add Application
          </button>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{totalApplications}</h2>
            <span>
              <ArrowUpRight size={15} /> Total tracked applications
            </span>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>{interviewCount}</h2>
            <span>Interview opportunities</span>
          </div>

          <div className="stat-card">
            <p>Offers</p>
            <h2>{offerCount}</h2>
            <span>Successful applications</span>
          </div>

          <div className="stat-card">
            <p>Rejected</p>
            <h2>{rejectedCount}</h2>
            <span>Application outcomes</span>
          </div>
        </section>
  </>
)}
{activePage === "Interviews" && (
  <section className="applications-section">
    <div className="section-heading">
      <div>
        <h2>Interview Applications</h2>
        <p>Keep track of companies where you have interviews.</p>
      </div>
    </div>

    {applications.filter((app) => app.status === "Interview").length === 0 ? (
      <div className="empty-state">
        <CalendarDays size={35} />
        <h3>No interviews scheduled</h3>
        <p>Applications marked with Interview status will appear here.</p>
      </div>
    ) : (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Job Role</th>
              <th>Location</th>
              <th>Interview Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {applications
              .filter((app) => app.status === "Interview")
              .map((application) => (
                <tr key={application._id}>
                  <td className="company-name">{application.company}</td>
                  <td>{application.jobTitle}</td>
                  <td>{application.location || "-"}</td>
                  <td>{formatDate(application.interviewDate)}</td>
                  <td>
                    <span className="status interview">Interview</span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    )}
  </section>
)}

{activePage === "Analytics" && (
  <section className="stats-grid">
    <div className="stat-card">
      <p>Total Applications</p>
      <h2>{totalApplications}</h2>
      <span>All tracked applications</span>
    </div>

    <div className="stat-card">
      <p>Interview Rate</p>
      <h2>
        {totalApplications === 0
          ? "0%"
          : `${Math.round((interviewCount / totalApplications) * 100)}%`}
      </h2>
      <span>Applications reaching interview stage</span>
    </div>

    <div className="stat-card">
      <p>Offer Rate</p>
      <h2>
        {totalApplications === 0
          ? "0%"
          : `${Math.round((offerCount / totalApplications) * 100)}%`}
      </h2>
      <span>Applications resulting in offers</span>
    </div>

    <div className="stat-card">
      <p>Rejected</p>
      <h2>{rejectedCount}</h2>
      <span>Rejected applications</span>
    </div>
  </section>
)}
        {(activePage === "Dashboard" || activePage === "Applications") && (

        <section className="applications-section">
          <div className="section-heading">
  <div>
    <h2>Applications</h2>
    <p>Search and manage your job applications.</p>
  </div>
</div>

<div className="filter-bar">
  <input
  id="application-search"
  name="applicationSearch"
  type="text"
  placeholder="Search company or job title..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

  <select
  id="application-status-filter"
  name="applicationStatus"
  value={statusFilter}
  onChange={(e) => setStatusFilter(e.target.value)}
>
    <option value="All">All Statuses</option>
    <option value="Applied">Applied</option>
    <option value="Interview">Interview</option>
    <option value="Offer">Offer</option>
    <option value="Rejected">Rejected</option>
    <option value="Withdrawn">Withdrawn</option>
  </select>
</div>

          {loading && (
            <p className="message">Loading applications...</p>
          )}

          {error && (
            <p className="error-message">{error}</p>
          )}

          {!loading && !error && filteredApplications.length === 0 && (
            <div className="empty-state">
              <BriefcaseBusiness size={35} />
              <h3>No matching applications</h3>
              <p>Try a different search term or status filter.</p>
            </div>
          )}

          {!loading && !error && filteredApplications.length > 0 && (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Job Role</th>
                    <th>Location</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  
                  {filteredApplications.map((application) => (
                    <tr key={application._id}>
                      <td className="company-name">
                        {application.company}
                      </td>

                      <td>{application.jobTitle}</td>

                      <td>{application.location || "-"}</td>

                      <td>{formatDate(application.appliedDate)}</td>

                      <td>
                        <span
                          className={`status ${application.status.toLowerCase()}`}
                        >
                          {application.status}
                        </span>
                      </td>

                      <td className="action-buttons">
                        <button
                          className="edit-button"
                          onClick={() => handleEdit(application)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(application._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}

                </tbody>
              </table>
            </div>
          )}
        </section>)}
        {showForm && (
  <ApplicationForm
  application={editingApplication}
  onSubmit={
    editingApplication
      ? handleUpdateApplication
      : handleCreateApplication
  }
  onCancel={() => {
    setShowForm(false);
    setEditingApplication(null);
  }}
/>
)}
      </main>
    </div>
  );
}

export default App;
