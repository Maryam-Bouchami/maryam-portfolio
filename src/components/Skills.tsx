// src/components/Skills.tsx
const webSkills = [
  "WordPress",
  "Elementor",
  "SEO",
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Bootstrap",
  "Git",
];

const visualSkills = ["Midjourney", "Google Gemini", "Photoshop", "Canva"];

const otherSkills = [
  "Psychology",
  "Arabic",
  "French",
  "English",
  "Swedish (learning)",
];

export default function Skills() {
  return (
    <div className="skills-wrapper">
      <div className="skills-row">
        {webSkills.map((skill) => (
          <span key={skill} className="skill-tag teal-tag">
            {skill}
          </span>
        ))}
      </div>

      <div className="skills-row">
        {visualSkills.map((skill) => (
          <span key={skill} className="skill-tag violet-tag">
            {skill}
          </span>
        ))}
      </div>

      <div className="skills-row">
        {otherSkills.map((skill) => (
          <span key={skill} className="skill-tag orange-tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}