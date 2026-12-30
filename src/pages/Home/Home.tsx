import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Code2,
  GraduationCap,
  MapPin,
  Rocket,
  Cloud,
} from "lucide-react";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import fields from "@/assets/fields.png";
import "./Home.css";
import pixelAvatar from "@/assets/takun-pixel-avatar-256.png";
const technologies = [
  "React",
  "TypeScript",
  "JavaScript",
  "Python",
  "Azure",
  "SQL",
  ".NET",
  "Docker",
  "Kubernetes",
];

function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-primary text-primary-foreground">
      <section
        className="home-hero"
        id="home"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(8, 13, 23, 0.94) 0%, rgba(8, 13, 23, 0.62) 43%, rgba(8, 13, 23, 0.3) 100%), linear-gradient(0deg, rgba(8, 13, 23, 0.96) 0%, transparent 42%, rgba(8, 13, 23, 0.28) 100%), url(${fields})`,
        }}
      >
        <SiteHeader activePage="home" variant="hero" />

        <div className="home-hero-content">
          <div className="home-intro">
            <p className="home-greeting">Hello, I’m</p>
            <h1>Takun <span>Purba</span></h1>
            <h2>Software Engineer</h2>
            <div className="home-accent-line" />
            <p className="home-summary">
              Building scalable, user-focused applications
              <br className="desktop-break" /> with modern technologies.
            </p>
            {/* <div className="home-actions"> */}
            <div className="flex flex-wrap items-center gap-4 mt-[21px]">
              <Link className="home-button home-button-primary" to="/projects">
                <Code2 size={17} />
                View My Projects
                <ArrowRight size={17} />
              </Link>
              <a className="home-button home-button-secondary" href="#about">
                Learn More
                <ArrowDown size={16} />
              </a>
            </div>
          </div>

          <aside className="home-highlights" aria-label="Professional highlights">
            <div className="home-highlight" id="experience">
              <BriefcaseBusiness />
              <div><strong>2+ Years</strong><span>Professional Experience</span></div>
            </div>
            <div className="home-highlight">
              <GraduationCap />
              <div><strong>B.S. Computer Science</strong><span>BYU, 2025</span></div>
            </div>
            <div className="home-highlight" id="contact">
              <MapPin />
              <div><strong>Beaverton, OR, USA</strong><span>Open to Remote</span></div>
            </div>
          </aside>
        </div>

        <div className="home-tech" id="skills">
          <span className="home-tech-label">Tech Stack</span>
          <span className="home-tech-rule" />
          <div className="home-tech-list">
            {technologies.map((technology) => (
              <span className="home-tech-item" key={technology}>{technology}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="home-about" id="about">
        <img className="home-about-image" src={pixelAvatar} alt="Takun Purba" />
        <div className="home-about-copy">
          <p className="home-eyebrow"><span /> About Me</p>
          <h2>Turning Ideas into<br />Impactful Solutions</h2>
          <p>
            I’m Takun Purba, a Software Engineer with a passion for building
            performant, scalable, and maintainable applications. I graduated
            from BYU with a B.S. in Computer Science and build full-stack
            solutions with modern frameworks and cloud technologies.
          </p>
          <Link className="home-about-link" to="/about">Get to Know Me <ArrowRight size={16} /></Link>
        </div>
        <div className="home-strengths">
          <div className="home-strength">
            <Rocket />
            <div><strong>Full-Stack Development</strong><span>React, TypeScript, Python &amp; more</span></div>
          </div>
          <div className="home-strength">
            <Cloud />
            <div><strong>Cloud &amp; DevOps</strong><span>Azure, Docker, Kubernetes</span></div>
          </div>
          <div className="home-strength">
            <ChartNoAxesCombined />
            <div><strong>Problem Solving</strong><span>Building scalable solutions</span></div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
