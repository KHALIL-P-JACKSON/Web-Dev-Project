import { useState } from 'react';
import type { Project } from '../data/projects';
import AppScreenshotPreview from './AppScreenshotPreview';
import { currentBuild } from '../data/portfolio';
function ProjectCard({ project }: { project: Project }) {
  const [selectedEditionId, setSelectedEditionId] = useState<string>();
  const editions = 'editions' in project ? project.editions : undefined;
  const details =
    'editions' in project
      ? (project.editions.find((edition) => edition.id === selectedEditionId) ??
        project.editions[0])
      : project;

  return (
    <article className="project-card" aria-labelledby="selected-project">
      <h2 id="selected-project">{project.title}</h2>
      {editions && (
        <div
          className="screen-options project-editions"
          role="group"
          aria-label={project.title + ' editions'}
        >
          {editions.map((edition) => (
            <button
              key={edition.id}
              type="button"
              className="screen-option"
              aria-pressed={edition === details}
              onClick={() => setSelectedEditionId(edition.id)}
            >
              {edition.label}
            </button>
          ))}
        </div>
      )}
      <p>{details.description}</p>
      {details.preview.screenshots?.length ? (
        <AppScreenshotPreview
          projectId={project.id}
          projectTitle={project.title}
          screenshots={details.preview.screenshots}
        />
      ) : (
        <img
          className={
            details.preview.kind === 'app' ? 'project-icon' : 'project-shot'
          }
          src={import.meta.env.BASE_URL + details.preview.image}
          alt={details.preview.alt}
        />
      )}
      <ul className="tools" aria-label="Technologies">
        {details.technologies.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
      <ul className="highlights">
        {details.highlights.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {project.id === 'portfolio' && (
        <p className="build-note">
          <strong>Currently building</strong> {currentBuild.description}
        </p>
      )}
      <div className="actions">
        {details.websiteUrl && (
          <a
            className="menu-button"
            href={details.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit site ↗
          </a>
        )}
        <a
          className="menu-button"
          href={details.repositoryUrl}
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
