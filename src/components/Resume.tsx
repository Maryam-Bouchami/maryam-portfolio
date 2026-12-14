// src/components/Resume.tsx
import Experiences from "./Experiences";
import AcademicBackground from "./AcademicBackground";

export default function Resume() {
  return (
    <section className="resume-section"  id="resume">
      <div className="container">
      
        <h2 className="resume-title">Resume</h2>

        <div className="resume-grid">
          <Experiences />
          <AcademicBackground />
        </div>
      </div>
    </section>
  );
}
