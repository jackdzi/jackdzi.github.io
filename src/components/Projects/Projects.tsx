import projectData from "./projects_data";

const Projects = () => (
  <section className="band" id="projects">
    <h2>Things I'm working on</h2>
    {projectData.map((project) => (
      <article className="project" key={project.id}>
        <a className="project-image" href={project.link} tabIndex={-1} aria-hidden="true">
          <img src={project.image} alt="" width="1920" height="1200" loading="lazy" />
        </a>
        <div className="project-text">
          <h3>{project.title}</h3>
          <p className="project-summary">{project.summary}</p>
          <p>{project.text}</p>
          <ul className="tech" aria-label="Built with">
            {project.tech.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <a className="text-link" href={project.link} aria-label={`${project.title} on GitHub`}>
            View on GitHub
          </a>
        </div>
      </article>
    ))}
  </section>
);

export default Projects;
