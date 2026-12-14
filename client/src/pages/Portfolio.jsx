import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchMe, logout } from "../api/auth";

export default function Portfolio() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchMe();
        setUser(data);
      } catch {
        logout();
        navigate("/login");
      }
    }
    load();
  }, [navigate]);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  if (!user) return <p className="loading">Loading...</p>;

  const date = new Date(user.currentDate).toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="portfolio-page">
      <header className="hero">
        <h1>{user.name}</h1>
        <p className="date">Today is {date}</p>
        <p className="email">{user.email}</p>
        <a
          href="https://linkedin.com/in/jaivanti-mts"
          target="_blank"
          rel="noreferrer"
          className="link"
        >
          linkedin.com/in/jaivanti-mts
        </a>
        <div className="hero-actions">
          <button onClick={handleLogout}>Log Out</button>
        </div>
      </header>

      <section className="section">
        <h2>Profile</h2>
        <p>
          Final-year IT student focused on cybersecurity, with a strong interest in
          Governance, Risk &amp; Compliance and vulnerability assessment. Microsoft SC-900
          certified and President of a WiCyS Student Chapter, with hands-on exposure to
          security-focused projects and a strong interest in security assessment and
          compliance practices.
        </p>
      </section>

      <section className="section">
        <h2>Education</h2>
        <div className="entry">
          <h3>B.Tech Information Technology — St. Joseph's College of Engineering</h3>
          <p className="meta">2023 – 2027 · Chennai, India · CGPA 8.46</p>
        </div>
        <div className="entry">
          <h3>
            Computer Science — Sacred Heart Matric. Higher Secondary School, Church Park
          </h3>
          <p className="meta">2010 – 2023 · Chennai, India · X &amp; XII</p>
        </div>
      </section>

      <section className="section">
        <h2>Experience</h2>
        <div className="entry">
          <h3>Software Development Engineer Intern · Astraalis AI Private Limited</h3>
          <p className="meta">6 Months</p>
          <p>
            Developed and tested AI and IoT-based applications while taking responsibility
            for secure data handling, system validation, and adherence to established
            security and compliance practices.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Projects</h2>
        <div className="entry">
          <h3>DearDiode — AI-Powered IoT &amp; Component Management Platform</h3>
          <div className="tags">
            <span className="tag">React</span>
            <span className="tag">FastAPI</span>
            <span className="tag">Python</span>
            <span className="tag">Gemini API</span>
            <span className="tag">Database Systems</span>
          </div>
          <p>
            Developed an AI-based platform for managing electronic components and technical
            workflows, incorporating secure handling of user credentials and application data.
          </p>
        </div>
        <div className="entry">
          <h3>SecuraScan — Cybersecurity Breach Checker</h3>
          <div className="tags">
            <span className="tag">React.js</span>
            <span className="tag">Node.js</span>
            <span className="tag">Express.js</span>
            <span className="tag">REST API</span>
            <span className="tag">SHA-1</span>
            <span className="tag">Vercel</span>
            <span className="tag">Render</span>
          </div>
          <p>
            Developed a cybersecurity-focused full-stack application to identify compromised
            credentials using breach intelligence APIs, with emphasis on secure data handling
            and proactive identification of security risks.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Certificates</h2>
        <div className="entry">
          <h3>
            Microsoft Certified: Security, Compliance, and Identity Fundamentals (SC-900)
          </h3>
          <p>
            Foundational knowledge of Microsoft security, compliance, identity, and cloud
            concepts.
          </p>
        </div>
        <div className="entry">
          <h3>NPTEL — Systems and Usable Security</h3>
          <p>
            Built foundational knowledge of usable security, secure system design, and human
            factors in security.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Achievements</h2>
        <div className="entry">
          <h3>Finalist — Shaastra Techathon '24 · IIT Madras</h3>
          <p>
            Developed predictive models using Random Forest and Linear Regression to forecast
            COVID-19 mortality trends through data-driven analysis of key epidemiological
            indicators.
          </p>
        </div>
        <div className="entry">
          <h3>Winner — Mapathon 2025 · IIT Bombay</h3>
          <p>
            Developed a geospatial solution aimed at enhancing community safety through
            data-driven analysis.
          </p>
        </div>
        <div className="entry">
          <h3>
            Top 6 — $n1ph3rS 1.0 CTF Challenge · St. Joseph's Group of Institutions
          </h3>
          <p>
            Demonstrated strong analytical and problem-solving skills in a competitive
            cybersecurity challenge setting.
          </p>
        </div>
        <div className="entry">
          <h3>WiCyS 2026 Annual Conference Scholarship · Washington, DC</h3>
          <p>
            Awarded a competitive scholarship to attend the WiCyS Conference, recognizing
            excellence, leadership, and active contributions to cybersecurity initiatives.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Activities</h2>
        <ul>
          <li>President, WiCyS St. Joseph's Group of Institutions Student Chapter</li>
          <li>Campus Ambassador, IIT Kanpur, IMUNs, Internshala (ISP 51), GUESSS</li>
          <li>Social Media Head, W3-CS Student Chapter</li>
          <li>
            Compere and event manager, First Year Orientation '24, CTF Squidhunt, W3-CS
            annual inauguration
          </li>
        </ul>
      </section>
    </div>
  );
}