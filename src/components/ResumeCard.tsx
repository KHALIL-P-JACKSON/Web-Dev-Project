import { resumeUrl } from '../data/portfolio';

export default function ResumeCard() {
  return (
    <a
      className="menu-button resume-preview"
      href={resumeUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      View résumé (PDF) ↗
    </a>
  );
}
