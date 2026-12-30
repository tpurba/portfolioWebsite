import { ArrowUpRight, Code2 } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import bibliotraceImage from "@/assets/bibliotrace.png";
import bopitImage from "@/assets/bopit.png";
import codeReaderImage from "@/assets/CodeReaderTest.jpg";
import familySearchImage from "@/assets/familySearch.jpg";
import orcImage from "@/assets/orc.jpg";
import pantryImage from "@/assets/pantryAI.jpg";
import tradeoffLogo from "@/assets/tradeoff_logo.png";
import tweeterImage from "@/assets/tweeter.png";
import projectData from "@/data/projects.json";
import "./Projects.css";

interface Project {
  id: number;
  title: string;
  subtitle: string;
  period: string;
  livePage: string;
  overview: string;
  techStack: string[];
  image?: string;
}

const projects: Project[] = projectData.map((project) => ({
  id: project.id,
  title: project.title,
  subtitle: project.subtitle,
  period: project.period,
  livePage: project.livePage,
  overview: project.overview,
  techStack: project.techStack,
  image:
    "image" in project
      ? project.image
      : "horzimage" in project
        ? project.horzimage
        : undefined,
}));

const projectImages: Record<string, string> = {
  bibliotrace: bibliotraceImage,
  bopit: bopitImage,
  orc: orcImage,
  pantryAI: pantryImage,
  codeReader: codeReaderImage,
  familySearch: familySearchImage,
  tradeoff: tradeoffLogo,
  tweeter: tweeterImage,
};

function Projects() {
  return (
    <div className="projects-page min-h-screen bg-primary text-primary-foreground">
      <SiteHeader activePage="projects" />

      <main className="projects-main">
        <section className="projects-intro" aria-labelledby="projects-title">
          <p className="projects-eyebrow"><span /> Selected Work</p>
          <h1 id="projects-title">Projects</h1>
          <p>
            A collection of applications and experiments built to solve practical
            problems and create useful experiences.
          </p>
        </section>

        <section className="projects-grid" aria-label="Project portfolio">
          {projects.map((project) => {
            const image = project.image ? projectImages[project.image] : undefined;
            const containImage =
              project.image === "tradeoff" ||
              project.image === "tweeter" ||
              project.image === "bopit" ||
              project.image === "familySearch";

            return (
              <article className="project-card" key={project.id}>
                <div className={`project-preview${containImage ? " project-preview--contain" : ""}`}>
                  {image ? (
                    <img
                      className={containImage ? "project-preview-image--contain" : undefined}
                      src={image}
                      alt={`${project.title} preview`}
                    />
                  ) : (
                    <div className="project-preview-placeholder" aria-hidden="true">
                      <Code2 />
                    </div>
                  )}
                </div>

                <div className="project-card-content">
                  <p className="project-meta">{project.subtitle} <span>·</span> {project.period}</p>
                  <h2>{project.title}</h2>
                  <p className="project-overview">{project.overview}</p>

                  <div className="project-tech" aria-label="Technologies">
                    {project.techStack.slice(0, 4).map((technology) => (
                      <span key={technology}>{technology.trim()}</span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span>+{project.techStack.length - 4}</span>
                    )}
                  </div>

                  <a
                    className="project-link"
                    href={project.livePage}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Project <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </section>
      </main>

      <footer className="projects-footer">
        <span>Beaverton, OR <span aria-hidden="true">·</span> Open to Remote</span>
        <a href="mailto:takun.purba@gmail.com">takun.purba@gmail.com</a>
      </footer>
    </div>
  );
}

export default Projects;