"use client";

import { useEffect, useState } from "react";

type StudentProfile = {
  id: string;
  fullName: string;
  email: string;
  role: string;
  studentId: string;
  department: string;
  program: string;
  semester: string;
  campus: string;
};

const demoProfile: StudentProfile = {
  id: "demo",
  fullName: "Taylor Morgan",
  email: "taylor.morgan@example.edu",
  role: "Student",
  studentId: "SC-2026-0142",
  department: "Computer Science",
  program: "BSc Computer Science",
  semester: "Semester 4",
  campus: "North Campus",
};

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

const schedule = [
  { time: "09:00 AM", title: "Human-Computer Interaction", place: "Innovation Hall · 204", tone: "mint" },
  { time: "11:30 AM", title: "Database Systems", place: "Tech Building · 118", tone: "blue" },
  { time: "02:00 PM", title: "Project Studio", place: "Learning Commons · 3F", tone: "peach" },
];

export default function Home() {
  const [profile, setProfile] = useState(demoProfile);
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProfile() {
      try {
        const response = await fetch(`${apiBaseUrl}/users/demo`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Profile request failed with status ${response.status}`);
        }

        const data = (await response.json()) as { user: StudentProfile };
        setProfile(data.user);
        setApiConnected(true);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        setApiConnected(false);
      }
    }

    void loadProfile();
    return () => controller.abort();
  }, []);

  const initials = profile.fullName
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <main className="campus-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" aria-label="Smart Campus home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M4 13.5 16 6l12 7.5v12a1.5 1.5 0 0 1-1.5 1.5h-21A1.5 1.5 0 0 1 4 25.5v-12Z" />
              <path d="M12 27V17h8v10M3 13.5 16 5l13 8.5" />
            </svg>
          </span>
          <span>
            <strong>smart campus</strong>
            <small>YOUR CAMPUS, CONNECTED</small>
          </span>
        </a>

        <p className="nav-label">WORKSPACE</p>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-item active" href="#home">
            <span aria-hidden="true">⌂</span> Overview
          </a>
          <a className="nav-item" href="#schedule">
            <span aria-hidden="true">▦</span> My schedule
            <span className="nav-count">3</span>
          </a>
          <a className="nav-item" href="#resources">
            <span aria-hidden="true">▤</span> Campus resources
          </a>
          <a className="nav-item" href="#profile">
            <span aria-hidden="true">◉</span> My profile
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-icon" aria-hidden="true">✦</span>
            <strong>Need a hand?</strong>
            <p>Find your way around campus with the student help desk.</p>
            <a href="mailto:help@example.edu">Contact support <span aria-hidden="true">↗</span></a>
          </div>
          <div className="sidebar-user">
            <span className="avatar avatar-small">{initials}</span>
            <span className="sidebar-user-copy">
              <strong>{profile.fullName}</strong>
              <small>{profile.role}</small>
            </span>
            <span className="user-menu" aria-hidden="true">•••</span>
          </div>
        </div>
      </aside>

      <section className="main-panel" id="home">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> Overview</div>
          <div className="topbar-actions">
            <span className={`connection-status ${apiConnected ? "connected" : ""}`}>
              <span className="status-dot" />
              {apiConnected ? "API connected" : "Demo preview"}
            </span>
            <button className="icon-button" type="button" aria-label="Notifications">
              ♧<span className="notification-dot" />
            </button>
            <span className="avatar avatar-small">{initials}</span>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">YOUR CAMPUS, AT A GLANCE</p>
              <h1>Good morning, {profile.fullName.split(" ")[0]} <span aria-hidden="true">✦</span></h1>
              <p className="welcome-copy">Here&apos;s what&apos;s happening around your campus today.</p>
            </div>
            <span className="demo-badge"><span aria-hidden="true">✳</span> SAMPLE STUDENT PROFILE</span>
          </section>

          <section className="hero-card" aria-label="Campus update">
            <div className="hero-copy">
              <span className="hero-tag"><span aria-hidden="true">✦</span> CAMPUS UPDATE</span>
              <h2>A little more space<br />to do your best work.</h2>
              <p>The new Learning Commons is open. Explore quiet zones, team rooms, and more.</p>
              <a className="hero-link" href="#resources">Explore campus resources <span aria-hidden="true">→</span></a>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="sun-shape" />
              <div className="art-building building-back"><span /></div>
              <div className="art-building building-front"><span /><span /><span /></div>
              <div className="art-ground" />
              <div className="art-plant plant-one">✳</div>
              <div className="art-plant plant-two">✳</div>
            </div>
          </section>

          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR DAY AT A GLANCE</p>
              <h2>Campus overview</h2>
            </div>
            <a className="text-link" href="#schedule">View schedule <span aria-hidden="true">→</span></a>
          </div>

          <section className="overview-grid" aria-label="Campus overview">
            <article className="info-card schedule-card" id="schedule">
              <div className="card-heading">
                <div className="card-icon calendar-icon" aria-hidden="true">▦</div>
                <div>
                  <h3>Today&apos;s schedule</h3>
                  <p>3 classes · Tuesday</p>
                </div>
                <button className="more-button" type="button" aria-label="More schedule options">•••</button>
              </div>
              <div className="schedule-list">
                {schedule.map((item) => (
                  <div className="schedule-item" key={item.time}>
                    <time>{item.time}</time>
                    <span className={`schedule-marker ${item.tone}`} />
                    <div className="schedule-detail">
                      <strong>{item.title}</strong>
                      <span>{item.place}</span>
                    </div>
                  </div>
                ))}
              </div>
              <a className="card-footer-link" href="#schedule">Open full schedule <span aria-hidden="true">→</span></a>
            </article>

            <article className="info-card profile-card" id="profile">
              <div className="card-heading">
                <div className="card-icon profile-icon" aria-hidden="true">◉</div>
                <div>
                  <h3>Personal information</h3>
                  <p>Your student profile</p>
                </div>
                <button className="more-button" type="button" aria-label="More profile options">•••</button>
              </div>
              <div className="profile-summary">
                <span className="avatar avatar-large">{initials}</span>
                <div>
                  <strong>{profile.fullName}</strong>
                  <span>{profile.role} · {profile.studentId}</span>
                </div>
              </div>
              <dl className="profile-details">
                <div><dt>Email</dt><dd>{profile.email}</dd></div>
                <div><dt>Program</dt><dd>{profile.program}</dd></div>
                <div><dt>Department</dt><dd>{profile.department}</dd></div>
                <div><dt>Year / term</dt><dd>{profile.semester}</dd></div>
              </dl>
              <a className="card-footer-link" href="#profile">View student profile <span aria-hidden="true">→</span></a>
            </article>

            <article className="info-card resources-card" id="resources">
              <div className="card-heading">
                <div className="card-icon resource-icon" aria-hidden="true">⌖</div>
                <div>
                  <h3>Campus resources</h3>
                  <p>Make the most of your day</p>
                </div>
              </div>
              <a className="resource-link" href="mailto:library@example.edu">
                <span className="resource-emoji" aria-hidden="true">▤</span>
                <span><strong>Library &amp; study spaces</strong><small>Check opening hours and study areas</small></span>
                <span className="resource-arrow" aria-hidden="true">↗</span>
              </a>
              <a className="resource-link" href="mailto:help@example.edu">
                <span className="resource-emoji peach-emoji" aria-hidden="true">✚</span>
                <span><strong>Student support</strong><small>Find academic and wellbeing help</small></span>
                <span className="resource-arrow" aria-hidden="true">↗</span>
              </a>
              <div className="campus-location">
                <span className="location-pin" aria-hidden="true">⌖</span>
                <span><small>YOUR CAMPUS</small><strong>{profile.campus}</strong></span>
                <span className="weather">☀ &nbsp; 21°</span>
              </div>
            </article>
          </section>

          <footer className="page-footer">
            <span>Smart Campus <span aria-hidden="true">·</span> A connected campus experience</span>
            <span>Demo data only <span aria-hidden="true">·</span> No information is saved</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
