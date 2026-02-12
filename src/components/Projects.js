import React from "react";
import "./Projects.css";

function Projects() {
  const projectData = [
    {
      title: "Portfolio Classic",
      description:
        "A responsive multi-page portfolio website built using HTML, CSS and JavaScript with clean UI design.",
      github: "https://github.com/subbulakshmi24/portfolio",
      tech: ["HTML", "CSS", "JavaScript"]
    },
    {
      title: "Sanju's Fancy Hub",
      description:
        "A modern React-based web application with interactive UI and responsive design.",
      github: "https://github.com/subbulakshmi24/real-",
      tech: ["React", "CSS", "JavaScript"]
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">My Projects</h2>

      <div className="projects-container">
        {projectData.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech.map((tech, i) => (
                <span key={i} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="github-btn"
            >
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
