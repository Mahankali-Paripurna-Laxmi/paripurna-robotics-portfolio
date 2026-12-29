import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Github, Linkedin, Mail, MapPin, Download, Cpu, Bot,
  Code2, BrainCircuit, RadioTower, ExternalLink, GraduationCap,
  BriefcaseBusiness, BookOpen, ChevronRight, Menu, X
} from "lucide-react";
import "./styles.css";

const GITHUB = "https://github.com/mahankalipari-eng";
const LINKEDIN = "https://www.linkedin.com/in/mahankali-paripurna-laxmi-7794b336b/";
const EMAIL = "2420040061@klh.edu.in";

const projects = [
  {
    number: "01", type: "ROBOTICS · EMBEDDED SYSTEMS", title: "13-DOF Humanoid Robot",
    description: "A team-built humanoid robot designed around ESP32 and coordinated servo control. Led a four-member team and worked on movement sequencing, embedded programming and hardware integration.",
    tags: ["ESP32", "Arduino", "C/C++", "Servo Motors", "Bluetooth"],
    icon: Bot, status: "PROJECT", link: "https://github.com/mahankalipari-eng/13DOF-Humanoid-Robot"
  },
  {
    number: "02", type: "AUTONOMOUS NAVIGATION", title: "Warehouse Robot Navigation",
    description: "A Webots warehouse simulation using a TurtleBot3 Burger and LiDAR-based obstacle detection. The project explores A*, Dijkstra and D* Lite path planning across different obstacle-density conditions, with a focus on path and motion energy evaluation.",
    tags: ["Webots", "TurtleBot3", "LiDAR", "A*", "Dijkstra", "D* Lite"],
    icon: RadioTower, status: "IN PROGRESS"
  },
  {
    number: "03", type: "AI · PREDICTIVE ANALYTICS", title: "NEXUS-AI",
    description: "An interactive warehouse intelligence prototype for travel-time prediction, anomaly detection and adaptive route planning. Model evaluation uses synthetic simulation data and metrics including MAE, RMSE and R².",
    tags: ["Python", "Streamlit", "Machine Learning", "Anomaly Detection"],
    icon: BrainCircuit, status: "PROTOTYPE", link: "https://github.com/mahankalipari-eng/nexus-AI"
  },
  {
    number: "04", type: "FULL-STACK · HEALTHCARE", title: "MediQueue",
    description: "A hospital queue and appointment management application with a React frontend, Node.js/Express backend and MongoDB Atlas database. Includes patient authentication and work on ML-based waiting-time prediction concepts.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Python"],
    icon: Code2, status: "PROJECT"
  },
  {
    number: "05", type: "MACHINE LEARNING", title: "Iris Flower Prediction",
    description: "A supervised-learning classification project using the Iris dataset, covering data preparation, model training, prediction and classification evaluation.",
    tags: ["Python", "Scikit-learn", "Classification"],
    icon: BrainCircuit, status: "PROJECT"
  },
  {
    number: "06", type: "COMPUTER VISION · SMART SYSTEMS", title: "AI-Based Smart Traffic Signal",
    description: "Explored an intelligent traffic-management concept using AI-based vehicle detection and adaptive signal control as part of a Smart India Hackathon initiative.",
    tags: ["Python", "YOLO", "AI/ML", "Computer Vision"],
    icon: RadioTower, status: "CONCEPT"
  }
];

const skills = [
  ["Programming", "C", "C++", "Python", "Java"],
  ["HDL & Digital Design", "Verilog HDL", "RTL Design Concepts", "Digital Electronics", "FPGA Fundamentals"],
  ["Embedded Systems", "ESP32", "Arduino", "Bluetooth", "Sensor Integration", "Servo Control"],
  ["Robotics", "Webots", "TurtleBot3", "LiDAR", "Path Planning", "Obstacle Avoidance"],
  ["AI & Machine Learning", "Scikit-learn", "Classification", "Regression", "Data Preprocessing", "Model Evaluation"],
  ["Web & Tools", "React.js", "Node.js", "Express.js", "Streamlit", "MongoDB", "Git", "GitHub"]
];

function RobotVisual() {
  return (
    <div className="robot-stage" aria-label="Futuristic humanoid robot technical illustration">
      <div className="robot-halo"/>
      <div className="robot-scan scan-one"/>
      <div className="robot-scan scan-two"/>
      <div className="robot-label label-top"><span className="label-dot"/> 13-DOF HUMANOID PLATFORM</div>
      <svg className="humanoid-svg" viewBox="0 0 430 520" role="img" aria-label="Stylized humanoid robot">
        <defs>
          <linearGradient id="botMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e5eaff"/><stop offset=".42" stopColor="#8798bd"/><stop offset="1" stopColor="#303d60"/></linearGradient>
          <linearGradient id="botDark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#384b70"/><stop offset="1" stopColor="#111b31"/></linearGradient>
          <linearGradient id="botGlow" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9d7cff"/><stop offset="1" stopColor="#5ee4ef"/></linearGradient>
          <filter id="botShadow"><feGaussianBlur stdDeviation="8"/></filter>
        </defs>
        <ellipse cx="215" cy="487" rx="112" ry="16" fill="#54dce8" opacity=".16" filter="url(#botShadow)"/>
        {/* antenna and head */}
        <path d="M215 47V70" stroke="#8da3ca" strokeWidth="5" strokeLinecap="round"/>
        <circle cx="215" cy="40" r="7" fill="#62e5ed" stroke="#d6ffff" strokeWidth="2"/>
        <path d="M174 91 Q174 72 193 68 L237 68 Q256 72 256 91 L250 145 Q246 161 230 165 L200 165 Q184 161 180 145Z" fill="url(#botMetal)" stroke="#d4e0f7" strokeWidth="2"/>
        <path d="M183 105 Q215 89 247 105 L244 133 Q215 145 186 133Z" fill="#101a30" stroke="#7e91b7" strokeWidth="2"/>
        <path d="M193 119h15m14 0h15" stroke="#68e5ee" strokeWidth="6" strokeLinecap="round"/>
        <path d="M207 150h16" stroke="#a98cff" strokeWidth="3" strokeLinecap="round"/>
        {/* neck and torso */}
        <path d="M201 164h28v24h-28z" fill="url(#botDark)" stroke="#8da2c6" strokeWidth="2"/>
        <path d="M169 188 Q215 171 261 188 L278 278 Q215 304 152 278Z" fill="url(#botMetal)" stroke="#c5d5f2" strokeWidth="2"/>
        <path d="M183 199 Q215 188 247 199 L254 263 Q215 278 176 263Z" fill="url(#botDark)" stroke="#8398c0" strokeWidth="2"/>
        <path d="M195 216h40v31h-40z" rx="5" fill="#111a2e" stroke="#6de3ec" strokeWidth="2"/>
        <path d="M201 225h28m-28 8h20m-20 8h24" stroke="url(#botGlow)" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="215" cy="258" r="5" fill="#a88aff"/>
        <path d="M158 203l-19 22 13 34 22-9m104-44 19 22-13 34-22-9" fill="url(#botDark)" stroke="#9eb1d2" strokeWidth="2"/>
        {/* arms */}
        <path d="M155 207L125 225 102 291" fill="none" stroke="url(#botMetal)" strokeWidth="23" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M275 207l30 18 23 66" fill="none" stroke="url(#botMetal)" strokeWidth="23" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="125" cy="225" r="15" fill="#253653" stroke="#a9bbdc" strokeWidth="3"/>
        <circle cx="305" cy="225" r="15" fill="#253653" stroke="#a9bbdc" strokeWidth="3"/>
        <circle cx="102" cy="291" r="12" fill="#263957" stroke="#9db0d2" strokeWidth="3"/>
        <circle cx="328" cy="291" r="12" fill="#263957" stroke="#9db0d2" strokeWidth="3"/>
        <path d="M102 301l-8 34 14 5 11-34m209-5 8 34-14 5-11-34" fill="url(#botDark)" stroke="#9db0d2" strokeWidth="2"/>
        {/* hips and legs */}
        <path d="M169 278 Q215 294 261 278 L252 320 Q215 338 178 320Z" fill="url(#botDark)" stroke="#a9bbdc" strokeWidth="2"/>
        <circle cx="185" cy="321" r="13" fill="#273957" stroke="#9eafd0" strokeWidth="3"/>
        <circle cx="245" cy="321" r="13" fill="#273957" stroke="#9eafd0" strokeWidth="3"/>
        <path d="M185 332L176 405m69-73 9 73" stroke="url(#botMetal)" strokeWidth="29" strokeLinecap="round"/>
        <path d="M176 405l-7 48m85-48 7 48" stroke="#52688f" strokeWidth="23" strokeLinecap="round"/>
        <circle cx="176" cy="405" r="13" fill="#253653" stroke="#b3c5e4" strokeWidth="3"/>
        <circle cx="254" cy="405" r="13" fill="#253653" stroke="#b3c5e4" strokeWidth="3"/>
        <path d="M156 457h39l8 19q-21 12-56 0zM235 457h39l9 19q-21 12-56 0z" fill="url(#botDark)" stroke="#9fb3d7" strokeWidth="2"/>
        <path d="M165 467h28m49 0h28" stroke="#5ee4ef" strokeWidth="3" strokeLinecap="round"/>
        {/* joints and details */}
        <path d="M165 220l-7 12m107-12 7 12M174 292h82M198 180h34" stroke="#62dce9" strokeWidth="3" opacity=".9"/>
        <circle cx="215" cy="185" r="3" fill="#66e5ed"/>
      </svg>
      <div className="robot-label label-left"><b>13</b><span>DEGREES OF<br/>FREEDOM</span></div>
      <div className="robot-label label-right"><b>ESP32</b><span>CONTROL<br/>SYSTEM</span></div>
      <div className="robot-label label-bottom"><span className="pulse-dot"/> ROBOTICS / EMBEDDED / AI</div>
      <div className="stage-cross cross-a">+</div><div className="stage-cross cross-b">+</div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const nav = ["About", "Skills", "Projects", "Experience", "Research", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">P.</span><span>PARIPURNA<span className="brand-dot">/</span>ROBOTICS</span></a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href={`mailto:${EMAIL}`}>Let's connect <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> ECE ROBOTICS · EMBEDDED SYSTEMS · AI/ML</div>
            <h1>Engineering the<br/><span className="gradient-text">future in motion.</span></h1>
            <p className="hero-sub">I'm <strong>Mahankali Paripurna Laxmi</strong> — an ECE and Robotics student building at the intersection of humanoid robotics, embedded systems, intelligent navigation and AI/ML.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-ghost" href={`mailto:${EMAIL}`}><Mail size={16}/> Contact me</a>
            </div>
            <div className="hero-meta"><span><MapPin size={15}/> Hyderabad, India</span><span className="meta-divider"/><span>ECE · Robotics · AI/ML</span></div>
          </div>
          <RobotVisual />
          <div className="scroll-note"><span/> SCROLL TO EXPLORE</div>
        </section>

        <section className="ticker" aria-label="Areas of interest"><div className="ticker-track">{["ROBOTICS","EMBEDDED SYSTEMS","FPGA & VERILOG","ARTIFICIAL INTELLIGENCE","AUTONOMOUS SYSTEMS","ROBOTICS","EMBEDDED SYSTEMS","FPGA & VERILOG"].map((x,i)=><span key={i}>{x}<b>✳</b></span>)}</div></section>

        <section className="section-wrap content-section" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="about-grid">
            <h2>Curious by nature.<br/><span className="muted-heading">Engineer by practice.</span></h2>
            <div className="about-text"><p>I'm currently pursuing a B.Tech in Electronics and Communication Engineering at KL University. I enjoy connecting ideas across hardware and software — from microcontrollers and digital logic to intelligent applications and robot navigation.</p><p>Through academic projects and an AI/ML internship, I've been building practical experience in programming, prototyping, simulation and problem-solving. I'm especially interested in hardware engineering, RTL design, design verification, robotics and embedded software.</p>
              <div className="quick-facts"><div><strong>2024–2028</strong><span>B.Tech · ECE</span></div><div><strong>8.44 / 10</strong><span>CGPA</span></div><div><strong>6 months</strong><span>AI/ML internship</span></div></div>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="skills">
          <div className="section-heading"><div><div className="section-kicker">02 / TOOLKIT</div><h2>Skills & technologies</h2></div><p>A growing toolkit across hardware, software and intelligent systems.</p></div>
          <div className="skills-grid">{skills.map(([title,...items],i)=><article className="skill-card" key={title}><span className="skill-index">0{i+1}</span><h3>{title}</h3><div className="tag-list">{items.map(t=><span className="tag" key={t}>{t}</span>)}</div></article>)}</div>
        </section>

        <section className="section-wrap content-section" id="projects">
          <div className="section-heading"><div><div className="section-kicker">03 / SELECTED WORK</div><h2>Projects with purpose.</h2></div><p>Hands-on explorations in robotics, machine learning and full-stack engineering.</p></div>
          <div className="projects-grid">{projects.map(p=>{const Icon=p.icon;const destination=p.link || `${GITHUB}?tab=repositories`;return <a className="project-card project-link" key={p.number} href={destination} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} on GitHub`}><div className="project-top"><span className="project-number">{p.number} / 06</span><span className="project-icon"><Icon size={21}/></span></div><div className="project-type">{p.type}</div><h3>{p.title}</h3><p>{p.description}</p><div className="tag-list">{p.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div><div className="project-bottom"><span className={p.status==="IN PROGRESS"?"status-pill progress":"status-pill"}>{p.status}</span><span className="project-open-label">{p.link ? "VIEW REPOSITORY" : "BROWSE GITHUB"} <ArrowUpRight size={16}/></span></div></a>})}</div>
        </section>

        <section className="section-wrap content-section" id="experience">
          <div className="section-kicker">04 / EXPERIENCE & EDUCATION</div>
          <div className="timeline-grid">
            <div><h2>Experience</h2><article className="timeline-card"><div className="timeline-date">JUNE 2026 — DECEMBER 2026</div><h3>AI/ML Intern</h3><div className="timeline-org">Tharas Systems and Solutions · Hyderabad</div><ul><li>Worked on AI/ML projects involving data processing, machine-learning model development and practical problem-solving.</li><li>Applied Python and machine-learning concepts to develop and evaluate software-based solutions.</li><li>Gained hands-on experience developing, integrating and improving AI/ML applications.</li></ul><span className="status-pill">COMPLETED</span></article></div>
            <div><h2>Education</h2><article className="timeline-card"><div className="timeline-date">2024 — 2028</div><h3>Bachelor of Technology</h3><div className="timeline-org">Electronics and Communication Engineering</div><p>KL University · Hyderabad, Telangana</p><div className="education-score"><GraduationCap size={18}/><strong>8.44 / 10 CGPA</strong></div><p className="small-note">Academic focus and interests: digital electronics, Verilog HDL, FPGA fundamentals, embedded systems, robotics and AI/ML.</p></article></div>
          </div>
        </section>

        <section className="section-wrap content-section" id="research">
          <div className="section-heading"><div><div className="section-kicker">05 / RESEARCH</div><h2>Exploring beyond the build.</h2></div><p>Research work focused on practical engineering problems and emerging technologies.</p></div>
          <div className="research-list">
            <article className="research-item"><div className="research-icon"><BookOpen/></div><div><span className="project-type">CO-AUTHORED PAPER · COMPLETED</span><h3>Containment of Ransomware Through Network Isolation and Detection Using a Dual-Layered Defense System</h3><p>Explored ransomware detection and containment using network isolation, Access Control Lists (ACLs) and Syslog monitoring through Cisco Packet Tracer simulations.</p></div><span className="research-count">01</span></article>
            <article className="research-item"><div className="research-icon"><RadioTower/></div><div><span className="project-type">ONGOING RESEARCH</span><h3>Energy-Efficient MIMO Techniques for IoT</h3><p>Collaborating on research into Multiple-Input Multiple-Output (MIMO) technology and energy-efficient wireless communication techniques for IoT applications.</p></div><span className="research-count">02</span></article>
          </div>
        </section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div className="section-kicker">06 / GET IN TOUCH</div><h2>Have an idea?<br/><span className="gradient-text">Let's make it real.</span></h2><p>I'm interested in learning, collaborating and exploring opportunities in robotics, embedded systems, hardware and AI/ML.</p><a className="button button-primary" href={`mailto:${EMAIL}`}>Say hello <ArrowUpRight size={17}/></a><div className="contact-links"><a href={`mailto:${EMAIL}`}><Mail size={17}/> {EMAIL}</a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={13}/></a><a href={GITHUB} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ExternalLink size={13}/></a></div></div></section>
      </main>
      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">P.</span><span>PARIPURNA<span className="brand-dot">/</span>ROBOTICS</span></a><span>Designed & built with curiosity · © {new Date().getFullYear()} Mahankali Paripurna Laxmi</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
