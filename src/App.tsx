import { useEffect, useState } from 'react';
import {
  ArrowUpRight, Award, Check, ChevronDown, Cloud, Cpu, GraduationCap,
  Mail, Menu, Network, Quote, Server, ShieldCheck, Sparkles, X,
} from 'lucide-react';
import './index.css';

const Github = ({ size = 17 }: { size?: number }) => <span style={{ fontSize: size, lineHeight: 1, fontWeight: 700 }} aria-hidden="true">◉</span>;
const Linkedin = ({ size = 17 }: { size?: number }) => <span style={{ fontSize: size, lineHeight: 1, fontWeight: 700 }} aria-hidden="true">in</span>;

type Project = {
  number: string; title: string; category: string; description: string;
  tags: string[]; icon: typeof Cloud; caseStudy: string;
  image?: string; imageAlt?: string; imagePosition?: string; theme?: string;
};

const projects: Project[] = [
  { number:'01', title:'PromisedLand Data Center', category:'Cloud architecture', description:'A hybrid deployment proposal connecting Azure and AWS into a resilient, scalable operating environment.', tags:['Azure','AWS','Hybrid cloud'], icon:Cloud, caseStudy:'#cloud', theme:'navy-gold', image:'./promisedland-data-center.png', imageAlt:'PromisedLand Data Center hybrid cloud architecture portfolio visual' },
  { number:'02', title:'Eragonova Enterprise', category:'Digital enterprise', description:'A future-facing enterprise platform designed to make technical services clear, accessible, and scalable.', tags:['Strategy','Systems','Web'], icon:Sparkles, caseStudy:'#enterprise', theme:'blue-cobalt', image:'./images/enterprise/eragonova-homepage.png', imageAlt:'Eragonova Enterprise homepage showing the service platform' },
  { number:'03', title:'Linux Deployment Proposal', category:'Infrastructure', description:'A permissions-led Linux server architecture with scalable storage and a clear operational path.', tags:['Linux','Security','Storage'], icon:Server, caseStudy:'#linux', theme:'stone-amber', image:'./linux-storage.png', imageAlt:'Ubuntu storage and filesystem administration coursework' },
  { number:'04', title:'Data Analytics & Reporting', category:'Data & reporting', description:'SQL analysis, relational modelling, Excel reporting, and BI coursework across baseball, aviation, music-catalog, and activity datasets.', tags:['Power BI','Tableau','SQL','PostgreSQL','Excel'], icon:Network, caseStudy:'#support', theme:'mist-cobalt', image:'./images/data-analytics/power-bi-jfk-original.png', imageAlt:'Power BI JFK aircraft usage report from data analytics coursework' },
  { number:'05', title:'Networking & Security Labs', category:'Networking & security', description:'Coursework spanning Nmap/Zenmap discovery, Cisco dynamic routing, Wireshark packet analysis, Linux connectivity, and security auditing.', tags:['Nmap','Packet Tracer','Wireshark','Linux'], icon:ShieldCheck, caseStudy:'#network', theme:'slate-teal', image:'./Network%20Routing%20Lab%20and%20Packet%20Analysis.png', imageAlt:'Network routing and packet analysis coursework visual' },
  { number:'06', title:'Stake Welfare & Self-Reliance Plan · 2026', category:'Planning & leadership', description:'A structured annual program plan demonstrating strategic planning, stakeholder coordination, measurable goals, and progress tracking.', tags:['Strategic planning','Coordination','Goal setting','Reporting'], icon:Check, caseStudy:'#planning', theme:'cream-olive', image:'./images/community/leadership-group-hq.jpg', imageAlt:'Community leadership group photograph', imagePosition:'center 48%' },
  { number:'07', title:'Graphic Design & Visual Identity', category:'Visual communication', description:'Brand identities, advertising, notebook cover design, and campaign graphics.', tags:['Brand identity','Layout','Typography'], icon:Sparkles, caseStudy:'#graphic-design', theme:'rose-charcoal', image:'./ATTA%20MAAME.png', imageAlt:'Advertisement design from the graphic design portfolio' },
  { number:'08', title:'Data Detective Research Presentation', category:'Presentation design', description:'An academic slide deck showcasing visual hierarchy, chart layouts, and research communication.', tags:['Presentation design','Visual storytelling'], icon:Sparkles, caseStudy:'#presentation-design', theme:'sand-orange', image:'./images/presentations/data-detective-cover.jpg', imageAlt:'Data Detective research presentation opening slide' },
  { number:'09', title:'Kumasi YSA Quick Start Guide', category:'Technical writing', description:'An audience-focused guide turning community orientation into clear first-week actions, routines, and a practical checklist.', tags:['Technical writing','Documentation','Onboarding'], icon:GraduationCap, caseStudy:'#technical-writing', theme:'gray-steel', image:'./images/community/ysa-community-hq.jpg', imageAlt:'Young adult community group photograph', imagePosition:'center 46%' },
  { number:'10', title:'Communication Development Plan', category:'Professional development', description:'A structured practice-and-reflection plan covering active listening, clear communication, emotional awareness, and conflict resolution.', tags:['Active listening','Goal setting','Reflection'], icon:Check, caseStudy:'#communication-development', theme:'ivory-bronze', image:'./images/community/ysa-gala-hq.jpg', imageAlt:'Group event photograph representing communication and community engagement', imagePosition:'center 42%' },
];

const skills = [
  { label:'Writing & communication', value:'Quick-start guides · Audience-focused writing · Active listening · Constructive feedback', icon:GraduationCap },
  { label:'Systems & networking', value:'Windows Server · Active Directory · Linux · DHCP / DNS', icon:Server },
  { label:'Cloud technologies', value:'AWS · Azure · Hybrid deployment · Terraform exposure', icon:Cloud },
  { label:'Security operations', value:'Security foundations · Monitoring · Scripting', icon:ShieldCheck },
  { label:'Engineering & automation', value:'Python · PowerShell · Bash · SQL · Embedded systems', icon:Cpu },
];

const experience = [
  { year:'Nov 30, 2026 — Present', role:'Call Center Agent Certification Trainee', company:'Spero · Remote · Ghana', detail:'Participating in Spero’s 12-week Call Center Agent Certification Program, completing structured training and assessments in preparation for potential client work.' },
  { year:'Jul 2026 — Nov 27, 2026', role:'Printing, Digital Services & Operations Assistant', company:'Collins Printing Press & Internet Café · Ghana', detail:'Deliver printing, scanning, document preparation, graphic design, and online registration services. Handle customer payments and basic financial records, monitor and replenish supplies, and troubleshoot computers, printers, and internet connectivity. Entrusted with premises access and opening/closing responsibilities, reporting directly to the owner.' },
  { year:'Oct 2025 — Present', role:'Founder & Lead Consultant', company:'Eragonova Enterprise · Kumasi, Ghana', detail:'Develop a formally registered enterprise spanning IT systems, data analytics, engineering, documentation, and branding. Maintain the enterprise website, prepare infrastructure proposals and technical demonstrations, and coordinate service development, business planning, and quality assurance. Distinguish academic and internal demonstrations from commercial engagements.' },
  { year:'Oct 2025 — Dec 2025', role:'Auditor', company:'Springboard · Remote, USA', detail:'Audited participant data and program processes for accuracy, completeness, and compliance. Identified discrepancies, escalated issues, and collaborated remotely to strengthen reporting accuracy, documentation, and operational accountability.' },
  { year:'Jun 2025 — Oct 2025', role:'Data Analyst Specialist', company:'Springboard · Remote, USA', detail:'Cleaned and validated complex family-tree datasets, identified inconsistencies, and supported corrective processes under productivity and quality expectations. Participated in Pilot 50, Cohort 2 “The Dream Team,” using remote collaboration, Clockify time tracking, and documentation to support reliable delivery.' },
  { year:'Aug 2023 — Present', role:'Property Management Assistant', company:'Mordey Family Rental Properties · Twifo Praso, Ghana', detail:'Support the management of multiple residential and commercial rental properties. Maintain tenant records, rental agreements, and payment documentation. Serve as a point of contact for tenants, addressing inquiries and coordinating follow-up actions. Coordinate property maintenance and communicate with contractors and service providers. Assist with administrative tasks, record keeping, and general property operations to support efficient management.' },
  { year:'2023', role:'Graphic Designer', company:'Shalom.Net Company Ltd · Cape Coast, Ghana', detail:'Created branded print and digital materials using CorelDRAW and other design tools. Coordinated revisions and stakeholder feedback, with clear briefs, organized files, and version management.' },
  { year:'2023', role:'Teacher', company:'Achievers Preparatory School · Twifo Praso, Ghana', detail:'Developed and facilitated structured learning activities, managed classroom responsibilities, and communicated with stakeholders to support educational goals.' },
  { year:'2021 — 2023', role:'Full-Time Missionary Service', company:'The Church of Jesus Christ of Latter-day Saints · Ghana', detail:'Led teaching, training, outreach, mentoring, scheduling, reporting, and community service while developing public speaking, active listening, conflict-resolution, and leadership skills.' },
];

const diplomaSemesters = [
  ['Year 1 · Semester 1 · 2023/2024','GPA / CGPA: 4.53',['DEE101 Electronics I — A (80)','DEE121 Network Analysis I — B+ (77)','DEE143 Electrical Engineering Lab I — A+ (85)','MCE111 Thermodynamics (Heat & Cooling) — A (81)','MATH111 Engineering Mathematics I — A (81)','COS101 Communication Skills I — A (80)','CLT101 Computer Literacy I — A+ (86)','MCE115 Engineering Drawing — A (83)']],
  ['Year 1 · Semester 2 · 2023/2024','GPA: 3.95 · CGPA: 4.23',['DEE102 Electronics II — B (74)','DEE132 Electrical Machines I — B (70)','CLT102 Computer Literacy II — A (81)','AFS102 African Studies — A (84)','COS102 Communication Skills II — C+ (67)','MAT112 Engineering Mathematics II — B+ (78)','DMCE132 Mechanics of Fluids — A+ (87)','DEE122 Network Analysis II — B+ (77)','DEE144 Electrical Engineering Lab II — B+ (77)']],
  ['Year 2 · Semester 1 · 2024/2025','GPA: 3.78 · CGPA: 4.08',['DEE211 Telecommunication I — B+ (77)','DEE225 Measurement & Instruments I — D+ (56)','DEE231 Electrical Machines II — A (82)','DEE241 Power Systems I — C (60)','DEE243 Electrical Engineering Lab II — B (70)','DEE245 Electrical Engineering Lab IV — B (70)','MAT211 Engineering Mathematics III — A+ (86)','STA247 Research Methods — A+ (87)','DEE227 Intro to Computer Technology — B+ (79)']],
  ['Year 2 · Semester 2 · 2024/2025','GPA: 3.13 · CGPA: 3.84',['DEE208 Digital Electronics — B (74)','DEE222 Control Systems — B+ (76)','DEE232 Electrical Machines III — C (60)','DEE244 Electrical Engineering Lab V — C (63)','DEE246 Electrical Engineering Lab VI — C (60)','MAT212 Engineering Mathematics IV — B (70)','ETP202 Entrepreneurship — A+ (88)','DEE242 Power Systems II — D (52)']],
];

const ensignSemesters = [
  ['Spring 2024','4/22/2024 – 7/24/2024','4.000','4.000',[
    ['CS104','Python Scripting','3.00','A','12.00'],
    ['IT125','Introduction to Information Technology','3.00','A','12.00'],
  ]],
  ['Fall 2024','9/16/2024 – 12/18/2024','4.000','4.000',[
    ['IT235','Cloud Server Administration','3.00','A','12.00'],
    ['IT255','Networking Fundamentals','3.00','A','12.00'],
  ]],
  ['2025 · Term 1','1/06/2025 – 2/22/2025','4.000','4.000',[
    ['IT143','Database Design and Analysis','3.00','A','12.00'],
  ]],
  ['2025 · Term 3','5/05/2025 – 6/21/2025','4.000','4.000',[
    ['IT210','Linux Fundamentals','3.00','A','12.00'],
  ]],
  ['2025 · Term 4','6/30/2025 – 8/16/2025','4.000','4.000',[
    ['IT350','Network Configuration & Design','3.00','A','12.00'],
  ]],
  ['2025 · Term 5','9/01/2025 – 10/18/2025','4.000','4.000',[
    ['IT312','Cybersecurity Foundations','3.00','A','12.00'],
  ]],
  ['2025 · Term 6','10/27/2025 – 12/13/2025','4.000','4.000',[
    ['IT316','Scripting for Security Operations','3.00','A','12.00'],
  ]],
  ['2026 · Block 1','1/05/2026 – 2/21/2026','4.000','4.000',[
    ['IT160','Cloud Computing Essentials','3.00','A','12.00'],
  ]],
  ['2026 · Block 2','3/02/2026 – 4/18/2026','4.000','4.000',[
    ['IT330','Azure Technologies','3.00','A','12.00'],
  ]],
  ['2026 · Block 3','5/04/2026 – 6/20/2026','4.000','4.000',[
    ['ENG101','Introduction to College Writing','3.00','A','12.00'],
    ['GS170','Career Development','1.00','A','4.00'],
    ['IT335','AWS Cloud Practitioner','3.00','A','12.00'],
  ]],
  ['2026 · Block 4','6/29/2026 – 8/15/2026','4.000','4.000',[
    ['BAP115','Excel and Introduction to Technology','1.00','A','4.00'],
    ['COMM122','Interpersonal Communications','3.00','A','12.00'],
    ['ENG301','Technical Writing','3.00','A','12.00'],
    ['IT340','Business Intelligence Systems','3.00','A','12.00'],
    ['IT497','IT Capstone','1.50','A','6.00'],
  ]],
  ['2026 · Block 5','8/31/2026 – 10/17/2026','4.000','4.000',[
    ['IT370','Advanced Linux','3.00','A','12.00'],
  ]],
];

const topUpSemesters = [
  {
    term:'2025/2026 · Level 2 · Semester 1',
    courses:'9 courses · 20 credits · 73.5 grade points',
    gpa:'3.6750',
    cgpa:'3.6750',
    rows:[
      ['MATH213','Transform and Boundary Values Problem','C','64'],
      ['BEEE223','Analog Communication Systems','B+','79'],
      ['BEEE215','Electrical Wiring Design','B+','78'],
      ['BEEE227','Programming With C++','B','72'],
      ['BEEE217','Electromagnetic Fields Theory','A+','88'],
      ['BEEE231','DC Machines','B+','76'],
      ['BEEE243','Analog Communication and DC Machines Lab','B+','77'],
      ['BEEE245','Engineering Economics','C+','68'],
      ['BSTA247','Research Methodology for Engineers','B','72'],
    ],
  },
  {
    term:'2025/2026 · Level 2 · Semester 2',
    courses:'9 courses · 21 credits · 62 grade points',
    gpa:'2.9523',
    cgpa:'3.3048',
    rows:[
      ['MATH214','Probability and Statistics','B','72'],
      ['BEEE224','Digital communication systems','B','72'],
      ['BEEE242','Power Generation Systems','D+','56'],
      ['BEEE232','AC Machines','B','71'],
      ['BEEE222','Control systems','C+','67'],
      ['BEEE204','Optical Fibre Communication','C','63'],
      ['BEEE208','Switching Theory and Logic Design','D+','59'],
      ['BEEE212','Fluid Mechanics','C+','67'],
      ['BEEE244','Electrical Engineering Lab IV','B','70'],
    ],
  },
];

const spiritualMilestones = [
  ['July 25, 2009','Baptism','At age nine, chose baptism as a personal commitment.'],
  ['July 26, 2009','Confirmation','Received the gift of the Holy Ghost.'],
  ['December 16, 2012','Ordained Deacon','Began formal priesthood service and learned responsibility.'],
  ['September 7, 2014','Ordained Teacher','Developed greater stewardship and service.'],
  ['May 21, 2017','Ordained Priest','Strengthened testimony through sacrament service.'],
  ['October 18, 2020','Ordained Elder','Prepared for missionary service and greater responsibility.'],
  ['March 20, 2021','Temple Endowment','Received the endowment at the Accra Ghana Temple.'],
  ['2021–2023','Missionary Service','Served in Ghana, developing resilience, leadership, teaching, and compassion.'],
  ['September–December 2023','Institute & District Callings','Served in teaching, missionary, auditing, and leadership responsibilities in Twifo Praso Ghana District.'],
  ['July 6, 2025','Ordained High Priest','Entered another stage of priesthood leadership and service.'],
  ['2025','Stake Leadership','Served as Stake High Councilor and Welfare & Self-Reliance Specialist in Kumasi.'],
  ['August 2, 2025','Father’s Passing','A profound trial that deepened faith and reliance on the plan of salvation.'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All work');
  const filters = ['All work','Cloud','Infrastructure','Data','Networking','Planning'];
  const visibleProjects = activeFilter === 'All work' ? projects : projects.filter(p => p.category.toLowerCase().includes(activeFilter.toLowerCase()) || (activeFilter === 'Data' && p.category.toLowerCase().includes('operations')));
  const closeMenu = () => setMenuOpen(false);
  useEffect(() => { document.title = 'Edward Wonder Mordey Portfolio'; }, []);

  return <div className="site-shell">
    <header className="site-header">
      <a className="brand" href="#top" onClick={closeMenu} aria-label="Edward Wonder Mordey home"><img src="./images/image_1780825279152.jpeg" alt="Eragonova Enterprise crest" /><span>Edward Wonder<br /><b>Mordey</b></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X size={22}/> : <Menu size={22}/>}</button>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
        <a href="#about" onClick={closeMenu}>About</a><a href="#work" onClick={closeMenu}>Selected work</a><a href="#journey" onClick={closeMenu}>Journey</a><a href="#academics" onClick={closeMenu}>Academics</a><a href="#growth" onClick={closeMenu}>Faith & Growth</a><a href="#contact" onClick={closeMenu}>Contact</a><a className="nav-cta" href="mailto:edwardwondermordey@gmail.com" onClick={closeMenu}>Let's talk <ArrowUpRight size={16}/></a>
      </nav>
    </header>

    <main id="top">
      <section className="hero section-wrap"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line"/> IT · Engineering · Service</p><h1>Building systems<br/><em>with purpose.</em></h1><p className="hero-intro">I'm Edward — an IT and Engineering professional in Kumasi, Ghana, turning complex systems into dependable tools that help people move forward.</p><p className="hero-focus">System Administration · Cloud · Networking · Data Analytics</p><div className="hero-actions"><a className="button button-dark" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="button button-resume" href="./resume.html" target="_blank" rel="noopener noreferrer">Resume <ArrowUpRight size={16}/></a><a className="button button-master-cv" href="./master-cv.html" target="_blank" rel="noopener noreferrer">Full Master CV <ArrowUpRight size={16}/></a><a className="text-link" href="mailto:edwardwondermordey@gmail.com">Start a conversation <span>↗</span></a></div><div className="hero-note"><span className="pulse-dot"/> Available for thoughtful collaborations</div></div><div className="hero-visual"><div className="portrait-frame"><img src="./images/IMG-20260626-WA0013.jpg.jpeg" alt="Edward Wonder Mordey" fetchPriority="high"/></div><div className="hero-card hero-card-top"><span>Based in</span><strong>Kumasi, Ghana</strong></div><div className="hero-card hero-card-bottom"><strong>4.0 / 4.0</strong><span>Ensign College GPA</span></div><div className="hero-stamp">EWM<br/><small>PORTFOLIO</small></div></div></section>
      <section className="marquee-band" aria-label="Areas of practice"><div className="marquee-content"><span>Systems that serve</span><i>✦</i><span>Engineering with empathy</span><i>✦</i><span>Always learning</span><i>✦</i><span>Systems that serve</span><i>✦</i><span>Engineering with empathy</span><i>✦</i></div></section>
      <section className="current-focus-section section-wrap" aria-labelledby="current-focus-title">
        <div className="current-focus-intro"><p className="focus-kicker">Current focus</p><h2 id="current-focus-title">Developing expertise in</h2></div>
        <ul className="current-focus-list"><li>Systems Administration</li><li>Cloud Infrastructure (Azure &amp; AWS)</li><li>Linux &amp; Networking</li><li>Cybersecurity Fundamentals</li><li>Data Analytics &amp; Business Intelligence</li></ul>
      </section>
      <section className="about-section section-wrap" id="about"><div className="section-label"><span>01</span><span>About me</span></div><div className="about-grid"><div><h2>Technical depth.<br/><em>Human direction.</em></h2></div><div className="about-copy"><p className="lead">Resourceful by nature, I work across system administration, cloud technologies, electrical engineering, and community development.</p><p>My best work sits at the intersection of reliable infrastructure and meaningful service. Whether I'm mapping a hybrid cloud environment, auditing a workflow, or supporting a local initiative, I bring curiosity, clarity, and a commitment to doing things the right way.</p><a className="text-link" href="#journey">Read my journey <span>↗</span></a></div></div><div className="skill-grid">{skills.map(({label,value,icon:Icon})=><div className="skill-card" key={label}><Icon size={21}/><div><h3>{label}</h3><p>{value}</p></div></div>)}</div></section>
      <section className="work-section section-wrap" id="work"><div className="section-heading"><div><div className="section-label"><span>02</span><span>Selected work</span></div><h2>Ideas made <em>useful.</em></h2></div><p>Projects shaped by a belief that good technology should feel clear, considered, and built to last.</p></div><div className="filter-row">{filters.map(f=><button key={f} className={activeFilter===f?'filter active':'filter'} onClick={()=>setActiveFilter(f)}>{f}</button>)}</div><div className="project-grid">{visibleProjects.map(p=>{const Icon=p.icon;return <article className={`project-card has-compact-image theme-${p.theme || 'default'}`} key={p.title}><div className="project-top"><span className="project-number">{p.number}</span><span className="project-icon"><Icon size={20}/></span></div>{p.image && <a className="project-thumb-link project-thumb-compact" href={`./case-studies.html${p.caseStudy}`} aria-label={`View ${p.title} case study`}><img src={p.image} alt={p.imageAlt || `${p.title} project visual`} loading={p.number==='01'?'eager':'lazy'} decoding="async" style={{ objectPosition:p.imagePosition || 'center' }}/></a>}<div className="project-body"><p className="project-category">{p.category}</p><h3>{p.title}</h3><p className="project-description">{p.description}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div><a className="project-case-link" href={`./case-studies.html${p.caseStudy}`}>View Case Study <span>→</span></a></div></article>})}</div></section>
      <section className="journey-section" id="journey"><div className="section-wrap"><div className="section-label light"><span>03</span><span>My journey</span></div><div className="journey-grid"><div><h2>A work in<br/><em>progress.</em></h2><p className="journey-intro">From electrical circuits to cloud infrastructure, every chapter has added a new way to serve.</p><div className="quote-card"><Quote size={22}/><p>“Spiritual values guide my professional ethics, ensuring solutions are technically sound and morally responsible.”</p></div></div><div className="timeline">{experience.map(item=><div className="timeline-item" key={item.role}><div className="timeline-year">{item.year}</div><div className="timeline-marker"><span/></div><div className="timeline-detail"><h3>{item.role}</h3><p className="company">{item.company}</p><p>{item.detail}</p></div></div>)}</div></div></div></section>
      <section className="education-section section-wrap academic-redesign" id="academics"><div className="section-label"><span>04</span><span>Academic profile</span></div><div className="academic-hero"><div><p className="academic-kicker">Education · Credentials · Transcript</p><h2>Study with <em>purpose.</em></h2><p>My academic record brings together my primary IT discipline, engineering foundation, professional certificates, and the semester results behind them.</p></div><div className="academic-gpa-card"><span>Primary discipline</span><strong>4.0 / 4.0</strong><b>Ensign College GPA</b><small>Bachelor of Applied Science in System Administration · Final Year</small></div></div>
        <div className="academic-stat-grid"><div><span>Primary degree</span><strong>BAS · System Administration</strong><small>Ensign College · Final Year</small></div><div><span>Engineering</span><strong>B.Eng. · Level 300</strong><small>KsTU · top-up on resumption</small></div><div><span>Completed</span><strong>3.84 CGPA</strong><small>Diploma · Second Class Upper</small></div><div><span>Current engineering record</span><strong>3.3048 CGPA</strong><small>Semester 2 · GPA 2.9523 · 21 credits</small></div></div>
        <div className="academic-credentials"><div className="academic-heading"><span>04.1</span><div><h3>Credentials at a glance</h3><p>The qualifications and records that define the academic foundation of my professional journey.</p></div></div><div className="credential-list"><div className="credential-item"><GraduationCap size={25}/><div><span>Current · 4.0 / 4.0</span><h3>Bachelor of Applied Science in System Administration</h3><p>Ensign College · Final Year</p></div><ChevronDown size={18}/></div><div className="credential-item"><Award size={25}/><div><span>Completed · December 2025</span><h3>Diploma in Electrical & Electronic Engineering</h3><p>Kumasi Technical University · Final CGPA 3.84 · Second Class Upper Division</p></div><ChevronDown size={18}/></div><div className="credential-item"><Cpu size={25}/><div><span>Current · Level 300 on resumption</span><h3>B.Eng. Electrical & Electronics Engineering top-up</h3><p>Kumasi Technical University · Progressing from Level 2 · Current recorded CGPA 3.3048</p></div><ChevronDown size={18}/></div><div className="credential-item"><Check size={25}/><div><span>Professional certificates</span><h3>System Administration · IT Professional · Technical Support Engineer · PathwayConnect</h3><p>TestOut Network Pro · Hybrid Server Pro · Client Pro</p></div><ChevronDown size={18}/></div></div></div>
        <div className="professional-credentials credential-stage"><div className="credential-stage-kicker"><Award size={17}/><span>Professional certifications</span></div><div className="academic-heading"><span>04.2</span><div><h3>Professional certifications</h3><p>Selected academic, technical, and language credentials with direct access to the supporting documents.</p></div></div>
          <div className="credential-showcase">
            <a className="certificate-card" href="./Network%20Pro.png" target="_blank" rel="noreferrer"><img src="./Network%20Pro.png" alt="TestOut Network Pro certificate"/><div><span>TestOut · 2024</span><h3>Network Pro</h3><p>Hardware · configuration · management · security · troubleshooting</p><b>View credential <ArrowUpRight size={14}/></b></div></a>
            <a className="certificate-card" href="./Client%20Pro.png" target="_blank" rel="noreferrer"><img src="./Client%20Pro.png" alt="TestOut Client Pro certificate"/><div><span>TestOut · 2024</span><h3>Client Pro</h3><p>Windows administration · networking · storage · recovery</p><b>View credential <ArrowUpRight size={14}/></b></div></a>
            <a className="certificate-card" href="./Certificate.pdf" target="_blank" rel="noreferrer"><div className="certificate-placeholder"><Server size={32}/><strong>SERVER</strong></div><div><span>TestOut · 2024</span><h3>Hybrid Server Pro · Core</h3><p>Active Directory · Windows Server · virtualization · Azure cloud environments</p><b>View credential <ArrowUpRight size={14}/></b></div></a>
            <a className="certificate-card" href="./EF%20SET%20Certificate%20(1).pdf" target="_blank" rel="noreferrer"><div className="certificate-placeholder language"><strong>C1</strong><small>ADVANCED</small></div><div><span>EF SET · 2026</span><h3>English Certificate</h3><p>61/100 · CEFR C1 Advanced</p><b>View credential <ArrowUpRight size={14}/></b></div></a>
          </div>
          <div className="language-evidence"><div><span>Pearson Versant</span><strong>68</strong><b>B2+ overall</b><a href="./Versant%20Score%20ScoreReport_75785723.pdf" target="_blank" rel="noreferrer">View score report <ArrowUpRight size={13}/></a></div><div><span>Listening</span><strong>83</strong><b>C1</b></div><div><span>Speaking</span><strong>52</strong><b>B1+</b></div><div><span>EF SET</span><strong>61</strong><b>C1 Advanced</b></div></div>
          <div className="document-links"><a href="./DIPLOMA%20CERTIFICATE.pdf" target="_blank" rel="noreferrer"><Award size={17}/><span><strong>KsTU Diploma Certificate</strong><small>Electrical & Electronic Engineering · Second Class Upper</small></span><ArrowUpRight size={16}/></a><a href="./MY%20KSTU%20TRANSCRIPT.pdf" target="_blank" rel="noreferrer"><GraduationCap size={17}/><span><strong>KsTU Academic Transcript</strong><small>Official semester-by-semester statement of results</small></span><ArrowUpRight size={16}/></a><a href="./system-administration-certificate.pdf" target="_blank" rel="noreferrer"><Check size={17}/><span><strong>System Administration Certificate</strong><small>Ensign College · October 2026</small></span><ArrowUpRight size={16}/></a><a href="./Edward%20Wonder%20Mordey_eDiploma%20(1).pdf" target="_blank" rel="noreferrer"><Check size={17}/><span><strong>Technical Support Engineer</strong><small>Ensign College · December 2024</small></span><ArrowUpRight size={16}/></a><a href="./Edward%20Mordey_eDiploma.pdf" target="_blank" rel="noreferrer"><Check size={17}/><span><strong>IT Professional</strong><small>Ensign College · February 2026</small></span><ArrowUpRight size={16}/></a></div>
        </div>
        <div className="professional-credentials development-stage" id="professional-development" style={{scrollMarginTop: '100px'}}>
<div className="development-stage-kicker"><GraduationCap size={17}/><span>Continuous learning portfolio</span></div>
<div className="academic-heading"><span>04.3</span><div><h3>Professional development</h3><p>My LinkedIn Learning record includes 25 completed learning items and 6 courses currently in progress across business intelligence, analytics, systems, security, communication, and AI-assisted research.</p></div></div>
<div className="development-summary"><div><span>Completed</span><strong>25</strong><small>learning-history items</small></div><div><span>In progress</span><strong>6</strong><small>active LinkedIn Learning courses</small></div><div><span>Learning tracks</span><strong>5</strong><small>BI · analytics · systems · communication · AI</small></div><div><span>Current cycle</span><strong>2026</strong><small>continuous professional development</small></div></div>
<h3>Power BI · PL-300 preparation</h3><p>Eight course-completion certificates covering data connections, transformation, modelling, DAX, reports, datasets, and workspaces. These document training completion, not Microsoft PL-300 exam certification.</p>
<div className="document-links"><a href="./certificates/connecting-data.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Connecting to Power BI Data</strong><small>LinkedIn Learning · Completed 10 August 2026 · View PDF</small></span><ArrowUpRight size={16}/></a>
<a href="./certificates/cleaning-data.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Cleaning Transforming and Loading Data in Power BI</strong><small>LinkedIn Learning · Completed 7 August 2026 · View PDF</small></span><ArrowUpRight size={16}/></a>
<a href="./certificates/data-model.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Designing and Developing a Power BI Data Model</strong><small>LinkedIn Learning · Completed 8 August 2026 · View PDF</small></span><ArrowUpRight size={16}/></a>
<a href="./certificates/dax.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Create Model Calculations Using DAX</strong><small>LinkedIn Learning · Completed 8 August 2026 · View PDF</small></span><ArrowUpRight size={16}/></a>
<a href="./certificates/creating-reports.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Creating Reports in Power BI</strong><small>LinkedIn Learning · Completed 12 August 2026 · View PDF</small></span><ArrowUpRight size={16}/></a>
<a href="./certificates/advanced-reporting.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Advanced Reporting in Power BI</strong><small>LinkedIn Learning · Completed 12 August 2026 · View PDF</small></span><ArrowUpRight size={16}/></a>
<a href="./certificates/datasets.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Managing Datasets in Power BI</strong><small>LinkedIn Learning · Completed 12 August 2026 · View PDF</small></span><ArrowUpRight size={16}/></a>
<a href="./certificates/workspaces.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Manage Workspaces on Power BI</strong><small>LinkedIn Learning · Completed 11 August 2026 · View PDF</small></span><ArrowUpRight size={16}/></a></div>
<h3>Data, SQL, Excel &amp; Tableau</h3><div className="document-links"><a href="./certificates/tableau-essential.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Tableau Essential Training</strong><small>LinkedIn Learning · Completed 15 August 2026 · View PDF</small></span><ArrowUpRight size={16}/></a><a href="./certificates/analytics-part-two.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Learning Data Analytics Part 2: Extending and Applying Core Knowledge</strong><small>LinkedIn Learning · Completed 26 July 2026 · View PDF</small></span><ArrowUpRight size={16}/></a><a href="./certificates/sql-reporting.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>SQL: Data Reporting and Analysis</strong><small>LinkedIn Learning · Completed 15 July 2026 · View PDF</small></span><ArrowUpRight size={16}/></a>
<a href="./certificates/analytics-foundations.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Learning Data Analytics: 1 Foundations</strong><small>LinkedIn Learning · Completed 12 July 2026 · View PDF</small></span><ArrowUpRight size={16}/></a></div>
<div className="learning-record-grid">
<a className="learning-record complete" href="https://www.linkedin.com/learning/excel-pivottables-mastering-pivottables-and-pivotcharts" target="_blank" rel="noopener noreferrer"><Check size={17}/><span><strong>Excel PivotTables: Mastering PivotTables and PivotCharts</strong><small>LinkedIn Learning · Completed 12 August 2026 · 4h 7m</small></span><ArrowUpRight size={15}/></a>
</div>
<h3>Writing and business communication</h3><div className="document-links"><a href="./certificates/technical-writing-guides.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Technical Writing: Quick Start Guides</strong><small>LinkedIn Learning · Completed 8 August 2026 · View PDF</small></span><ArrowUpRight size={16}/></a>
<a href="./certificates/business-audience-writing.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>What's the So What: Writing Clearly for a Business Audience</strong><small>LinkedIn Learning · Completed 5 August 2026 · View PDF</small></span><ArrowUpRight size={16}/></a>
<a href="./certificates/ninja-writing.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Ninja Writing: The Four Levels of Writing Mastery</strong><small>LinkedIn Learning · Completed 1 July 2026 · View PDF</small></span><ArrowUpRight size={16}/></a><a href="./certificates/business-writing.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Business Writing Principles</strong><small>LinkedIn Learning · Completed 10 July 2026 · View PDF</small></span><ArrowUpRight size={16}/></a>
<a href="./certificates/business-writing-tips.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Tips for Better Business Writing</strong><small>LinkedIn Learning · Completed 10 July 2026 · View PDF</small></span><ArrowUpRight size={16}/></a>
<a href="./certificates/effective-listening.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Effective Listening (2019)</strong><small>LinkedIn Learning · Completed 22 July 2026 · View PDF</small></span><ArrowUpRight size={16}/></a>
<a href="./certificates/emotional-intelligence.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>Communicating with Emotional Intelligence</strong><small>LinkedIn Learning · Completed 31 July 2026 · View PDF</small></span><ArrowUpRight size={16}/></a></div>
<div className="learning-record-grid">
<a className="learning-record complete" href="https://www.linkedin.com/learning/a-beginner-s-guide-to-writing-user-stories" target="_blank" rel="noopener noreferrer"><Check size={17}/><span><strong>A Beginner's Guide to Writing User Stories</strong><small>LinkedIn Learning · Completed 21 July 2026 · 43m</small></span><ArrowUpRight size={15}/></a>
<a className="learning-record complete" href="https://www.linkedin.com/learning/communicating-with-confidence-2015" target="_blank" rel="noopener noreferrer"><Check size={17}/><span><strong>Communicating with Confidence (2015)</strong><small>LinkedIn Learning · Completed 6 June 2026 · 1h 16m</small></span><ArrowUpRight size={15}/></a>
</div>
<h3>Systems &amp; security</h3>
<div className="learning-record-grid">
<a className="learning-record complete" href="https://www.linkedin.com/learning/comptia-linux-plus-xk0-005-cert-prep" target="_blank" rel="noopener noreferrer"><Check size={17}/><span><strong>CompTIA Linux+ (XK0-005) Cert Prep</strong><small>LinkedIn Learning · Completed 7 June 2025 · 12h 50m</small></span><ArrowUpRight size={15}/></a>
<a className="learning-record complete" href="https://www.linkedin.com/learning/practice-exam-1-for-comptia-linux-plus-xk0-005" target="_blank" rel="noopener noreferrer"><Check size={17}/><span><strong>Practice Exam 1 for CompTIA Linux+ (XK0-005)</strong><small>LinkedIn Learning · Completed 19 June 2025</small></span><ArrowUpRight size={15}/></a>
</div>
<h3>AI research and writing</h3><div className="document-links"><a href="./certificates/ai-research-writing.pdf" target="_blank" rel="noopener noreferrer"><Award size={17}/><span><strong>How to Research and Write Using Generative AI Tools (2023)</strong><small>LinkedIn Learning · Completed 31 July 2026 · View PDF</small></span><ArrowUpRight size={16}/></a></div>

<div className="active-learning">
<div className="active-learning-heading"><span>Current learning</span><h3>Courses in progress</h3><p>Active coursework I am currently working through. These are shown as learning in progress and are not presented as completed certificates.</p></div>
<div className="learning-progress-grid">
<div className="learning-progress-card"><span>In progress · Excel</span><strong>Microsoft Office Specialist: Excel Associate (Microsoft 365 Apps) Cert Prep</strong><small>4h 1m course · 1h 45m remaining</small><b>Jennifer McBee · 2022</b></div>
<a className="learning-progress-card" href="https://www.linkedin.com/learning/sql-server-fundamentals-master-basic-query-techniques" target="_blank" rel="noopener noreferrer"><span>In progress · SQL</span><strong>SQL Server Fundamentals: Master Basic Query Techniques</strong><small>1h 43m course · 1h 37m remaining</small><b>Julianne Thouin · Updated 2025 <ArrowUpRight size={13}/></b></a>
<a className="learning-progress-card" href="https://www.linkedin.com/learning/developing-your-emotional-intelligence-2017" target="_blank" rel="noopener noreferrer"><span>In progress · Communication</span><strong>Developing Your Emotional Intelligence (2017)</strong><small>1h course · 50m remaining</small><b>Dr Gemma Leigh Roberts · Updated 2021 <ArrowUpRight size={13}/></b></a>
<a className="learning-progress-card" href="https://www.linkedin.com/learning/communicating-with-confidence-23450131" target="_blank" rel="noopener noreferrer"><span>In progress · Communication</span><strong>Communicating with Confidence</strong><small>1h 17m course · 1h 4m remaining</small><b>Vinh Giang <ArrowUpRight size={13}/></b></a>
<a className="learning-progress-card" href="https://www.linkedin.com/learning/wireshark-malware-and-forensics" target="_blank" rel="noopener noreferrer"><span>In progress · Security</span><strong>Wireshark: Malware and Forensics</strong><small>2h 9m course · 2h 5m remaining</small><b>Lisa Bock · Updated 2024 <ArrowUpRight size={13}/></b></a>
<a className="learning-progress-card" href="https://www.linkedin.com/learning/querying-microsoft-sql-server-2022" target="_blank" rel="noopener noreferrer"><span>In progress · SQL Server</span><strong>Querying Microsoft SQL Server 2022</strong><small>4h 58m course · 2h 39m remaining</small><b>Adam Wilbert · Updated 2024 <ArrowUpRight size={13}/></b></a>
</div>
</div>
</div>
        <div className="academic-ensign"><div className="academic-heading"><span>04.4</span><div><h3>Ensign College · Transcript history</h3><p>Semester-by-semester record from the official transcript, including course codes, grades, credits, quality points, and term GPA. Cumulative credit totals are intentionally omitted from the portfolio summary.</p></div></div><div className="ensign-transcript-list">{ensignSemesters.map(([term,date,gpa,cum,courses])=><details key={term}><summary><div className="ensign-summary-main"><strong>{term}</strong><span>{date}</span></div><div className="ensign-summary-gpa"><b>{gpa}</b><small>Term GPA</small><span>{cum} cumulative GPA</span></div><span className="ensign-arrow" aria-hidden="true">›</span></summary><div className="ensign-table"><div className="ensign-table-head"><span>Course</span><span>Course description</span><span>Credits</span><span>Grade</span><span>Quality points</span></div>{courses.map(([code,description,credits,grade,points])=><div className="ensign-table-row" key={code}><strong>{code}</strong><span>{description}</span><span>{credits}</span><b>{grade}</b><span>{points}</span></div>)}</div></details>)}</div><div className="ensign-awards"><div><span>Awarded</span><strong>12/18/2024</strong><p>Certificate · Technical Support Engineer</p></div><div><span>Awarded</span><strong>2/21/2026</strong><p>Certificate · IT Professional</p></div></div></div>
        <div className="academic-transcripts"><div className="academic-heading"><span>04.5</span><div><h3>Diploma · semester-by-semester record</h3><p>Detailed grades from the completed Electrical & Electronic Engineering diploma.</p></div></div><div className="transcript-block academic-transcript-list">{diplomaSemesters.map(([title,summary,courses])=><details key={title}><summary><strong>{title}</strong><span>{summary}</span></summary><ul>{courses.map(c=><li key={c}>{c}</li>)}</ul></details>)}</div></div>
        <div className="academic-current"><div className="academic-heading"><span>04.6</span><div><h3>Current B.Eng. record</h3><p>The B.Eng. record now includes both Level 2 semesters in chronological order, with Semester 1 shown first and Semester 2 second; the programme status remains Level 300 on resumption.</p></div></div><div className="current-record-list">{topUpSemesters.map(({term,courses,gpa,cgpa,rows})=><div className="current-record-card" key={term}><div className="record-header"><div><span>{term}</span><h3>{courses}</h3></div><div className="record-metrics"><strong>{gpa}</strong><small>Semester GPA</small><b>{cgpa}</b><small>CGPA</small></div></div><div className="grade-table"><div className="grade-table-head"><span>Course</span><span>Course title</span><span>Grade</span><span>Mark</span></div>{rows.map(([code,name,grade,mark])=><div className="grade-row" key={code}><strong>{code}</strong><span>{name}</span><b className={`grade-badge grade-${grade.replace('+','plus')}`}>{grade}</b><small>{mark}%</small></div>)}</div></div>)}</div></div>
<div className="academic-note"><Award size={20}/><div><strong>Academic direction</strong><p>System Administration is my primary professional discipline. Electrical & Electronic Engineering strengthens that path with an additional foundation in physical systems, electronics, power, and engineering problem-solving.</p></div></div>
      </section>

      <section className="growth-section section-wrap" id="growth"><div className="section-label"><span>05</span><span>Faith & Growth</span></div><div className="education-grid"><div><h2>Faith is the foundation.<br/><em>Growth is the journey.</em></h2><p>My professional journey is inseparably tied to my spiritual progression. Every certificate earned, every calling sustained, and every trial endured has shaped me into someone who values resilience, integrity, and service.</p><p>From choosing baptism at age nine to missionary service, priesthood progression, Church leadership, academic achievement, and some of life's most difficult trials, I have learned that growth is not simply about achievement. It is about becoming more capable of serving others with integrity, humility, resilience, and faith.</p><div className="quote-card"><Quote size={22}/><p>“My faith gives purpose to what I build, and my experiences continue to shape the person I am becoming.”</p></div></div><div className="about-copy"><p className="lead">My spiritual and professional identities are not competing paths. They are strands of the same journey.</p><p>My faith has taught me integrity. My service has taught me compassion. My education has taught me discipline. My trials have taught me resilience. My professional journey has taught me stewardship.</p><p>I believe technology should serve people, leadership should be grounded in compassion, and professional success should never come at the expense of integrity.</p>
          <aside className="values-practice-panel" aria-labelledby="values-practice-title">
            <div className="values-practice-head"><div className="values-practice-icon"><ShieldCheck size={20}/></div><div><span>Character in action</span><h3 id="values-practice-title">Values in Practice</h3></div></div>
            <div className="values-practice-grid">
              <div><b>01</b><strong>Integrity</strong><p>Handle systems, data, and responsibilities with honesty and accountability.</p></div>
              <div><b>02</b><strong>Service</strong><p>Use technical skills and leadership to make work easier and more meaningful for others.</p></div>
              <div><b>03</b><strong>Stewardship</strong><p>Build carefully, protect what is entrusted to me, and take ownership of outcomes.</p></div>
              <div><b>04</b><strong>Continuous Growth</strong><p>Stay teachable, seek feedback, and keep improving technically and personally.</p></div>
            </div>
            <p className="values-practice-motto">Faith shapes my character. <span>Character shapes my work.</span></p>
          </aside>
        </div></div>
        <div className="transcript-block professional-growth-portfolio">
          <div className="growth-portfolio-heading">
            <div className="growth-portfolio-emblem"><Award size={22}/></div>
            <div><span className="growth-portfolio-kicker">Faith · Character · Professional formation</span><h3>Professional Growth Portfolio</h3><p>A reflective record of how education, service, leadership, resilience, and faith have shaped the way I learn, work, and serve.</p></div>
          </div>
          <div className="growth-pill-row"><span>Integrity</span><span>Leadership</span><span>Resilience</span><span>Stewardship</span></div>
          <details open><summary><strong>Read the full story</strong><span>Spiritual growth · education · leadership · resilience</span></summary><div className="about-copy"><h3>Introduction</h3><p>My professional journey is inseparably tied to my spiritual progression. Life has taught me that even when you are doing right by God, challenges still come. Yet, through faith and discipline, I have pressed forward. This story reflects my academic achievements, leadership experiences, and the lessons I have learned, showing how they prepare me for both professional excellence and lifelong discipleship.</p><h3>Academic and spiritual integration</h3><p>I began with BYU-Pathway Worldwide in 2023, building discipline, communication, university skills, and technical confidence. At Ensign College, my studies progressed into System Administration while I maintained a 4.0 GPA. My technical development has included Python, information technology, cloud server administration, networking, databases, Linux, network configuration, cybersecurity, cloud computing, Azure, AWS, college writing, and career development.</p><p>Alongside technical studies, religious courses through BYU-Idaho and Institutes of Religion strengthened my testimony of Jesus Christ and reminded me that education must be grounded in eternal values. Courses concerning the Savior, eternal families, the Book of Mormon, and forgiveness became spiritual anchors rather than simply academic requirements.</p><h3>Callings and leadership</h3><p>In Twifo Praso Ghana District, I served in Institute and Seminary responsibilities, taught, supported missionary work, participated in district leadership, audited, and represented Young Single Adults. After moving to Kumasi, I served as a Stake High Councilor and Stake Welfare & Self-Reliance Specialist. These callings taught me accountability, teaching, organization, stakeholder coordination, and the importance of supporting people in both spiritual and temporal matters.</p><h3>Life lessons and resilience</h3><p>On August 2, 2025, I experienced one of the hardest trials of my life with the passing of my father. The grief was real, but the plan of salvation, temple work, and the grace of Heavenly Father gave me comfort and hope. Even while grieving, I continued my studies and responsibilities. That season taught me that resilience is sometimes simply choosing to continue doing what is right when you do not feel strong enough to do it.</p><h3>Faith in professional practice</h3><p>My faith influences the way I approach technology. When I work with data, integrity matters. When I troubleshoot a difficult system, patience matters. When someone corrects my work, humility matters. When I design infrastructure that others will depend upon, stewardship matters. I want professional excellence to include technical competence, trustworthiness, security, responsibility, and service.</p><h3>Application of learning</h3><ul><li><strong>Technical skills:</strong> Applying IT knowledge to solve problems and prepare for future employment.</li><li><strong>Leadership:</strong> Using lessons from Church callings to manage responsibilities, teach, coordinate, and support others.</li><li><strong>Resilience:</strong> Balancing grief, discouragement, and academic rigor while remaining faithful.</li><li><strong>Integration of faith and work:</strong> Allowing eternal values to guide professional decisions and relationships.</li></ul><h3>Future orientation</h3><p>I am committed to completing my Bachelor of Applied Science in System Administration at Ensign College, continuing my B.Eng. Electrical & Electronics Engineering top-up at Kumasi Technical University, developing professionally in cloud, cybersecurity, networking, and system administration, supporting my family, serving faithfully, and building a career where technical excellence and spiritual character can exist together.</p><h3>Conclusion</h3><p>My professional growth has been shaped by both academic excellence and spiritual resilience. Certificates, coursework, callings, leadership, engineering study, and personal trials have prepared me for a career in IT and engineering, but more importantly, they have taught me that true success comes from combining technical skill with faith in God. Even when life is hard, I remain committed to pressing forward with steadfastness, knowing that both my professional and spiritual journeys are guided by the Savior.</p></div></details></div>
        <div className="capstone-showcase">
          <article className="transcript-block capstone-card capstone-origin" id="capstone-goals" style={{ scrollMarginTop: '100px' }}>
            <div className="capstone-card-head">
              <div className="capstone-icon"><Sparkles size={20}/></div>
              <div><span className="capstone-kicker">IT497 · Capstone foundation</span><h3>Where my capstone began</h3></div>
            </div>
            <p>My IT497 Week 1 plan connected professional discipline with faith, integrity, and service. I set three goals to guide the course:</p>
            <ul className="capstone-goal-list">
              <li>Document at least five major IT projects, including the skills applied, challenges, and outcomes.</li>
              <li>Complete and document at least two advanced Azure/AWS labs to strengthen my system-administration pathway.</li>
              <li>Write weekly reflections connecting a scripture or spiritual principle to professional learning.</li>
            </ul>
            <p className="capstone-closing">These goals gave me a clearer way to connect technical progress with reflection and accountability. I learned to document projects more deliberately, explain what I gained from each assignment, and connect professional growth with integrity, service, and continuous learning.</p>
          </article>

          <article className="transcript-block capstone-card capstone-reflection-card" id="capstone-reflection" style={{ scrollMarginTop: '100px' }} aria-labelledby="capstone-reflection-title">
            <div className="capstone-card-head">
              <div className="capstone-icon"><Award size={20}/></div>
              <div><span className="capstone-kicker">IT497 · Reflection</span><h3 id="capstone-reflection-title">Reflection &amp; Professional Growth</h3></div>
            </div>
            <p>My capstone connected technical development with ethical judgment, communication, faith, and service. These three lessons continue to guide how I approach my work.</p>
            <ul className="capstone-lesson-list">
              <li><strong>Think beyond the technical solution.</strong> Consider privacy, fairness, data accuracy, and the effects of decisions on people.</li>
              <li><strong>Use feedback to improve.</strong> Seek outside testing earlier and explain technical results clearly for the intended audience.</li>
              <li><strong>Put values into practice.</strong> Bring integrity, humility, and service to professional responsibilities, supported by better planning and follow-through.</li>
            </ul>
            <div className="capstone-score-panel">
              <div><strong>A</strong><span>Final IT497 grade</span></div>
              <div><strong>4.000</strong><span>Term GPA</span></div>
              <div><strong>98.7%</strong><span>Weeks 1–6 reflection record</span></div>
              <div><strong>909 / 921</strong><span>Recorded points</span></div>
              <p>Official academic record: IT497 IT Capstone completed with an A. The 98.7% figure reflects the documented Weeks 1–6 capstone reflection record.</p>
            </div>
            <div className="document-links capstone-reflection-link">
              <a href="./reflections/it497-capstone-portfolio-reflection.pdf" target="_blank" rel="noopener noreferrer"><Award size={19}/><span><strong>Read the capstone reflection</strong><small>One-page portfolio edition · PDF</small></span><ArrowUpRight size={17}/></a>
            </div>
          </article>
        </div>
        <div className="transcript-block"><h3>Spiritual Milestones</h3>{spiritualMilestones.map(([date,event,note])=><details key={event}><summary><strong>{event}</strong><span>{date}</span></summary><p>{note}</p></details>)}</div>
      </section>

      <section className="contact-section section-wrap" id="contact"><div className="contact-panel"><div className="contact-copy"><p className="eyebrow">06 · Contact</p><h2>Let's build something<br/><em>worth documenting.</em></h2><p>Have a systems challenge, data problem, or thoughtful project in mind? I'd be glad to start a conversation.</p></div><div className="contact-actions"><a className="contact-link" href="./resume.html" target="_blank" rel="noopener noreferrer"><ChevronDown size={17}/> Resume <ArrowUpRight size={16}/></a><a className="contact-link" href="./master-cv.html" target="_blank" rel="noopener noreferrer"><Award size={17}/> Master CV <ArrowUpRight size={16}/></a><a className="contact-link" href="mailto:edwardwondermordey@gmail.com"><Mail size={17}/> Email <ArrowUpRight size={16}/></a><a className="contact-link" href="https://github.com/Edward-Wonder-Mordey" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={16}/></a><a className="contact-link" href="https://www.linkedin.com/in/edward-wonder-mordey-0532822b7/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={16}/></a></div></div></section>
    </main>
    <footer className="site-footer section-wrap"><span>© 2026 Edward Wonder Mordey</span><span>Built with purpose.</span><span style={{ flexBasis: "100%", textAlign: "center", fontSize: "0.75rem", opacity: 0.8 }}>This site uses Google Analytics to understand aggregate visits and improve the portfolio. You can manage cookies in your browser.</span></footer>
  </div>;
}

export default App;
