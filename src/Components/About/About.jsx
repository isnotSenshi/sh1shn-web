import { useReveal } from '../../Utils/hooks';
import AsciiCube from '../AsciiCube/AsciiCube';
import './About.css';

const skills = [
  'TypeScript',
  'JavaScript, HTML & CSS',
  'React (7 years)',
  'Java',
  'NestJS',
  'GraphQL',
  'Module Federation',
  'Electron',
  'Flutter',
  'Python',
  'Oracle / SQL',
  'OpenShift',
  'Jenkins',
  'AI agents & MCP',
  'RAG pipelines',
  'LLM fine-tuning (LoRA)',
  'ExLlama',
  'Ollama',
];

const About = () => {
  const ref = useReveal();

  return (
    <section id="about" className="about reveal" ref={ref}>
      <h2 className="numbered-heading">About Me</h2>

      <div className="about-inner">
        <div className="about-text">
          <p>
            I'm a Full Stack Software Developer based in Buenos Aires,
            Argentina, with 7+ years of experience building and maintaining web
            applications at enterprise scale.
          </p>
          <p>
            I work across the entire stack — from crafting responsive frontends with React (7 years),
            TypeScript, HTML, CSS and JavaScript, to building powerful backend services with a versatile toolkit
            tailored to each project's needs, to taking ownership of production deployments and
            DevOps practices. Currently at {' '}
            <a href="https://weplan-latam.com" target="_blank" rel="noopener noreferrer">
              WePlan
            </a>
            , where I develop internal tools and systems for managing users at
            enterprise scale in the telecommunications industry, across Argentina,
            Paraguay and Uruguay.
          </p>
          <p>
            Outside work, I build AI-powered environments for communication, organization
            and software development, with LLM agents, MCP, RAG pipelines and LoRA
            fine-tuning of open-weights models running locally.
          </p>
          <p>Here are a few technologies I've been working with recently 🛠</p>
          <ul className="skills-list">
            {skills.map(s => <li key={s}>{s}</li>)}
          </ul>
        </div>

        <AsciiCube />
      </div>
    </section>
  );
};

export default About;
