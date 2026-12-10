import type { Project } from '../data/projects';
import AppScreenshotPreview from './AppScreenshotPreview';
import { currentBuild } from '../data/portfolio';
function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" aria-labelledby="selected-project">
      <h2 id="selected-project">{project.title}</h2>
      <p>{project.description}</p>
      {project.preview.screenshots?.length ? (
        <AppScreenshotPreview
          projectId={project.id}
          projectTitle={project.title}
          screenshots={project.preview.screenshots}
        />
      ) : (
        <img
          className={
            project.preview.kind === 'app' ? 'project-icon' : 'project-shot'
          }
          src={import.meta.env.BASE_URL + project.preview.image}
          alt={project.preview.alt}
        />
      )}
      <ul className="tools" aria-label="Technologies">
        {project.technologies.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
      <ul className="highlights">
        {project.highlights.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {project.id === 'portfolio' && (
        <p className="build-note">
          <strong>Currently building</strong> {currentBuild.description}
        </p>
      )}
      <div className="actions">
        {project.websiteUrl && (
          <a
            className="menu-button"
            href={project.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit site ↗
          </a>
        )}
        <a
          className="menu-button"
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View code ↗
        </a>
      </div>
    </article>
  );
}
export default ProjectCard;
