function ProjectCard({ project }) {
  return (
    <article className="card h-100 project">
      <div className="card-body d-flex flex-column">
        <h3 className="h5 card-title">{project.title}</h3>
        <p className="card-text">{project.description}</p>
        <ul className="stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        {project.repo && (
          <a className="btn btn-outline-dark mt-auto align-self-start" href={project.repo}>
            Ver código
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
