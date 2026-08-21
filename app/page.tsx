type Project = {
  id: string;
  name: string;
  category: string;
  summary: string;
  stack: string[];
  tone: string;
  mark: string;
  image?: string;
  youtubeId?: string;
  liveUrl?: string;
  githubUrl?: string;
  recordedDemo?: boolean;
};

type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  status: "Completed" | "In Progress";
  file?: string;
};

const projects: Project[] = [
  {
    id: "01",
    name: "HONEYSTORE",
    category: "Featured Project / Full-Stack E-commerce",
    summary:
      "A complete e-commerce platform created for a Myanmar fashion, footwear, and beauty reseller. The system combines product discovery, category browsing, cart management, cloud database storage, backend APIs, and production deployment.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Neon",
      "Vercel",
    ],
    tone: "violet",
    mark: "H",
    image: "/images/projects/honeystore-homepage.png",
    liveUrl: "https://honeystore-teal.vercel.app/",
    githubUrl: "https://github.com/Kian-Cruz/honeystore",
  },
  {
    id: "02",
    name: "Online Library Management Dashboard",
    category: "Web System / Database / Recorded Demo",
    summary:
      "A database-driven library management system for managing books, members, borrowing transactions, and reservations, with a visual dashboard showing real-time library statistics.",
    stack: ["PHP", "MySQL", "phpMyAdmin", "XAMPP", "Chart.js"],
    tone: "library",
    mark: "LIB",
    youtubeId: "429F95nLE94",
    recordedDemo: true,
  },
  {
    id: "03",
    name: "IoT Environmental Monitoring and Fan Control",
    category: "Archived IoT Prototype / Source Available",
    summary:
      "An ESP8266-based IoT prototype that reads temperature and humidity from a DHT11 sensor, automatically controls a fan through a relay, and sends environmental readings to a PHP and MySQL backend.",
    stack: [
      "ESP8266",
      "DHT11",
      "Relay",
      "Arduino C++",
      "HTTP",
      "PHP",
      "MySQL",
    ],
    tone: "cyan",
    mark: "IOT",
    githubUrl: "https://github.com/Kian-Cruz/iot-fan-control",
  },
  {
    id: "04",
    name: "Next.js CRUD Application",
    category: "Web Development / Recorded Demo",
    summary:
      "A complete CRUD application supporting data listing, details, creation, editing, deletion, search, and responsive layouts.",
    stack: ["Next.js", "React", "TypeScript", "REST API"],
    tone: "blue",
    mark: "CRUD",
    youtubeId: "eB5op0lX7Zc",
    recordedDemo: true,
  },
  {
    id: "05",
    name: "Flutter Movie Application",
    category: "Mobile Development / Recorded Demo",
    summary:
      "A Flutter mobile application that loads movie information from an API, displays movie details, and supports data updates.",
    stack: ["Flutter", "Dart", "REST API", "Database"],
    tone: "purple",
    mark: "APP",
    youtubeId: "4TjaTPqy46c",
    recordedDemo: true,
  },
];

const focus = [
  {
    id: "01",
    title: "Digital products",
    description:
      "Turning business requirements into clear and useful product experiences.",
  },
  {
    id: "02",
    title: "Digital transformation",
    description:
      "Improving how organizations work through practical technology and better processes.",
  },
  {
    id: "03",
    title: "Product delivery",
    description:
      "Coordinating ideas, requirements, implementation, testing, and continuous improvement.",
  },
];

const certificates: Certificate[] = [
  {
    id: "CERT-01",
    title: "English Proficiency Certificate",
    issuer: "Issuing organization will be added",
    year: "Year will be added",
    status: "Completed",
    file: "/certificates/english-proficiency-certificate.pdf",
  },
];

export default function Home() {
  return (
    <main id="top">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header>
        <a className="logo" href="#top" aria-label="Kian home">
          KIAN<span>®</span>
        </a>

        <nav aria-label="Primary navigation">
          <a href="#about">Profile</a>
          <a href="#work">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="availability" href="#contact">
          <i />
          Available for internship
        </a>
      </header>

      <section className="hero">
        <div className="hero-meta">
          <p>Digital Innovation Technology</p>
          <p>Rangsit University · Thailand</p>
        </div>

        <div className="hero-title">
          <p className="eyebrow">Business × Technology</p>

          <h1>
            Building digital
            <br />
            <span>ideas that work.</span>
          </h1>
        </div>

        <div className="hero-lower">
          <p className="intro-line">
            I&apos;m Kian—a digital innovation student focused on product
            thinking, digital transformation, and practical technology.
          </p>

          <a className="explore" href="#work">
            <span>Explore selected work</span>
            <b>↘</b>
          </a>
        </div>

        <div className="coordinates" aria-hidden="true">
          <span>13.7563° N</span>
          <span>100.5018° E</span>
        </div>
      </section>

      <section className="statement" id="about">
        <p className="section-tag">01 · Profile</p>

        <p className="statement-copy">
          I work at the intersection of <strong>business strategy</strong> and{" "}
          <strong>technology delivery</strong>—understanding the real problem,
          shaping the product direction, and helping turn ideas into useful
          outcomes.
        </p>

        <div className="focus-grid">
          {focus.map((item) => (
            <article key={item.id}>
              <span>{item.id}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="work" id="work">
        <div className="work-heading">
          <p className="section-tag">02 · Selected Projects</p>

          <h2>
            Proof of work<span>.</span>
          </h2>

          <p>
            Real projects across commerce, library management, connected
            devices, web applications, databases, mobile development, and
            product delivery.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              {project.youtubeId ? (
                <div className={`project-video ${project.tone}`}>
                  <div className="video-topbar">
                    <span>Recorded project demo</span>

                    <span>
                      {project.id} /{" "}
                      {String(projects.length).padStart(2, "0")}
                    </span>
                  </div>

                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}`}
                    title={`${project.name} demonstration video`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />

                  <div className="video-footer">
                    <span>Demonstration archive</span>
                    <span>Original deployment unavailable</span>
                  </div>
                </div>
              ) : project.image ? (
                <div className={`project-image ${project.tone}`}>
                  <div className="project-image-topbar">
                    <span>Featured project</span>

                    <span>
                      {project.id} /{" "}
                      {String(projects.length).padStart(2, "0")}
                    </span>
                  </div>

                  <img
                    src={project.image}
                    alt={`${project.name} homepage`}
                  />

                  <div className="project-image-footer">
                    <span>Live production project</span>
                    <span>Full-stack e-commerce</span>
                  </div>
                </div>
              ) : (
                <div className={`project-art ${project.tone}`}>
                  <span className="project-no">{project.id}</span>
                  <div className="orb" />
                  <p>{project.mark}</p>

                  <span className="art-caption">
                    KIAN / PROJECT ARCHIVE / 2026
                  </span>
                </div>
              )}

              <div className="project-info">
                <p className="project-category">{project.category}</p>

                <h3>{project.name}</h3>

                <p className="project-summary">{project.summary}</p>

                {project.recordedDemo && (
                  <p className="demo-note">
                    <span />
                    Recorded demonstration available
                  </p>
                )}

                {project.liveUrl && (
                  <p className="live-note">
                    <span />
                    Live production website
                  </p>
                )}

                <ul aria-label={`${project.name} technologies`}>
                  {project.stack.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>

                <div className="project-links">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live website <span>↗</span>
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub repository <span>↗</span>
                    </a>
                  )}

                  {project.youtubeId && (
                    <a
                      href={`https://youtu.be/${project.youtubeId}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open demo video <span>↗</span>
                    </a>
                  )}

                  {!project.liveUrl &&
                    !project.githubUrl &&
                    !project.youtubeId && (
                      <a href="#contact">
                        Project details <span>↗</span>
                      </a>
                    )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="certificates" id="certificates">
        <div className="certificates-heading">
          <p className="section-tag">03 · Certificates</p>

          <h2>
            Learning with
            <br />
            <span>evidence.</span>
          </h2>

          <p>
            Professional certificates, language qualifications, and future
            learning achievements.
          </p>
        </div>

        <div className="certificate-grid">
          {certificates.map((certificate) => (
            <article className="certificate-card" key={certificate.id}>
              <div className="certificate-top">
                <span>{certificate.id}</span>

                <span className="certificate-status">
                  <i />
                  {certificate.status}
                </span>
              </div>

              <div className="certificate-icon" aria-hidden="true">
                <span>✓</span>
              </div>

              <div className="certificate-content">
                <p>Professional certification</p>

                <h3>{certificate.title}</h3>

                <div className="certificate-meta">
                  <span>{certificate.issuer}</span>
                  <span>{certificate.year}</span>
                </div>

                {certificate.file ? (
                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View certificate <span>↗</span>
                  </a>
                ) : (
                  <p className="certificate-file-note">
                    Digital certificate will be added
                  </p>
                )}
              </div>
            </article>
          ))}

          <article className="certificate-card certificate-upcoming">
            <div className="certificate-top">
              <span>NEXT</span>
              <span>Future learning</span>
            </div>

            <div className="upcoming-symbol" aria-hidden="true">
              +
            </div>

            <div className="certificate-content">
              <p>Continuous development</p>

              <h3>More certificates coming</h3>

              <p className="upcoming-description">
                This space is reserved for future qualifications in product
                management, digital transformation, and business technology.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="contact" id="contact">
        <div>
          <p className="section-tag">04 · Contact</p>

          <p>
            Open to internships, collaborations, and interesting digital
            problems.
          </p>
        </div>

        <h2>
          Let&apos;s create something
          <br />
          <em>useful.</em>
        </h2>

        <div className="contact-links">
          <a href="mailto:yazarhein2005@gmail.com">
            Email me <span>↗</span>
          </a>

          <a
            href="https://github.com/Kian-Cruz"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span>↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/yazar-hein-2005kc"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <span>↗</span>
          </a>

          <a href="/cv/Yazar_Hein_CV.docx" download>
            Download CV <span>↓</span>
          </a>
        </div>
      </section>

      <footer>
        <p>KIAN® · Digital Innovation Portfolio</p>
        <p>Based in Thailand · From Myanmar</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}