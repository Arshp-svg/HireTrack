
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

const applications = [
  {
    company: "Google",
    role: "Software Engineer Intern",
    location: "Bangalore",
    date: "Dec 18, 2026",
    status: "Interview",
  },
  {
    company: "Microsoft",
    role: "Frontend Developer",
    location: "Hyderabad",
    date: "Dec 17, 2026",
    status: "Applied",
  },
  {
    company: "Amazon",
    role: "SDE Intern",
    location: "Bangalore",
    date: "Dec 15, 2026",
    status: "Rejected",
  },
];

function App() {
  return (
    <div className="app-container">
      <aside className="sidebar">
        <h2 className="logo">HireTrack<span>.</span></h2>

        <p className="menu-label">MENU</p>

        <nav>
          <button className="nav-item active">
            <LayoutDashboard size={19} /> Dashboard
          </button>
          <button className="nav-item">
            <BriefcaseBusiness size={19} /> Applications
          </button>
          <button className="nav-item">
            <CalendarDays size={19} /> Interviews
          </button>
          <button className="nav-item">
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
            <h2>Dashboard</h2>
            <p>Welcome back! Here's your job search overview.</p>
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

        <section className="dashboard-heading">
          <div>
            <h1>My Dashboard</h1>
            <p>Track and manage your job applications.</p>
          </div>

          <button className="add-button">
            <Plus size={18} /> Add Application
          </button>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <p>Total Applications</p>
            <h2>24</h2>
            <span><ArrowUpRight size={15} /> Your job search activity</span>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>8</h2>
            <span><ArrowUpRight size={15} /> Interview opportunities</span>
          </div>

          <div className="stat-card">
            <p>Offers</p>
            <h2>3</h2>
            <span><ArrowUpRight size={15} /> Successful applications</span>
          </div>

          <div className="stat-card">
            <p>Rejected</p>
            <h2>5</h2>
            <span>Application outcomes</span>
          </div>
        </section>

        <section className="applications-section">
          <div className="section-heading">
            <div>
              <h2>Recent Applications</h2>
              <p>Keep track of your latest job applications.</p>
            </div>
            <button className="view-all">View all</button>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Role</th>
                  <th>Location</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {applications.map((application, index) => (
                  <tr key={index}>
                    <td className="company-name">{application.company}</td>
                    <td>{application.role}</td>
                    <td>{application.location}</td>
                    <td>{application.date}</td>
                    <td>
                      <span className={`status ${application.status.toLowerCase()}`}>
                        {application.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
