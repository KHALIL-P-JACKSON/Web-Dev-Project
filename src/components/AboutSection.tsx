import FieldTestingGallery from './FieldTestingGallery';
import CareerTimeline from './CareerTimeline';
import ResumeCard from './ResumeCard';

export default function AboutSection() {
  return (
    <section id="Experience" aria-labelledby="experience-heading">
      <h1 id="experience-heading">Work &amp; Experience</h1>
      <CareerTimeline />
      <div className="resume-line">
        <div>
          <h2>Engineering skills</h2>
          <p>
            Kotlin, Python, TypeScript, JavaScript, SQL, Android, Jetpack
            Compose, React and AWS.
          </p>
        </div>
        <ResumeCard />
      </div>
      <FieldTestingGallery />
    </section>
  );
}
