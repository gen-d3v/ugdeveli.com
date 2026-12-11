import { useEffect, useRef, useState, type MouseEvent } from "react";
import Card, { type ProjectStatus } from "../../components/card/Card";
import ProjectModal from "../../components/modal/ProjectModal";
import styles from "./Homepage.module.css";
import { NDA, gitHub, kilic, auas } from "../../assets";
import {
  ansible,
  debianLinux,
  docker,
  git,
  hibernate,
  java,
  openTofu,
  postgreSql,
  proxmox,
  react,
  spring,
  jsts,
  vue,
} from "../../assets/logo";
import { AnimatePresence } from "motion/react";

function scrollToSection(id: string) {
  return (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
}

type ProjectSection = {
  title: string;
  content: string;
};

type Project = {
  id: string;
  title: string;
  summary: string;
  logo?: string;
  status: ProjectStatus;
  technologies: string[];
  nda?: boolean;
  repositoryUrl?: string;
  demoUrl?: string;
  sections: ProjectSection[];

};

const techStack = [
  { name: "Java", logo: java },
  { name: `JavaScript
          /TypeScript`, logo: jsts },
];

const frameworks = [
  { name: "Spring Boot", logo: spring },
  { name: "React", logo: react },
  { name: "Vue.js", logo: vue },
  { name: "PostgreSQL", logo: postgreSql },
  { name: "JPA / Hibernate", logo: hibernate },
];

const infrastructure = [
  { name: "Proxmox VE", logo: proxmox },
  { name: "Git", logo: git },
  { name: "Docker", logo: docker },
  { name: "Ansible", logo: ansible },
  { name: "Debian Linux", logo: debianLinux },
  { name: "OpenTofu", logo: openTofu },
];

const projects: Project[] = [
  {
    id: "update-monitor",
    title: "Update Monitor 2026",
    summary:
      "Automates the detection and notification of software updates for customer applications.",
sections: [
  {
    title: "Overview",
    content: `An ongoing third-year internship project focused on automating the detection of available software updates for customer applications. The project aims to reduce manual verification efforts and improve the reliability of update information.`,
  },
  {
    title: "My role",
    content: `As the sole engineer on the project, I am responsible for researching detection methods, defining the architecture, and designing and developing the solution based on customer requirements.`,
  },
  {
    title: "Technical approach",
    content: `The solution is being developed using Spring Boot and is designed to support multiple detection methods, including APIs, RSS feeds, web scraping, and browser automation. WebMagic is used to extract version information from web pages.`,
  },
  {
    title: "Research",
    content: `Alongside development, I investigate how software vendors publish update information, which detection methods can be applied, and how the reliability of retrieved version information can be assessed.`,
  },
],
    logo: NDA,
    status: "in-progress",
    technologies: [
      "Java",
      "Springboot",
      "Docker"
    ],
    nda: true,
  },
  {
    id: "workforce-crm",
    title: "Privacy-Focused Workforce CRM 2026",
    summary:
      "A web application for securely managing workers and employment relationships.",
  sections: [
  {
    title: "Overview",
    content: `A workforce management application designed for a local security company to centralize employee records and employment-related administration.`,
  },
  {
    title: "My role",
    content: `I am responsible for designing and developing the application, with particular attention to secure data management and the company's operational requirements.`,
  },
  {
    title: "Technical approach",
    content: `The application is being developed using Spring Boot, with encryption mechanisms for protecting sensitive information. Privacy, data protection, and GDPR requirements are considered throughout the design process.`,
  },
  {
    title: "Current state",
    content: `Development is currently on hold while I focus on my internship. The long-term objective is to prepare the application for practical business use.`,
  },
],
    logo: kilic,
    status: "on-hold",
       technologies: [
        "Java",
        "Spring boot",
        "PostgreSql",
        "JPA / Hibernate",
        "JavaScript/TypeScript",
        "React",
    ],
  },
  {
    id: "proxmox-home-lab",
    title: "Proxmox Home Lab 2026",
    summary: "Three-node home cluster automated with OpenTofu and Ansible.",
   sections: [
  {
    title: "Overview",
    content: `A self-hosted, three-node Proxmox cluster built using refurbished hardware. The project serves as a personal environment for experimenting with virtualization, infrastructure automation, and application deployment.`,
  },
  {
    title: "My role",
    content: `I am responsible for the design, configuration, maintenance, and continuous expansion of the infrastructure. The homelab also serves as a development and testing environment for my other projects.`,
  },
  {
    title: "Infrastructure as Code",
    content: `Virtual machines are provisioned using OpenTofu, while Ansible is used to automate server configuration and management. The infrastructure hosts PostgreSQL instances, Docker containers, and development environments.`,
  },
  {
    title: "Infrastructure automation",
    content: `A Raspberry Pi acts as the Ansible control node, enabling centralized server management and remote power management through Wake-on-LAN and automated shutdown procedures.`,
  },
],
    logo: gitHub,
    status: "in-progress",
           technologies: [
            	"Proxmox VE", 
              "OpenTofu", 
              "Ansible", 
              "Docker", 
              "Debian"
    ],
    repositoryUrl: "https://github.com/gen-d3v/Homelab"
  },
  {
    id: "studio-cr-cloud",
    title: "Studio CR Cloud — Private Cloud for Cyber Resilience 2026",
    summary:
      "Proxmox-based platform for cybersecurity education and exercises.",
  sections: [
  {
    title: "Overview",
    content: `A multidisciplinary university project focused on designing a private cloud environment for cybersecurity education, penetration-testing competitions, Capture the Flag challenges, and cyber wargames.`,
  },
  {
    title: "My role",
    content: `I served as Product Owner and acted as a liaison between the client and the development team. My responsibilities included requirements management, stakeholder communication, hardware procurement, and supporting technical decision-making.`,
  },
  {
    title: "Technical contributions",
    content: `I contributed to infrastructure prototyping, reviewed network designs, and provided feedback on risk treatment plans and the project's decision-making framework.`,
  },
  {
    title: "Security and governance",
    content: `I participated in governance discussions with the university's Information Manager to explore infrastructure hosting possibilities. I also authored an Information Security and Privacy (IB&P) assessment addressing the project's security and privacy risks and requirements.`,
  },
  {
    title: "Project handover",
    content: `To support project continuity, I designed a hybrid architecture and created a knowledge base for the succeeding project team.`,
  },
],
    logo: auas,
    status: "completed",
           technologies: [
            "Proxmox VE", 
            "Linux"
    ],
  },
  {
    id: "election-results-explorer",
    title: "Election Results Explorer 2025",
    summary: "Spring Boot application for processing Dutch election results.",
   sections: [
  {
    title: "Overview",
    content: `A university project focused on making Dutch election results more accessible to young adults through an interactive web application. This was my first Java project.`,
  },
  {
    title: "My role",
    content: `My primary responsibility was designing and developing an XML parser for the 2021, 2023, and 2025 election datasets, with my contributions primarily focused on backend development and data processing.`,
  },
  {
    title: "Technical approach",
    content: `Using Domain-Driven Design principles, I separated the data-processing component from the web application, allowing other team members to transform the extracted records into relational data. The project was developed using Java, Spring Boot, JPA/Hibernate, and Vue.js.`,
  },
  {
    title: "Performance optimization",
    content: `I improved data-loading performance through query optimization, database indexing, and caching, reducing the relevant loading time from approximately 15 seconds to a few milliseconds.`,
  },
],
    logo: auas,
    status: "completed",
           technologies: [
            	"Java", 
              "Spring Boot", 
              "JPA/Hibernate", 
              "JavaScript/TypeScript",
              "Vue.js"
    ],
  },
  {
    id: "webshop",
    title: "WebShop 2025",
    summary: "A JavaScript/TypeScript webshop for selling games.",
   sections: [
  {
    title: "Overview",
    content: `A university team project focused on developing an e-commerce platform for selling video games in collaboration with product owners.`,
  },
  {
    title: "My role",
    content: `I contributed to the development of the application while experimenting with software architecture and project organization, ensuring that my contributions remained aligned with the team's work.`,
  },
  {
    title: "Technical approach",
    content: `The project introduced me to N-layer architecture, object-oriented design, separation of concerns, and dependency injection in JavaScript/TypeScript. I applied these principles to organize my contributions into components with clearly defined responsibilities.`,
  },
  {
    title: "Key learnings",
    content: `Through this project, I developed a stronger understanding of how architectural decisions influence maintainability, development efficiency, and collaboration within a software engineering team.`,
  },
],
    logo: auas,
    status: "completed",
           technologies: [
            "JavaScript/TypeScript",
            "sql"
    ],
  },
  
];

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);

  const handleMobileNavigation =
    (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingUp = currentScrollY < lastScrollY.current;

      setHeaderVisible(currentScrollY < 80 || scrollingUp || mobileMenuOpen);

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  return (
    <div className={styles.homePage}>
      <div className={styles.portfolioShell}>
        <aside className={styles.leftSidebar}>
          <a
            className={styles.siteTitle}
            href="#about"
            onClick={scrollToSection("about")}
          >
            ugdeveli.com
          </a>

          <nav className={styles.sideNav} aria-label="Page sections">
            <a href="#about" onClick={scrollToSection("about")}>
              About
            </a>
            <a href="#experience" onClick={scrollToSection("experience")}>
              Experience
            </a>
            <a href="#projects" onClick={scrollToSection("projects")}>
              Projects
            </a>
             <a href="#tech-stack" onClick={scrollToSection("tech-stack")}>
              Tech Stack
            </a>
          </nav>

          <small className={styles.sidebarFooter}>
            © 2026 Umut Gençay Develi
          </small>
        </aside>

        <main className={styles.content}>
          <header id="about" className={styles.hero}>
            <p className={styles.greeting}>How you doin’?</p>
            <h1 className={styles.name}>I’m Umut Gençay Develi</h1>
            <p className={styles.nameNote}>I go by Gençay or Gen.</p>
            <h2 className={styles.role}>Software Engineering student</h2>

            <p>
              I’m a third-year student in the HBO-ICT bachelor’s programme,
              specializing in Software Engineering, at the Amsterdam University
              of Applied Sciences (AUAS). I expect to graduate in July 2028 and
              am currently working on a project as part of my internship.
            </p>

            <p>
              I take a problem-first approach to software development. I choose
              the technologies that best fit the problem, and I’m interested in
              how modern AI and LLM tools can support the development process.
            </p>

            <p>
              I have experience working in Agile development environments using Scrum, with an emphasis on iterative development, collaboration, and continuous improvement.
            </p>

            <p>
              Alongside software development, I have experience working as a
              business engineer. I have created diagrams to communicate
              requirements, processes, and system designs, including C4 model
              diagrams (primarily levels 1 and 2), BPMN diagrams, and UML class
              and use case diagrams. I also served as product owner for Studio
              CR Cloud — Private Cloud for Cyber Resilience (2026), a university
              project.
            </p>
            <p>
              Outside of coding, I enjoy going to the gym, playing video games
              such as Cyberpunk 2077 and Elden Ring, watching TV shows and
              anime, and reading technology blogs.
            </p>
          </header>

          <section
            id="experience"
            className={styles.experience}
            aria-labelledby="experience-title"
          >
            <h2 id="experience-title">Experience</h2>

            <article>
              <h3>Software Engineering Intern</h3>
              <p className={styles.date}>Aug 2026 – present</p>
              <p>
                Working on a software solution for identifying available
                application updates, including backend development and
                integrations with external data sources.
              </p>
            </article>

            <article>
              <h3>Student Mentor — Amsterdam University of Applied Sciences</h3>
              <p className={styles.date}>Sept 2025 – July 2026</p>
              <p>
                Supported first-year students through code reviews and guidance
                on APIs, Web Components, object-oriented programming, and
                selected SOLID principles. The coursework primarily used
                JavaScript/TypeScript.
              </p>
            </article>
          </section>


          <section id="projects" aria-labelledby="projects-title">
            <h2 id="projects-title">Projects</h2>

            <div className={styles.projectGrid}>
              {projects.map((project) => (
                <Card
                  id={project.id}
                  key={project.id}
                  title={project.title}
                  summary={project.summary}
                  logo={project.logo}
                  status={project.status}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </div>
          </section>

          <section
            id="tech-stack"
            className={styles.techStack}
            aria-labelledby="tech-stack-title"
          >
            <h2 id="tech-stack-title">Tech Stack</h2>

            <div className={styles.techCategory}>
              <h3>Languages</h3>
              <ul className={styles.techGrid}>
                {techStack.map((tech) => (
                  <li className={styles.techItem} key={tech.name}>
                    <img src={tech.logo} alt="" />
                    <span>{tech.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.techCategory}>
              <h3>Frameworks &amp; Data</h3>
              <ul className={styles.techGrid}>
                {frameworks.map((tech) => (
                  <li className={styles.techItem} key={tech.name}>
                    <img src={tech.logo} alt="" />
                    <span>{tech.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.techCategory}>
              <h3>Infrastructure &amp; Tools</h3>
              <ul className={styles.techGrid}>
                {infrastructure.map((tech) => (
                  <li className={styles.techItem} key={tech.name}>
                    <img src={tech.logo} alt="" />
                    <span>{tech.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

        </main>

        <aside className={styles.rightSidebar} aria-label="External links">
          <h2>Contact me</h2>

          <a className={styles.downloadButton} href="/files/cvUGD.pdf" download>
            Download CV
          </a>

          <a
            href="https://github.com/gen-d3v"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/gen%C3%A7ay-develi-744b29183/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className={styles.contactButton}
            href="mailto:gencay98.develi@gmail.com"
          >
            Email
          </a>
        </aside>

        <AnimatePresence>
          {selectedProject && (
            <ProjectModal
              key={selectedProject.id}
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>
        <header
          className={`${styles.mobileHeader} ${
            headerVisible || mobileMenuOpen
              ? styles.mobileHeaderVisible
              : styles.mobileHeaderHidden
          }`}
        >
          <div className={styles.mobileBar}>
            <a className={styles.siteTitle} href="/">
              ugdeveli.com
            </a>

            <button
              className={styles.menuButton}
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <span aria-hidden="true">{mobileMenuOpen ? "×" : "☰"}</span>
              <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
            </button>
          </div>

          {mobileMenuOpen && (
            <nav
              className={styles.mobileNav}
              id="mobile-navigation"
              aria-label="Main navigation"
            >
              <a href="#about" onClick={handleMobileNavigation("about")}>
                About
              </a>
              <a
                href="#experience"
                onClick={handleMobileNavigation("experience")}
              >
                Experience
              </a>
              <a
                href="#tech-stack"
                onClick={handleMobileNavigation("tech-stack")}
              >
                Tech Stack
              </a>
              <a href="#projects" onClick={handleMobileNavigation("projects")}>
                Projects
              </a>

              <details className={styles.contactSubmenu}>
                <summary>
                  <span>Contact me</span>
                  <span className={styles.menuArrow} aria-hidden="true">
                    ⌄
                  </span>
                </summary>

                <div className={styles.socialLinks}>
                  <a href="/files/cvUGD.pdf" download>
                    Download CV
                  </a>
                  <a href="mailto:gencay98.develi@gmail.com">Email</a>
                  <a
                    href="https://github.com/gen-d3v"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/gen%C3%A7ay-develi-744b29183/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                </div>
              </details>
            </nav>
          )}
        </header>
      </div>
    </div>
  );
}
