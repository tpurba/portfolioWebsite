import { CircleCheck } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import "./Experience.css";

interface ExperienceEntry {
  title: string;
  organization: string;
  location: string;
  technologies?: string;
  period: string;
  highlights: string[];
  bullets?: boolean;
}

const experienceEntries: ExperienceEntry[] = [
  {
    title: "Full Stack Developer",
    organization: "OpenRoad Global",
    location: "Dallas, OR",
    technologies: "React, TypeScript, Python, Azure, Salesforce Apex/LWC",
    period: "Sep 2025 – Current",
    bullets: true,
    highlights: [
      "Built ALICE AI driver call/text bot (Azure Foundry, Twilio, Salesforce) for automated live location check-ins.",
      "Engineered Carrier Sense AI scoring (<3s) and quote automation generating 32,000+ emails and 320+ loads won.",
      "Shipped public Python + React/TS Azure shipment tracking (7,000+ requests) and live route quoting portal.",
      "Automated 10,000+ Salesforce loads via Apex pipelines, plus Shiply, P44, MacroPoint, and Highway integrations.",
    ],
  },
  {
    title: "Software Engineer Intern",
    organization: "Church of Jesus Christ of Latter-day Saints",
    location: "Riverton, UT",
    technologies: "React, Sitefinity, JavaScript, HTML/CSS",
    period: "Apr 2025 – Aug 2025",
    highlights: [
      "Built BYU Pathways student evaluation workflows, delivered English-to-Portuguese localization enabling 1,500+ Portuguese-speaking beta applicants, and led a live product demo to the BYU Pathways president.",
    ],
  },
  {
    title: "Fullstack Web Developer",
    organization: "Office of Research & Computing",
    location: "Provo, UT",
    technologies: "VAST API, PHP, JavaScript, SQL, NIST Auth",
    period: "Jan 2024 – Apr 2025",
    highlights: [
      "Developed a VAST live storage API serving 6,000+ researchers, improved admin username search speed by 50%, shipped NIST-compliant password resets (200+ users), and built dynamic protected-data compliance forms.",
    ],
  },
  {
    title: "Japanese Translator",
    organization: "Missionary Training Center",
    location: "Provo, UT & Nagoya, Japan",
    period: "Nov 2022 – Jun 2023",
    highlights: [
      "Provided live Japanese translation for 120+ volunteers and translated 100+ documents, videos, and live broadcasts.",
    ],
  },
];

function Experience() {
  return (
    <div className="experience-page min-h-screen bg-primary text-primary-foreground">
      <SiteHeader activePage="experience" />

      <main className="experience-main">
        <div className="experience-heading">
          <p className="experience-eyebrow"><span /> Experience</p>
          <h1>Work Timeline</h1>
        </div>

        <section className="experience-list" aria-label="Work experience">
          {experienceEntries.map((entry) => (
            <article className="experience-card" key={`${entry.organization}-${entry.period}`}>
              <header className="experience-card-header">
                <div>
                  <h2>{entry.title} <span>—</span> {entry.organization}</h2>
                  <p>
                    {entry.location}
                    {entry.technologies && <> <span>·</span> {entry.technologies}</>}
                  </p>
                </div>
                <time>{entry.period}</time>
              </header>

              {entry.bullets ? (
                <ul className="experience-highlights experience-highlights-grid">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>
                      <CircleCheck aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="experience-description">{entry.highlights[0]}</p>
              )}
            </article>
          ))}
        </section>
      </main>

      <footer className="experience-footer">
        <span>Beaverton, OR <span aria-hidden="true">·</span> Open to Remote</span>
        <a href="mailto:takun.purba@gmail.com">takun.purba@gmail.com</a>
      </footer>
    </div>
  );
}

export default Experience;