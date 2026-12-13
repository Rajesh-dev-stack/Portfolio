import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Download,
  FileText,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ExternalLink,
} from "lucide-react";
import {
  profile as me,
  documents,
  skills,
  experience as job,
  education as edu,
} from "./data/profile";
import { Header } from "./components/Header";
import { Projects, Certificates } from "./components/Work";
const mail = "mailto:" + me.email;
function Social() {
  return (
    <>
      <a href={me.github} target="_blank" rel="noreferrer">
        <Github />
        GitHub
      </a>
      <a href={me.linkedin} target="_blank" rel="noreferrer">
        <Linkedin />
        LinkedIn
      </a>
    </>
  );
}
function Hero() {
  return (
    <section id="home">
      <div>
        <div className="availability">
          <i />
          Open to internship opportunities
        </div>
        <h1>
          Hi, I’m {me.name}
          <span>.</span>
        </h1>
        <div className="sub">Building software with purpose.</div>
        <p>{me.intro}</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <a className="button primary" href="#projects">
            View Projects <ArrowDown />
          </a>
          <a className="button" download href={documents[0].url}>
            <Download />
            Download Resume
          </a>
        </div>
        <div className="links mt-5">
          <Social />
          <a href={mail}>
            <Mail />
            Email
          </a>
        </div>
      </div>
      <div className="art" aria-hidden="true">
        <img
          src="/knot.svg"
          alt=""
          width="440"
          height="420"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
function Background() {
  return (
    <>
      <section id="about" className="split">
        <div>
          <h2>About Me</h2>
          <p className="location">
            <MapPin />
            {me.city}
          </p>
        </div>
        <div className="space-y-4">
          {me.about.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </section>
      <Projects />
      <section>
        <h2>Technical Toolkit</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-9">
          {Object.entries(skills).map(([s, t]) => (
            <div key={s}>
              <h3 className="minor">{s}</h3>
              <p>{t}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="experience" className="split">
        <h2>Experience</h2>
        <div className="timeline">
          <small>{job.duration}</small>
          <h3>{job.role}</h3>
          <h4>{job.company}</h4>
          <p>{job.text}</p>
        </div>
      </section>
      <section id="education" className="split">
        <h2>Education</h2>
        <div className="timeline">
          <small>{edu.dates}</small>
          <h3>{edu.school}</h3>
          <h4>{edu.degree}</h4>
          <p>{edu.standing}</p>
          <h4 className="mt-6">Hackathons</h4>
          <p>{edu.activities}</p>
        </div>
      </section>
      <Certificates />
      <section id="documents">
        <h2>Resume &amp; CV</h2>
        <p className="lead">
          Download my resume or detailed CV for more on my education, technical
          skills and projects.
        </p>
        <div className="cards">
          {documents.map((d) => (
            <article key={d.title} className="card p-6">
              <h3 className="flex items-center gap-3">
                <FileText />
                {d.title}
              </h3>
              <p className="my-3">{d.text}</p>
              <div className="links">
                <a
                  href={d.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={"View " + d.title}
                >
                  View PDF
                  <ExternalLink />
                </a>
                <a href={d.url} download aria-label={"Download " + d.title}>
                  <Download />
                  Download PDF
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
function Contact() {
  const [feedback, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(me.email);
      set("Email copied.");
    } catch {
      set("Select the email address above to copy it manually.");
    }
  }
  return (
    <>
      <section id="contact" className="split">
        <div>
          <h2>Let’s Connect</h2>
          <p className="location">
            <MapPin />
            {me.city}
          </p>
        </div>
        <div>
          <p>{me.contact}</p>
          <a className="block my-5 font-semibold break-all" href={mail}>
            {me.email}
          </a>
          <div className="flex gap-3 flex-wrap">
            <a href={mail} className="button primary">
              <Mail />
              Send Email
            </a>
            <button className="button" onClick={copy}>
              <Copy />
              Copy Email
            </button>
          </div>
          <p role="status" className="text-sm pt-2">
            {feedback}
          </p>
          <div className="links">
            <Social />
          </div>
        </div>
      </section>
    </>
  );
}
export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" className="wrap">
        <Hero />
        <Background />
        <Contact />
      </main>
      <footer className="wrap links rule py-6">
        <p className="mr-auto">
          © {new Date().getFullYear()} {me.name}
        </p>
        <Social />
        <a href="#home">
          Back to top
          <ArrowUp />
        </a>
      </footer>
    </>
  );
}
