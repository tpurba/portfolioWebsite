import { GraduationCap, Languages, MapPin } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import pixelAvatar from "@/assets/takun-pixel-avatar-256.png";
import "./About.css";

function About() {
  return (
    <div className="about-page min-h-screen bg-primary text-primary-foreground">
      <SiteHeader activePage="about" />

      <main className="about-main">
        <section className="about-intro" aria-labelledby="about-title">
          <img className="about-avatar" src={pixelAvatar} alt="Pixel art portrait of Takun Purba" />
          <div className="about-copy">
            <p className="about-eyebrow"><span /> About Me</p>
            <h1 id="about-title">Turning Ideas into Impactful Solutions</h1>
            <p>
              I’m <strong>Takun Purba</strong>, a Software Engineer based in Beaverton, OR with
              2+ years of hands-on experience shipping production web apps, AI automation,
              and cloud infrastructure. I graduated from Brigham Young University in 2025
              with a B.S. in Computer Science (3.61 GPA).
            </p>
            <p>
              Whether automating freight workflows at OpenRoad Global, localizing
              applications for 1,500+ students, or building accessible
              three-tap tools for young cancer patients, I care deeply about software that
              works reliably for real people.
            </p>
          </div>
        </section>

        <section className="about-cards" aria-label="More about Takun">
          <article className="about-card">
            <GraduationCap aria-hidden="true" />
            <h2>Education &amp; Honors</h2>
            <p>
              B.S. Computer Science at BYU (3.61 GPA, Apr 2025). Recipient of the
              President’s Leadership Council Scholarship, MSS Scholarship, and 3rd Place
              Capstone Project.
            </p>
          </article>

          <article className="about-card">
            <Languages aria-hidden="true" />
            <h2>Bilingual Communicator</h2>
            <p>
              Fluent in English and Japanese (live translation for 120+ volunteers in
              Nagoya &amp; Provo).
            </p>
          </article>

          <article className="about-card">
            <MapPin aria-hidden="true" />
            <h2>Location &amp; Availability</h2>
            <p>
              Based in Beaverton, OR and open to remote or hybrid Software Engineer roles
              across Full-Stack, Cloud, and AI-enabled products.
            </p>
          </article>
        </section>
      </main>

      <footer className="about-footer">
        <span>Beaverton, OR <span aria-hidden="true">·</span> Open to Remote</span>
        <a href="mailto:takun.purba@gmail.com">takun.purba@gmail.com</a>
      </footer>
    </div>
  );
}

export default About;