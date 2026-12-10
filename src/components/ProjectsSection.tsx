import { useState } from 'react';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';

function ProjectsSection() {
  const [selectedId, setSelectedId] = useState(projects[0].id);
  const project =
    projects.find((item) => item.id === selectedId) ?? projects[0];
  return (
    <section id="Projects" aria-labelledby="projects-heading">
      <h1 id="projects-heading">Select a project</h1>
      <div className="project-console">
        <div className="save-list" role="group" aria-label="Projects">
          {projects.map((item) => {
            const preview =
              'editions' in item ? item.editions[0].preview : item.preview;
            return (
              <button
                type="button"
                key={item.id}
                aria-pressed={item.id === project.id}
                onClick={() => setSelectedId(item.id)}
                className="save-row"
              >
                <img
                  src={import.meta.env.BASE_URL + preview.image}
                  alt=""
                  width="58"
                  height="58"
                />
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.category}</small>
                </span>
              </button>
            );
          })}
        </div>
        <ProjectCard key={project.id} project={project} />
      </div>
    </section>
  );
}
export default ProjectsSection;
