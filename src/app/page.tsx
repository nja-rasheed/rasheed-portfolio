import CopyEmailButton from "./components/CopyEmailButton";

// Update these three placeholders to add your exact contact URLs.
const EMAIL_ADDRESS = "rasheedstudies21@gmail.com";
const GITHUB_URL = "https://github.com/nja-rasheed";
const FIVERR_URL = "https://www.fiverr.com/s/AGYRXPX";

const projects = [
  {
    title: "AniSaver",
    description:
      "A personal web application built and recently revisited to refine functionality, UI structure, and practical usability.",
    links: [{ label: "Live Project", href: "https://anisaver-sepia.vercel.app/" }, { label: "Github Repository", href: "https://github.com/nja-rasheed/anisaver" }],
    tags: ["Web Development", "Frontend"],
  },
  {
    title: "Expenser",
    description:
      "A work-in-progress expense tracking web application that allows users to record, categorize, and monitor expenses. Currently uses a shared database rather than individual user accounts and does not yet include authentication. Built as a practical project to explore frontend development and database integration.",
    links: [
      {
        label: "Live Project",
        href: "https://expenser-delta.vercel.app/",
      }, { label: "Github Repository", href: "https://github.com/nja-rasheed/expenser" }
    ],
    tags: ["Web Development", "Frontend", "Database Integration", "MongoDB Integration"],
  },
  {
    title: "DisciplineOS",
    description:
      "An all-in-one personal productivity web application where users can track daily habits, organize goals and sub-tasks, write journal entries, and record time by category. Includes a dashboard with progress visualizations and AI-powered journal feedback and goal-planning suggestions.",
    links: [
      {
        label: "Live Project",
        href: "https://disciplineos.vercel.app/",
      }, { label: "Github Repository", href: "https://github.com/nja-rasheed/disciplineos" }
    ],
    tags: [
      "Web Development",
      "Next.js",
      "TypeScript",
      "Supabase",
      "Authentication",
      "Productivity",
      "AI Integration",
    ],
  },
];

const skillGroups = [
  { title: "Languages", items: ["Python", "Java", "JavaScript"] },
  { title: "Frontend", items: ["HTML", "CSS", "React", "Next.js"] },
  { title: "Backend & Databases", items: ["Next.js Backend", "FastAPI", "Supabase"] },
  { title: "AI & Automation", items: ["Gemini API", "Groq API", "Playwright"] },
  { title: "Tools & Deployment", items: ["Git", "GitHub", "VS Code", "Vercel"] },
];

export default function Home() {
  return (
    <main>
      <section className="narrative hero" aria-labelledby="hero-title">
        <p className="eyebrow">2nd Year B.Tech ECE Student • IIIT Tiruchirappalli</p>
        <h1 id="hero-title">Abdul Rasheed</h1>
        <p className="positioning">
          Self-taught software developer building practical web applications,
          automation tools, and AI integrations.
        </p>
        <p className="intro">
          I focus on solving real-world problems through code and understanding how systems work from first principles.
          Currently exploring full-stack development, browser automation, and embedded systems.
        </p>
        <div className="cta-row">
          <a className="button button-primary" href="#projects">View Projects</a>
          <a className="button button-secondary" href="#contact">Get in Touch</a>
        </div>
      </section>

      <section className="narrative section" id="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <p className="section-label">01 / Work</p>
          <h2 id="projects-title">Featured Projects</h2>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-list" aria-label="Technologies">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-links">
                {project.links.map((link) => (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    key={link.label}
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </article>
          ))}

          {/* Duplicate this project-card block to add 1–2 more projects and GitHub repository links later. */}
        </div>
      </section>

      <section className="narrative section" id="skills" aria-labelledby="skills-title">
        <div className="section-heading">
          <p className="section-label">02 / Toolkit</p>
          <h2 id="skills-title">Technical Skills</h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="narrative section" id="about" aria-labelledby="about-title">
        <div className="section-heading">
          <p className="section-label">03 / About</p>
          <h2 id="about-title">Engineering Approach</h2>
        </div>
        <div className="about-copy">
          <p>
            I am a 2nd-year B.Tech Electronics and Communication Engineering (ECE) student at the Indian Institute of Information Technology, Tiruchirappalli (IIIT Trichy), and a self-taught developer who started exploring programming early across Python, Java, web development, and AI fundamentals.
          </p>
          <p>
            I approach engineering by prioritizing practical problem-solving, learning underlying concepts rather than relying blindly on generated code, and steadily bridging software development with embedded systems and hardware engineering.
          </p>
        </div>
      </section>

      <section className="narrative section contact-section" id="contact" aria-labelledby="contact-title">
        <div className="contact-card">
          <p className="section-label">04 / Contact</p>
          <h2 id="contact-title">Let&apos;s build something useful.</h2>
          <p>
            Open to collaboration, freelance inquiries, and software development opportunities.
          </p>
          <div className="contact-actions">
            <div className="email-card">
              <a className="email-link" href={`mailto:${EMAIL_ADDRESS}`}>
                <span>Email</span>
                <strong>{EMAIL_ADDRESS}</strong>
              </a>
              <CopyEmailButton email={EMAIL_ADDRESS} />
            </div>
            <a className="contact-link" href={GITHUB_URL} target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <strong>View profile ↗</strong>
            </a>
            <a className="contact-link" href={FIVERR_URL} target="_blank" rel="noreferrer">
              <span>Fiverr</span>
              <strong>View profile ↗</strong>
            </a>
          </div>
        </div>
      </section>

      <footer className="narrative footer">
        <p>© 2026 Abdul Rasheed</p>
      </footer>
    </main>
  );
}