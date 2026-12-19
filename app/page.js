import { getProjects } from "@/lib/getProjects";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const allProjects = await getProjects();
  const projects = allProjects.slice(0, 6);

  return (
    <>
      <section id="home" className="hero">
        <canvas id="particleCanvas"></canvas>
        <div className="wrap hero-inner">
          <div className="hero-text">
            <p className="eyebrow">// <span id="rotateRole"></span><span className="cursor-blink">&nbsp;</span></p>
            <h1>Hi, I'm <span className="accent-name">Hirtik Kumar</span></h1>
            <p className="hero-sub">Software Engineer building cross-platform mobile apps (iOS &amp; Android) and high-converting full-stack web applications — from clean UI to scalable APIs and production deployment.</p>

            <div className="hero-actions">
              <a className="btn btn-primary magnetic" href="#projects">View Projects</a>
              <a className="btn btn-ghost magnetic" href="#contact">
                <i className="fa-solid fa-paper-plane"></i> Hire Me
              </a>
              <a className="btn btn-ghost magnetic" href="/resume_hirtik_kumar.pdf?v=2" target="_blank" rel="noopener">
                <i className="fa-solid fa-download"></i> Résumé
              </a>
            </div>

            <div className="hero-meta">
              <span><i className="fa-solid fa-laptop-code"></i> Software Engineer @ Gitrex</span>
              <span><i className="fa-solid fa-earth-americas"></i> Remote Worldwide · US &amp; PK Hours</span>
              <span><i className="fa-solid fa-briefcase"></i> Open for Remote &amp; Freelance</span>
            </div>
          </div>

          <div className="hero-code">
            <div className="window-bar">
              <span className="dot red"></span><span className="dot amber"></span><span className="dot green"></span>
              <span className="window-title">developer.js</span>
            </div>
            <pre className="code-block"><code>
<span className="code-line"><span className="tok-kw">const</span> <span className="tok-var">developer</span> <span className="tok-punc">=</span> <span className="tok-punc">{"{"}</span></span>
<span className="code-line"><span className="tok-key">  name:</span> <span className="tok-str">'Hirtik Kumar'</span><span className="tok-punc">,</span></span>
<span className="code-line"><span className="tok-key">  role:</span> <span className="tok-str">'Software Engineer'</span><span className="tok-punc">,</span></span>
<span className="code-line"><span className="tok-key">  focus:</span> <span className="tok-punc">[</span><span className="tok-str">'React Native (iOS &amp; Android)'</span><span className="tok-punc">,</span> <span className="tok-str">'Full-Stack Web'</span><span className="tok-punc">]</span><span className="tok-punc">,</span></span>
<span className="code-line"><span className="tok-key">  stack:</span> <span className="tok-punc">[</span><span className="tok-str">'Next.js'</span><span className="tok-punc">,</span> <span className="tok-str">'React'</span><span className="tok-punc">,</span> <span className="tok-str">'Node.js'</span><span className="tok-punc">,</span> <span className="tok-str">'Supabase'</span><span className="tok-punc">,</span> <span className="tok-str">'MongoDB'</span><span className="tok-punc">]</span><span className="tok-punc">,</span></span>
<span className="code-line"><span className="tok-key">  aiWorkflow:</span> <span className="tok-punc">[</span><span className="tok-str">'Cursor'</span><span className="tok-punc">,</span> <span className="tok-str">'Antigravity'</span><span className="tok-punc">,</span> <span className="tok-str">'Claude'</span><span className="tok-punc">]</span><span className="tok-punc">,</span></span>
<span className="code-line"><span className="tok-key">  timezones:</span> <span className="tok-punc">[</span><span className="tok-str">'US (Flexible)'</span><span className="tok-punc">,</span> <span className="tok-str">'EU / UK'</span><span className="tok-punc">,</span> <span className="tok-str">'PK (UTC+5)'</span><span className="tok-punc">]</span><span className="tok-punc">,</span></span>
<span className="code-line"><span className="tok-key">  availableFor:</span> <span className="tok-punc">[</span><span className="tok-str">'Remote Roles'</span><span className="tok-punc">,</span> <span className="tok-str">'Client Projects'</span><span className="tok-punc">]</span><span className="tok-punc">,</span></span>
<span className="code-line"><span className="tok-key">  status:</span> <span className="tok-fn">getStatus</span><span className="tok-punc">()</span></span>
<span className="code-line"><span className="tok-punc">{"}"};</span></span>
<span className="code-line"><span className="tok-kw">export default</span> <span className="tok-var">developer</span><span className="tok-punc">;</span><span className="final-cursor"></span></span>
            </code></pre>
          </div>
        </div>
      </section>

      <section id="stats" className="stats reveal">
        <div className="wrap stats-grid">
          <div className="stat">
            <p className="stat-num" data-target="3" data-suffix="+">0</p>
            <p className="stat-label">Years Building Software</p>
          </div>
          <div className="stat">
            <p className="stat-num" data-target="19" data-suffix="+">0</p>
            <p className="stat-label">Projects Shipped</p>
          </div>
          <div className="stat">
            <p className="stat-num" data-target="20" data-suffix="+">0</p>
            <p className="stat-label">Technologies &amp; Tools</p>
          </div>
          <div className="stat">
            <p className="stat-num" data-target="100" data-suffix="%">0</p>
            <p className="stat-label">Production-Ready Code</p>
          </div>
        </div>
      </section>

      <section id="about" className="about reveal">
        <div className="wrap">
          <p className="section-tag">~/portfolio/about</p>
          <h2>About Me</h2>
          <div className="about-grid">
            <div className="about-photo">
              <div className="about-photo-stage">
                <i className="fa-brands fa-react float-icon fi-react"></i>
                <i className="fa-solid fa-mobile-screen-button float-icon fi-mobile"></i>
                <i className="fa-brands fa-js float-icon fi-js"></i>
                <i className="fa-brands fa-git-alt float-icon fi-git"></i>
                <i className="fa-brands fa-node float-icon fi-node"></i>
                <img src="/hirtik-about.png" alt="Hirtik Kumar" className="about-cutout" />
                <div className="about-badge">
                  <p className="about-badge-title">Software Engineer &amp; Freelancer</p>
                  <p className="about-badge-sub">Final-Year BSCS · SZABIST University</p>
                </div>
              </div>
            </div>
            <div className="about-text">
              <p>
                Software Engineer at Gitrex Technologies with hands-on experience developing cross-platform mobile applications for
                iOS and Android using React Native. Final-year BSCS student at SZABIST University with practical experience in
                mobile and full-stack web development using JavaScript, React, Next.js, Node.js, and modern database technologies.
              </p>
              <p>
                Skilled in building responsive user interfaces, developing application features, integrating APIs, and troubleshooting
                software issues. Passionate about creating scalable, reliable, and user-focused applications while continuously growing as
                a software engineer.
              </p>
              <ul className="about-facts">
                <li><span>Focus</span> Mobile &amp; Full-Stack Web Development</li>
                <li><span>Stack</span> React Native · React · Next.js · Node.js · MongoDB · Supabase</li>
                <li><span>Education</span> BS Computer Science — SZABIST University</li>
                <li><span>Now</span> Software Engineer @ Gitrex Technologies (iOS &amp; Android)</li>
                <li><span>Status</span> <span className="status-value"><span className="status-dot"></span>Open for Projects · Freelancer</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="process reveal">
        <div className="wrap">
          <p className="section-tag">~/portfolio/process</p>
          <h2>How I Work</h2>
          <p className="process-lead">Every project follows the same loop — small enough to stay fast, disciplined enough to ship something solid.</p>
          <div className="process-grid">
            <div className="process-card">
              <p className="process-step">01</p>
              <h3>Understand</h3>
              <p>Start with the actual problem, not the tech — who it's for, what "done" looks like, and what can be cut.</p>
            </div>
            <div className="process-card">
              <p className="process-step">02</p>
              <h3>Build</h3>
              <p>Wireframe fast, then build in small working pieces — UI first, wired to real data as soon as it's ready.</p>
            </div>
            <div className="process-card">
              <p className="process-step">03</p>
              <h3>Test</h3>
              <p>Break it on purpose — edge cases, weird inputs, slow networks — before anyone else finds the cracks.</p>
            </div>
            <div className="process-card">
              <p className="process-step">04</p>
              <h3>Ship &amp; Iterate</h3>
              <p>Deploy, watch how it's actually used, and come back to improve it — done isn't a one-time event.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="skills reveal">
        <div className="wrap">
          <p className="section-tag">~/portfolio/skills</p>
          <h2>Skills</h2>
          <div className="skills-window">
            <div className="window-bar">
              <span className="dot red"></span><span className="dot amber"></span><span className="dot green"></span>
              <span className="window-title">skills.json</span>
            </div>
            <div className="skills-body">
              <div className="skill-group">
                <p className="group-label">"mobile &amp; frontend":</p>
                <div className="skill-grid">
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-brands fa-react"></i><span>React Native</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"80%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-brands fa-react"></i><span>React.js</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"80%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-layer-group"></i><span>Next.js</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"75%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-brands fa-js"></i><span>JavaScript</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"85%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-brands fa-html5"></i><span>HTML5</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"90%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-brands fa-css3-alt"></i><span>CSS3</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"85%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-mobile-screen-button"></i><span>Expo &amp; EAS</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"75%"}}></div></div></div>
                </div>
              </div>
              <div className="skill-group">
                <p className="group-label">"backend &amp; databases":</p>
                <div className="skill-grid">
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-brands fa-node"></i><span>Node.js</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"75%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-server"></i><span>Express.js</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"70%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-plug"></i><span>REST APIs</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"80%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-database"></i><span>MongoDB</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"70%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-bolt supabase-ic"></i><span>Supabase</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"75%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-fire"></i><span>Firebase</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"65%"}}></div></div></div>
                </div>
              </div>
              <div className="skill-group">
                <p className="group-label">"cms, tools &amp; deploy":</p>
                <div className="skill-grid">
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-brands fa-wordpress"></i><span>WordPress</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"85%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-brands fa-shopify"></i><span>Shopify</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"80%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-cart-shopping"></i><span>WooCommerce</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"75%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-brands fa-git-alt"></i><span>Git &amp; GitHub</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"85%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-brands fa-figma"></i><span>Figma</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"70%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-cloud-arrow-up"></i><span>Vercel &amp; Netlify</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"80%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-magnifying-glass-chart"></i><span>SEO</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"75%"}}></div></div></div>
                </div>
              </div>
              <div className="skill-group">
                <p className="group-label">"ai &amp; automation":</p>
                <div className="skill-grid">
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-i-cursor"></i><span>Cursor</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"85%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-meteor"></i><span>Antigravity</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"80%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-robot"></i><span>Claude</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"85%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-brands fa-github"></i><span>Copilot</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"80%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-comment-dots"></i><span>Prompt Engineering</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"85%"}}></div></div></div>
                  <div className="skill-card"><div className="skill-card-top"><i className="fa-solid fa-gears"></i><span>AI Agents &amp; Workflows</span></div><div className="skill-meter"><div className="skill-meter-fill" style={{width:"75%"}}></div></div></div>
                </div>
              </div>
            </div>
          </div>
          <p className="skills-note"><strong>Note:</strong> these percentages reflect hands-on comfort in production — I ship, debug, and own every feature end to end.</p>
          <p className="skills-note"><strong>AI-native engineering:</strong> using Cursor, Antigravity, and Claude lets me move fast on boilerplate while keeping architecture, performance, and security clean.</p>
        </div>
      </section>

      <section id="services" className="services reveal">
        <div className="wrap">
          <p className="section-tag">~/portfolio/services</p>
          <h2>What I Can Build For You</h2>
          <p className="process-lead">Whether you need a reliable remote engineer on your team or a complete product shipped from scratch.</p>
          <div className="services-grid">
            <div className="service-card"><div className="service-icon"><i className="fa-brands fa-react"></i></div><h3>Mobile Apps (React Native)</h3><p>Cross-platform iOS &amp; Android apps with smooth navigation, reusable UI components, API integration, and Expo/EAS deployment.</p></div>
            <div className="service-card"><div className="service-icon"><i className="fa-solid fa-layer-group"></i></div><h3>Full-Stack Web Apps</h3><p>Fast Next.js &amp; React applications wired to Node.js/Express APIs, MongoDB, or Supabase — built to scale cleanly.</p></div>
            <div className="service-card"><div className="service-icon"><i className="fa-solid fa-bolt supabase-ic"></i></div><h3>APIs, Auth &amp; Backends</h3><p>REST APIs, Supabase/Firebase auth, database modeling, real-time features, and third-party integrations done right.</p></div>
            <div className="service-card"><div className="service-icon"><i className="fa-solid fa-cart-shopping"></i></div><h3>Shopify &amp; WordPress</h3><p>Conversion-focused Shopify storefronts, WooCommerce setups, and custom WordPress sites optimized for speed and SEO.</p></div>
            <div className="service-card"><div className="service-icon"><i className="fa-solid fa-mobile-screen-button"></i></div><h3>Responsive UI/UX</h3><p>Pixel-accurate interfaces that feel crisp and fast on every screen size — mobile-first, accessible, and built from scratch.</p></div>
            <div className="service-card"><div className="service-icon"><i className="fa-solid fa-wand-magic-sparkles"></i></div><h3>AI Integrations &amp; Automation</h3><p>Custom AI workflows, LLM integrations, chatbots, and automation pipelines that save real time and deliver reliable output.</p></div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects reveal">
        <div className="wrap">
          <p className="section-tag">~/portfolio/projects</p>
          <h2>Featured Work</h2>
          <p className="process-lead">Live client deployments and full-stack builds shipped to production.</p>
          <div className="project-container">
            {projects.map((p) => (
              <div className="project tilt-card" key={p.id}>
                <div className={`project-banner project-banner-img${p.image ? "" : " img-fallback"}`}>
                  {p.image ? <img src={p.image} alt={p.title} loading="lazy" /> : null}
                </div>
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <ul className="project-features">
                    {p.features.map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                  <div className="tech-tags">
                    {p.tech.map((t, i) => <span key={i}>{t}</span>)}
                  </div>
                  <div className="project-links">
                    <a href={p.url} className="primary" target="_blank" rel="noopener">$ live site</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="projects-cta-row">
            <a href="/projects" className="btn btn-ghost magnetic">$ view all client work ({allProjects.length}+)</a>
            <a href="#contact" className="btn btn-primary magnetic">$ start a project</a>
          </div>
        </div>
      </section>

      <section id="journey" className="journey reveal">
        <div className="wrap">
          <p className="section-tag">~/portfolio/journey</p>
          <h2>Journey So Far</h2>
          <p className="process-lead">From CS fundamentals at SZABIST to shipping live mobile &amp; web products.</p>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <p className="timeline-date">2023 · Foundation</p>
                <h3>Started BSCS @ SZABIST University</h3>
                <p>Built a strong foundation in OOP, Data Structures, DBMS, Software Engineering, and responsive front-end development.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <p className="timeline-date">2024 – 2025 · Industry &amp; Freelance</p>
                <h3>Internships &amp; Real Client Launches</h3>
                <p>Shipped live WordPress, Shopify, and MERN/Next.js builds for international clients alongside internships at Morosoft Technologies and HA Technologies.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <p className="timeline-date">Now · Production</p>
                <h3>Software Engineer @ Gitrex Technologies</h3>
                <p>Developing and maintaining cross-platform iOS &amp; Android apps with React Native while building full-stack Next.js, Node.js, and Supabase systems.</p>
              </div>
            </div>
            <div className="timeline-item timeline-future">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <p className="timeline-date">Next · Collaborations</p>
                <h3>Remote Roles &amp; Product Builds</h3>
                <p>Available for remote software engineering roles, ongoing product retainers, and freelance builds where reliability and clean execution matter.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="experience reveal">
        <div className="wrap">
          <p className="section-tag">~/portfolio/experience</p>
          <h2>Experience &amp; Achievements</h2>
          <p className="process-lead">Roles, internships and hands-on work that got me here.</p>

          <div className="exp-timeline">
            <div className="exp-row">
              <div className="exp-card">
                <p className="exp-title"><i className="fa-solid fa-laptop-code"></i> Software Engineer — Gitrex Technologies Inc</p>
                <p className="exp-meta">Full-time Job <span>·</span> Nov '26 – Present <span>·</span> Islamabad, Pakistan</p>
                <ul className="exp-list">
                  <li>Develop and maintain cross-platform mobile applications for iOS and Android using React Native.</li>
                  <li>Build and refine app screens, reusable UI components, and user-facing features based on product requirements.</li>
                  <li>Collaborate with the team to troubleshoot issues, improve application stability, and deliver ongoing updates.</li>
                </ul>
                <span className="exp-badge">In Progress</span>
              </div>
              <div className="exp-spacer"></div>
            </div>

            <div className="exp-row right-side violet">
              <div className="exp-spacer"></div>
              <div className="exp-card">
                <p className="exp-title"><i className="fa-solid fa-code"></i> Full-Stack Developer Intern — HA Technologies</p>
                <p className="exp-meta">Internship <span>·</span> Jul '25 – Aug '25 <span>·</span> Islamabad, Pakistan</p>
                <ul className="exp-list">
                  <li>Developed responsive web interfaces using HTML5, CSS3, JavaScript, and React.</li>
                  <li>Worked with frontend components, UI layouts, and website functionality to improve user experience.</li>
                  <li>Gained exposure to backend development using Node.js, Express.js, and MongoDB.</li>
                  <li>Explored full-stack development concepts, including REST APIs, server-side logic, and database integration.</li>
                </ul>
                <span className="exp-badge">2 months</span>
              </div>
            </div>

            <div className="exp-row rose">
              <div className="exp-card">
                <p className="exp-title"><i className="fa-brands fa-wordpress"></i> WordPress Developer Intern — Morosoft Technologies</p>
                <p className="exp-meta">Internship <span>·</span> Jul '24 – Aug '24 <span>·</span> Rawalpindi, Pakistan</p>
                <ul className="exp-list">
                  <li>Developed and customized WordPress websites using themes, plugins, and web technologies.</li>
                  <li>Worked on website responsiveness, performance optimization, and troubleshooting.</li>
                  <li>Assisted with website maintenance, SEO improvements, and e-commerce functionality.</li>
                  <li>Improved website usability and user experience through frontend customization and design enhancements.</li>
                </ul>
                <span className="exp-badge">2 months</span>
              </div>
              <div className="exp-spacer"></div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="faq reveal">
        <div className="wrap">
          <p className="section-tag">~/portfolio/faq</p>
          <h2>Frequently Asked</h2>
          <div className="faq-list">
            <div className="faq-item">
              <button className="faq-question"><span>Are you available for remote roles or freelance projects?</span><i className="fa-solid fa-chevron-down"></i></button>
              <div className="faq-answer"><p>Yes — I'm working as a Software Engineer while completing my final-year BSCS at SZABIST, and I'm open to remote engineering roles, contract builds, and freelance projects via Upwork, Fiverr, or directly.</p></div>
            </div>
            <div className="faq-item">
              <button className="faq-question"><span>Do you build both mobile apps and full-stack web apps?</span><i className="fa-solid fa-chevron-down"></i></button>
              <div className="faq-answer"><p>Yes. I build cross-platform iOS &amp; Android apps using React Native and Expo, as well as full-stack web apps using Next.js, React, Node.js, Express, MongoDB, Supabase, and Firebase — plus Shopify &amp; WordPress storefronts.</p></div>
            </div>
            <div className="faq-item">
              <button className="faq-question"><span>What's your usual turnaround time &amp; time zone availability?</span><i className="fa-solid fa-chevron-down"></i></button>
              <div className="faq-answer"><p>Clear milestones, regular demos, and fast replies (usually within 24 hours). I work flexibly across US, UK/EU, and Pakistan time zones — small features ship in days, full MVPs in weeks.</p></div>
            </div>
            <div className="faq-item">
              <button className="faq-question"><span>How do you use AI tools in your development workflow?</span><i className="fa-solid fa-chevron-down"></i></button>
              <div className="faq-answer"><p>I use Cursor, Antigravity, and Claude daily to speed up scaffolding while personally owning architecture, edge cases, and code quality. I also build AI agents and workflow automations for client products.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact reveal">
        <div className="wrap">
          <p className="section-tag">~/portfolio/contact</p>
          <h2>Let's Build Something</h2>
          <p className="process-lead">
            <span className="status-dot"></span> Open for remote full-time roles &amp; freelance projects — flexible across US, EU &amp; PK hours, usually reply within 24 hours.
          </p>
          <div className="contact-grid">
            <div className="info-card">
              <div className="window-bar">
                <span className="dot red"></span><span className="dot amber"></span><span className="dot green"></span>
                <span className="window-title">Get In Touch</span>
              </div>
              <div className="info-body">
                <div className="info-row">
                  <span className="info-icon icon-email"><i className="fa-solid fa-envelope"></i></span>
                  <span className="info-text">
                    <strong>Email</strong>
                    <a href="mailto:hirtikkumar001288@gmail.com">hirtikkumar001288@gmail.com</a>
                  </span>
                  <button className="copy-btn" data-copy="hirtikkumar001288@gmail.com">copy</button>
                </div>
                <a className="info-row" href="https://wa.me/923353825584" target="_blank" rel="noopener">
                  <span className="info-icon icon-whatsapp"><i className="fa-brands fa-whatsapp"></i></span>
                  <span className="info-text"><strong>WhatsApp</strong><span>+92 335 3825584 — quick chat</span></span>
                  <i className="fa-solid fa-arrow-up-right-from-square info-arrow"></i>
                </a>
                <a className="info-row" href="https://github.com/hirtik306" target="_blank" rel="noopener">
                  <span className="info-icon icon-github"><i className="fa-brands fa-github"></i></span>
                  <span className="info-text"><strong>GitHub</strong><span>github.com/hirtik306</span></span>
                  <i className="fa-solid fa-arrow-up-right-from-square info-arrow"></i>
                </a>
                <a className="info-row" href="https://www.linkedin.com/in/hirtikkumar/" target="_blank" rel="noopener">
                  <span className="info-icon icon-linkedin"><i className="fa-brands fa-linkedin"></i></span>
                  <span className="info-text"><strong>LinkedIn</strong><span>linkedin.com/in/hirtikkumar</span></span>
                  <i className="fa-solid fa-arrow-up-right-from-square info-arrow"></i>
                </a>
                <a className="info-row" href="https://www.upwork.com/freelancers/~01532d07b5ff38115b" target="_blank" rel="noopener">
                  <span className="info-icon icon-upwork"><i className="fa-brands fa-upwork"></i></span>
                  <span className="info-text"><strong>Upwork</strong><span>$200+ earned — hire me for freelance work</span></span>
                  <i className="fa-solid fa-arrow-up-right-from-square info-arrow"></i>
                </a>
                <a className="info-row" href="https://www.fiverr.com/hirtikkumar1288" target="_blank" rel="noopener">
                  <span className="info-icon icon-fiverr"><i className="fa-solid fa-bolt"></i></span>
                  <span className="info-text"><strong>Fiverr</strong><span>Book a gig, fast turnaround</span></span>
                  <i className="fa-solid fa-arrow-up-right-from-square info-arrow"></i>
                </a>
              </div>
            </div>

            <div className="terminal-card">
              <div className="window-bar">
                <span className="dot red"></span><span className="dot amber"></span><span className="dot green"></span>
                <span className="window-title">Send a Message</span>
              </div>
              <form id="contactForm" className="contact-form">
                <label htmlFor="cf-name">name</label>
                <input type="text" id="cf-name" name="name" placeholder="your name" required autoComplete="off" />
                <label htmlFor="cf-email">email</label>
                <input type="email" id="cf-email" name="email" placeholder="you@example.com" required autoComplete="off" />
                <label htmlFor="cf-message">message</label>
                <textarea id="cf-message" name="message" rows={4} placeholder="tell me about your project..." required></textarea>
                <button type="submit" className="btn btn-primary" id="cfSubmit">
                  <i className="fa-solid fa-paper-plane"></i> Send Message
                </button>
                <p className="form-status" id="cfStatus"></p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
