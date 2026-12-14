// src/components/Experiences.tsx
import ExperienceItem from "./ExperienceItem";

const experiences = [
  {
    year: "MAY 2026 – PRESENT",
    role: "AI Visual Content Creator",
    company: "Light Kitch",
    description:
      "Producing 50+ AI-assisted visuals a month for marketing and web projects, using Midjourney and Google Gemini. Each visual is adapted to the client's brand guidelines. AI-assisted workflows cut production time by about 20%.",
  },
  {
    year: "2023 – MARCH 2026",
    role: "WordPress Developer",
    company: "Psynapse",
    description:
      "Built and maintained 10+ WordPress sites with Elementor for a French training organisation. Applied on-page SEO and cut average loading time by about 20%. Kept 15+ sites up to date and improved their navigation.",
  },
  {
    year: "2019 – 2020",
    role: "Webmaster",
    company: "Léni Tunisia",
    description:
      "Built and maintained registration sites for trade shows and professional events. Managed content and exhibitor and visitor registration forms, and solved technical issues.",
  },
    {
    year: "2016 – 2017",
    role: "Quality Operator",
    company: "IMR Tunisia",
    description:
      "Daily quality control of the work of the web crawling engineers: I checked that the archived sites were collected correctly and met the set standards.",
  },
];

export default function Experiences() {
  return (
    <div className="resume-column">
      <div className="column-header">
        <span className="column-icon">🧳</span>
        <h3>Professional Experience</h3>
      </div>

      <div className="timeline">
        {experiences.map((exp, index) => (
          <ExperienceItem
            key={index}
            year={exp.year}
            role={exp.role}
            company={exp.company}
            description={exp.description}
            isLast={index === experiences.length - 1}
          />
        ))}
      </div>
    </div>
  );
}
