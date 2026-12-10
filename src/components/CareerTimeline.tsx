import { milestones } from '../data/portfolio';

export default function CareerTimeline() {
  return (
    <div className="experience-list">
      {milestones.map((job) => (
        <article key={job.id}>
          <p className="job-dates">{job.dates}</p>
          <h2>{job.role}</h2>
          <strong>{job.employer} · Atlanta, Georgia</strong>
          <ul className="highlights">
            {job.work.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
