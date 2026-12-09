import { useState } from 'react';
import './App.css';

const year = new Date().getFullYear();

function App() {
  const [complaints, setComplaints] = useState([]);
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');
  const [category, setCategory] = useState('Academic');
  const [complaint, setComplaint] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const pending = complaints.filter((item) => item.status === 'Pending').length;
  const resolved = complaints.filter((item) => item.status === 'Resolved').length;

  const submitComplaint = (event) => {
    event.preventDefault();

    const newComplaint = {
      id: Date.now(),
      name: name.trim(),
      department: department.trim(),
      category,
      complaint: complaint.trim(),
      status: 'Pending',
      date: new Intl.DateTimeFormat('en', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date()),
    };

    setComplaints((current) => [newComplaint, ...current]);
    setName('');
    setDepartment('');
    setCategory('Academic');
    setComplaint('');
    setSubmitted(true);
  };

  const resolveComplaint = (id) => {
    setComplaints((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status: 'Resolved' } : item,
      ),
    );
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <a className="brand" href="#dashboard" aria-label="CampusCare home">
          <span className="brand-icon" aria-hidden="true">
            C
          </span>
          <span className="brand-copy">
            <strong>CampusCare</strong>
            <span>STUDENT PORTAL</span>
          </span>
        </a>

        <p className="menu-title">WORKSPACE</p>
        <nav className="nav-menu" aria-label="Main navigation">
          <a href="#dashboard" className="nav-link active">
            <span className="nav-icon" aria-hidden="true">⌂</span>
            Dashboard
          </a>
          <a href="#submit" className="nav-link">
            <span className="nav-icon" aria-hidden="true">＋</span>
            Submit a concern
          </a>
          <a href="#history" className="nav-link">
            <span className="nav-icon" aria-hidden="true">▤</span>
            Request history
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-orbit" aria-hidden="true">✦</div>
            <h3>We're here for you</h3>
            <p>A better campus starts with listening. Let us know how we can help.</p>
            <a href="#submit">Share feedback <span aria-hidden="true">↗</span></a>
          </div>
          <p className="sidebar-footer">© {year} CampusCare</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="page-title">
            <p className="breadcrumb">Workspace <span>/</span> Overview</p>
            <h2>Student dashboard</h2>
          </div>
          <div className="profile">
            <div className="avatar" aria-hidden="true">S</div>
            <div className="profile-copy">
              <strong>Student</strong>
              <span>Student account</span>
            </div>
            <span className="profile-menu" aria-hidden="true">⌄</span>
          </div>
        </header>

        <section id="dashboard" className="welcome">
          <div className="welcome-copy">
            <p className="welcome-small"><span className="sparkle">✳</span> A BETTER CAMPUS, TOGETHER</p>
            <h1>Your voice makes<br />a difference.</h1>
            <p>Have something on your mind? We’re listening, and we’re here to help.</p>
            <a className="welcome-link" href="#submit">Tell us what's happening <span aria-hidden="true">→</span></a>
          </div>
          <div className="welcome-art" aria-hidden="true">
            <span className="art-sun" />
            <span className="art-note note-one">✦</span>
            <span className="art-note note-two">✳</span>
            <div className="art-message">
              <span className="message-mark">“</span>
              <span className="message-line line-long" />
              <span className="message-line" />
              <span className="message-line line-short" />
            </div>
            <span className="art-caption">WE'RE LISTENING</span>
          </div>
        </section>

        <section className="stats" aria-label="Complaint summary">
          <article className="stat-card">
            <div className="stat-top">
              <span className="stat-icon purple" aria-hidden="true">▤</span>
              <span className="stat-trend">All time</span>
            </div>
            <p>Total requests</p>
            <div className="stat-value">{complaints.length}</div>
            <span className="stat-caption">Every concern you’ve shared</span>
          </article>
          <article className="stat-card">
            <div className="stat-top">
              <span className="stat-icon amber" aria-hidden="true">◷</span>
              <span className="stat-trend">In progress</span>
            </div>
            <p>Awaiting response</p>
            <div className="stat-value">{pending}</div>
            <span className="stat-caption">We’re on it</span>
          </article>
          <article className="stat-card">
            <div className="stat-top">
              <span className="stat-icon mint" aria-hidden="true">✓</span>
              <span className="stat-trend">Completed</span>
            </div>
            <p>Resolved</p>
            <div className="stat-value">{resolved}</div>
            <span className="stat-caption">Concerns with a resolution</span>
          </article>
        </section>

        <section id="submit" className="content-card form-card">
          <div className="section-heading">
            <div className="heading-icon" aria-hidden="true">✎</div>
            <div>
              <p className="eyebrow">WE’RE READY TO LISTEN</p>
              <h2>Tell us what’s going on</h2>
              <p className="section-description">Share a few details to add a request to your dashboard.</p>
            </div>
            <span className="form-tag"><span /> PRIVATE &amp; SECURE</span>
          </div>

          {submitted && (
            <div className="success-message" role="status">
              <span className="success-check" aria-hidden="true">✓</span>
              <span><strong>Your request has been added.</strong> You can find it in your request history.</span>
              <button type="button" onClick={() => setSubmitted(false)} aria-label="Dismiss confirmation">×</button>
            </div>
          )}

          <form onSubmit={submitComplaint}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="student-name">Your name</label>
                <input
                  id="student-name"
                  type="text"
                  placeholder="e.g. Alex Morgan"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="department">Department</label>
                <select
                  id="department"
                  value={department}
                  onChange={(event) => setDepartment(event.target.value)}
                  required
                >
                  <option value="" disabled>Select your department</option>
                  <option value="CSE">Computer Science (CSE)</option>
                  <option value="ECE">Electronics &amp; Communication (ECE)</option>
                  <option value="AI & ML">Artificial Intelligence &amp; Machine Learning</option>
                  <option value="IT">Information Technology (IT)</option>
                  <option value="EEE">Electrical &amp; Electronics (EEE)</option>
                  <option value="Mechanical">Mechanical Engineering</option>
                  <option value="Civil">Civil Engineering</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="category">What’s it about?</label>
                <select id="category" value={category} onChange={(event) => setCategory(event.target.value)}>
                  <option>Academic</option>
                  <option>Hostel</option>
                  <option>Infrastructure</option>
                  <option>Faculty</option>
                  <option>Transport</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="description">A little more detail</label>
                <textarea
                  id="description"
                  placeholder="Let us know what happened and how we can make things better..."
                  value={complaint}
                  onChange={(event) => setComplaint(event.target.value)}
                  rows="4"
                  required
                />
                <span className="field-hint">Please don’t include passwords or sensitive personal information.</span>
              </div>
            </div>
            <div className="form-actions">
              <span className="form-note"><span aria-hidden="true">◉</span> Requests are stored in this page session only.</span>
              <button className="submit-btn" type="submit">Send your request <span aria-hidden="true">→</span></button>
            </div>
          </form>
        </section>

        <section id="history" className="content-card history-card">
          <div className="section-heading history-heading">
            <div>
              <p className="eyebrow">KEEPING YOU IN THE LOOP</p>
              <h2>Your recent requests</h2>
              <p className="section-description">A clear view of what you’ve shared and where it stands.</p>
            </div>
            <span className="count-tag">{complaints.length} {complaints.length === 1 ? 'REQUEST' : 'REQUESTS'}</span>
          </div>

          {complaints.length === 0 ? (
            <div className="empty-state">
              <div className="empty-illustration" aria-hidden="true">
                <span className="empty-paper"><i /><i /><i /></span>
                <span className="empty-sparkle">✦</span>
              </div>
              <h3>Your story starts here</h3>
              <p>When you send a request, you’ll find updates and next steps right here.</p>
              <a href="#submit">Share your first concern <span aria-hidden="true">→</span></a>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th scope="col">REQUEST</th>
                    <th scope="col">CATEGORY</th>
                    <th scope="col">SUBMITTED</th>
                    <th scope="col">STATUS</th>
                    <th scope="col"><span className="visually-hidden">ACTION</span></th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <strong>{item.name}</strong>
                        <small>{item.department} <span>·</span> {item.complaint}</small>
                      </td>
                      <td><span className="category-label">{item.category}</span></td>
                      <td>{item.date}</td>
                      <td><span className={`status ${item.status.toLowerCase()}`}><i />{item.status}</span></td>
                      <td>
                        {item.status === 'Pending' ? (
                          <button className="resolve-btn" onClick={() => resolveComplaint(item.id)}>Mark resolved</button>
                        ) : (
                          <span className="done">Resolved <span aria-hidden="true">✓</span></span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer className="page-footer">
          <span>CampusCare <span className="footer-dot">·</span> Making campus life better, together.</span>
          <a href="#dashboard">Back to top ↑</a>
        </footer>
      </main>
    </div>
  );
}

export default App;
