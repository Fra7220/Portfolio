import { Molecules } from './Molecules';

const Arrow = () => <img className="arrow" src="/assets/arrow-right.svg" alt="" />;

const projects = [
  {
    name: 'Digital Fatigue AI',
    description: 'A machine-learning project that analyzes user behavior to detect and predict digital fatigue, with insights to help manage screen time.',
  },
  {
    name: 'Skin Cancer Risk Predictor',
    description: 'A predictive model that estimates skin cancer risk from clinical data and personal health factors to support early awareness.',
  },
  {
    name: 'Skin Cancer Detector',
    description: 'An image-classification system for skin lesions, designed to support early detection and diagnosis.',
  },
  {
    name: 'ClinicFlow',
    description: 'A hospital management system for patient records, appointments, billing, and clinic workflows.',
  },
  {
    name: 'Weather App',
    description: 'A Python application that fetches current weather information and forecasts for a chosen location.',
  },
  {
    name: 'Expenses Tracker',
    description: 'A Python application for recording daily expenses and reviewing spending summaries.',
  },
];

export function App() {
  return <>
    <div data-nosnippet="">
      <a className="skip" href="#main">Skip to content</a>
      <header className="header"><a className="monogram" href="#home" aria-label="Francis Chantulo home">F<span>C</span></a><nav aria-label="Main navigation"><a href="#about">About</a><a href="#education">Education</a><a href="#vision">Vision</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav></header>
    </div>
    <main id="main">
      <section className="hero" id="home" aria-labelledby="hero-title" data-nosnippet="">
        <img className="hero-art" src="/assets/molecules.svg" alt="" />
        <Molecules /><div className="hero-content"><h1 id="hero-title">FRANCIS<span>CHANTULO</span></h1><a className="text-link" href="#about"><span>Meet Francis</span><Arrow /></a></div>
      </section>
      <section className="education section" id="education" aria-labelledby="education-title" data-nosnippet=""><div><p className="eyebrow">My</p><h2 id="education-title">ACADEMIC<br/><span>JOURNEY</span></h2></div><div className="education-detail"><h3>Biomedical Engineering</h3><p>Malawi University of Science and Technology (MUST)</p><span className="status">Currently studying</span></div></section>
      <section className="about section" id="about" aria-labelledby="about-title">
        <div data-nosnippet=""><h2 id="about-title">MEET <span>FRANCIS.</span></h2></div>
        <div className="prose">
          <p>I am a biomedical engineering student at the Malawi University of Science and Technology. I am also a certified data scientist from WorldQuant University and serve as Vice President of A.X.I.S.</p>
          <a className="text-link small" href="#education"><span data-nosnippet="">Explore my education</span><Arrow /></a>
        </div>
      </section>
      <section className="vision about section" id="vision" aria-labelledby="vision-title" data-nosnippet=""><div><p className="eyebrow">Engineering for better care</p><h2 id="vision-title">MY <span>VISION.</span></h2></div><div className="prose"><p>I want to use engineering to help solve problems in healthcare. As I study biomedical engineering, I’m learning how thoughtful designs and useful technology can support patients and the people who care for them.</p></div></section>
      <section className="about section" id="projects" aria-labelledby="projects-title" data-nosnippet="">
        <div><p className="eyebrow">Selected work</p><h2 id="projects-title">PROJECTS.</h2></div>
        <div className="project-list">
          {projects.map(({ name, description }) => <article className="project" key={name}>
            <h3>{name}</h3>
            <p>{description}</p>
          </article>)}
        </div>
      </section>
      <section className="contact section" id="contact" aria-labelledby="contact-title" data-nosnippet=""><p className="eyebrow">Stay connected</p><h2 id="contact-title">LET’S <span>CONNECT.</span></h2><p>Email me at <a href="mailto:chantulofrancis4@gmail.com"><u>chantulofrancis4@gmail.com</u></a> or find me on GitHub and LinkedIn.</p><div className="social-links"><a href="https://github.com/Fra7220" target="_blank" rel="noopener noreferrer"><img src="/assets/github.svg" alt="" /><span>GitHub</span><span className="sr-only"> (opens in a new tab)</span></a><a href="https://www.linkedin.com/in/francis-chantulo-332836369" target="_blank" rel="noopener noreferrer"><img src="/assets/linkedin.svg" alt="" /><span>LinkedIn</span><span className="sr-only"> (opens in a new tab)</span></a></div></section>
    </main>
    <div data-nosnippet="">
      <footer><a className="footer-name" href="#home">FRANCIS CHANTULO</a><p>Biomedical engineering student · MUST</p><a href="#home">Back to top</a></footer>
    </div>
  </>;
}
