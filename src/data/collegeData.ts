export interface CourseItem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  seats: number;
  duration: string;
  totalFees: string;
  annualEquivalent: string;
  admissionMode: string;
  accentBg: string;
  accentHeader: string;
  accentBorder: string;
  accentText: string;
  buttonClass: string;
  iconName: 'cpu' | 'sparkles' | 'radio' | 'building';
  summary: string;
  highlights: string[];
}

export interface WhyChooseItem {
  id: string;
  title: string;
  kicker: string;
  description: string;
  iconName: 'landmark' | 'indianRupee' | 'users' | 'award' | 'bookOpen' | 'flask';
}

export interface FacilityItem {
  id: string;
  title: string;
  category: 'academic' | 'campus';
  detail: string;
  meta: string;
  image?: string;
  imageClass?: string;
  iconName: 'bookOpen' | 'monitor' | 'laptop' | 'trophy' | 'wifi' | 'bed' | 'utensils';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'campus' | 'academics' | 'students';
  caption: string;
  image: string;
  imageClass?: string;
}

export const COLLEGE_IMAGES = {
  building: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_18.33.32_b6e48a0c.jpeg',
  campus: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_18.34.40_44c4a937.jpeg',
  computerLab: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_18.33.41_2c8b17aa.jpeg',
  library: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_18.34.18_4a319e49.jpeg',
  libraryAlt: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_18.34.08_940e4436.jpeg',
  classroom: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_18.33.51_63625459.jpeg',
  principal: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_19.23.54_fed3f18d.jpeg',
} as const;

export const COURSES: CourseItem[] = [
  {
    id: 'cse',
    code: 'CS',
    title: 'B.E. Computer Science & Engineering',
    shortTitle: 'Computer Science & Engg.',
    seats: 60,
    duration: '4 Years',
    totalFees: '₹1,63,440',
    annualEquivalent: '₹40,860 / yr',
    admissionMode: 'Admission through KCET',
    accentBg: 'bg-blue-50/80',
    accentHeader: 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB]',
    accentBorder: 'border-blue-200',
    accentText: 'text-blue-700',
    buttonClass: 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white',
    iconName: 'cpu',
    summary:
      'Build strong foundations in algorithms, full-stack software engineering, operating systems, cloud architecture, and cybersecurity.',
    highlights: [
      'Data Structures & Full-Stack Labs',
      'VTU Choice-Based Credit Curriculum',
      'Industry Coding & Project Mentorship',
    ],
  },
  {
    id: 'aids',
    code: 'AD',
    title: 'B.E. Artificial Intelligence & Data Science',
    shortTitle: 'AI & Data Science',
    seats: 60,
    duration: '4 Years',
    totalFees: '₹1,63,440',
    annualEquivalent: '₹40,860 / yr',
    admissionMode: 'Admission through KCET',
    accentBg: 'bg-orange-50/80',
    accentHeader: 'bg-gradient-to-r from-[#EA580C] to-[#F97316]',
    accentBorder: 'border-orange-200',
    accentText: 'text-orange-700',
    buttonClass: 'bg-[#EA580C] hover:bg-[#C2410C] text-white',
    iconName: 'sparkles',
    summary:
      'Master machine learning, statistical modeling, deep neural networks, natural language processing, and big-data analytics.',
    highlights: [
      'Python, ML & Deep Learning Studios',
      'Applied Data Engineering Projects',
      'High-Demand Emerging Tech Track',
    ],
  },
  {
    id: 'ece',
    code: 'EC',
    title: 'B.E. Electronics & Communication Engineering',
    shortTitle: 'Electronics & Comm. Engg.',
    seats: 60,
    duration: '4 Years',
    totalFees: '₹1,63,440',
    annualEquivalent: '₹40,860 / yr',
    admissionMode: 'Admission through KCET',
    accentBg: 'bg-sky-50/80',
    accentHeader: 'bg-gradient-to-r from-[#0284C7] to-[#0EA5E9]',
    accentBorder: 'border-sky-200',
    accentText: 'text-sky-700',
    buttonClass: 'bg-[#0284C7] hover:bg-[#0369A1] text-white',
    iconName: 'radio',
    summary:
      'Explore VLSI chip design, embedded systems, IoT hardware, digital signal processing, and modern telecom networks.',
    highlights: [
      'VLSI, Microcontrollers & IoT Kits',
      'Analog & Digital Communication Labs',
      'Core Hardware & Software Readiness',
    ],
  },
  {
    id: 'civil',
    code: 'CV',
    title: 'B.E. Civil Engineering',
    shortTitle: 'Civil Engineering',
    seats: 30,
    duration: '4 Years',
    totalFees: '₹1,63,440',
    annualEquivalent: '₹40,860 / yr',
    admissionMode: 'Admission through KCET',
    accentBg: 'bg-indigo-50/80',
    accentHeader: 'bg-gradient-to-r from-[#0F294A] to-[#1E3A8A]',
    accentBorder: 'border-indigo-200',
    accentText: 'text-[#0F294A]',
    buttonClass: 'bg-[#0F294A] hover:bg-[#1E3A8A] text-white',
    iconName: 'building',
    summary:
      'Design resilient structures, sustainable infrastructure, smart transportation corridors, and modern surveying systems.',
    highlights: [
      'Material Testing & Structural Labs',
      'CAD, Surveying & Geo-Tech Practice',
      'Public Infrastructure & Field Visits',
    ],
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'govt',
    title: 'Govt College',
    kicker: 'Public Institution',
    description:
      'Operated by the Department of Higher Education, Government of Karnataka with transparent admissions and zero capitation.',
    iconName: 'landmark',
  },
  {
    id: 'fees',
    title: 'Low Fees',
    kicker: '₹1,63,440 Total',
    description:
      'Accessible 4-year engineering education with government fee structure and eligible state & central scholarship support.',
    iconName: 'indianRupee',
  },
  {
    id: 'faculty',
    title: 'Experienced Faculty',
    kicker: 'Dedicated Mentors',
    description:
      'Qualified teaching faculty focused on conceptual clarity, lab mentorship, project guidance, and career preparation.',
    iconName: 'users',
  },
  {
    id: 'vtu',
    title: 'VTU Affiliated',
    kicker: 'AICTE Approved',
    description:
      'Follows the standardized Visvesvaraya Technological University, Belagavi syllabus recognized across industry and higher studies.',
    iconName: 'award',
  },
  {
    id: 'library',
    title: 'Library',
    kicker: 'Print & E-Resources',
    description:
      'Central academic library stocked with core engineering textbooks, reference manuals, competitive exam guides, and reading halls.',
    iconName: 'bookOpen',
  },
  {
    id: 'labs',
    title: 'Labs',
    kicker: 'Hands-On Learning',
    description:
      'Purpose-built computing, AI, electronics, physics, chemistry, and civil engineering workshops for practical mastery.',
    iconName: 'flask',
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'library',
    title: 'Library',
    category: 'academic',
    detail:
      'Well-stocked central library featuring VTU engineering textbooks, reference manuals, academic journals, and quiet reading space.',
    meta: 'Mon–Sat · Academic Volumes & Journals',
    image: COLLEGE_IMAGES.library,
    imageClass: 'object-cover object-center',
    iconName: 'bookOpen',
  },
  {
    id: 'computer-lab',
    title: 'Computer Lab',
    category: 'academic',
    detail:
      'Spacious computing workstations equipped for C/C++, Python, Java, AI & Data Science practicals, and CAD simulation tools.',
    meta: 'CSE & AI-DS · Dedicated Practical Labs',
    image: COLLEGE_IMAGES.computerLab,
    imageClass: 'object-cover scale-[1.06] object-center',
    iconName: 'monitor',
  },
  {
    id: 'digital-library',
    title: 'Digital Library',
    category: 'academic',
    detail:
      'Access to e-books, NPTEL video lectures, VTU consortium e-journals, and quiet research study terminals.',
    meta: 'E-Journals · NPTEL & VTU Resources',
    image: COLLEGE_IMAGES.libraryAlt,
    imageClass: 'object-cover scale-[1.24] object-center',
    iconName: 'laptop',
  },
  {
    id: 'sports-ground',
    title: 'Sports Ground',
    category: 'campus',
    detail:
      'Open campus athletic grounds supporting cricket, volleyball, athletics events, and annual inter-collegiate tournaments.',
    meta: 'Outdoor Athletics · Inter-College Sports',
    iconName: 'trophy',
  },
  {
    id: 'wifi',
    title: 'WiFi',
    category: 'campus',
    detail:
      'Reliable campus-wide broadband connectivity across academic blocks, labs, and study spaces for uninterrupted research.',
    meta: 'Campus Connectivity · Academic Blocks',
    iconName: 'wifi',
  },
  {
    id: 'hostel',
    title: 'Hostel',
    category: 'campus',
    detail:
      'Safe, well-maintained student hostel accommodation and guidance for outstation students coming to Mailoor, Bidar.',
    meta: 'Student Support · Mailoor Vicinity',
    iconName: 'bed',
  },
  {
    id: 'canteen',
    title: 'Canteen',
    category: 'campus',
    detail:
      'Clean, affordable student canteen serving fresh North Karnataka meals, snacks, tea, and refreshments throughout college hours.',
    meta: 'Hygienic Dining · Student Friendly Prices',
    iconName: 'utensils',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-building',
    title: 'College Building',
    category: 'campus',
    caption: 'Main Government Engineering College Bidar academic block at Mailoor with national flag.',
    image: COLLEGE_IMAGES.building,
    imageClass: 'object-cover scale-[1.24] object-[center_48%]',
  },
  {
    id: 'g-campus',
    title: 'Campus',
    category: 'campus',
    caption: 'Multi-level central campus courtyard and open academic corridors at Mailoor, Bidar.',
    image: COLLEGE_IMAGES.campus,
    imageClass: 'object-cover object-center',
  },
  {
    id: 'g-computer-lab',
    title: 'Computer Lab',
    category: 'academics',
    caption: 'Spacious Computer Science and AI laboratory supporting hands-on coding practicals.',
    image: COLLEGE_IMAGES.computerLab,
    imageClass: 'object-cover scale-[1.06] object-center',
  },
  {
    id: 'g-library',
    title: 'Library',
    category: 'academics',
    caption: 'Central academic library stocked with engineering textbooks and VTU reference volumes.',
    image: COLLEGE_IMAGES.library,
    imageClass: 'object-cover object-center',
  },
  {
    id: 'g-classroom',
    title: 'Classroom',
    category: 'academics',
    caption: 'Smart lecture hall equipped with projector and interactive classroom instruction.',
    image: COLLEGE_IMAGES.classroom,
    imageClass: 'object-cover scale-[1.06] object-center',
  },
  {
    id: 'g-students',
    title: 'Students',
    category: 'students',
    caption: 'Students and faculty gathered at Government Engineering College Bidar campus.',
    image: COLLEGE_IMAGES.building,
    imageClass: 'object-cover scale-[1.55] object-[50%_66%]',
  },
];

export function buildStandaloneHtmlDocument(): string {
  const courseCardsHtml = COURSES.map(
    (c, idx) => `
      <article class="course-card accent-${idx}">
        <div class="course-head">
          <span class="course-code">${c.code} · 4 Years</span>
          <h3>${c.title}</h3>
        </div>
        <div class="course-body">
          <p class="course-desc">${c.summary}</p>
          <div class="course-stats">
            <div><small>Intake</small><strong>${c.seats} Seats</strong></div>
            <div><small>Duration</small><strong>${c.duration}</strong></div>
            <div><small>Total Fee</small><strong>${c.totalFees}</strong></div>
          </div>
          <p class="course-route">${c.admissionMode}</p>
        </div>
      </article>`
  ).join('\n');

  const whyChooseHtml = WHY_CHOOSE_ITEMS.map(
    (w) => `
      <div class="info-card">
        <div class="kicker">${w.kicker}</div>
        <h3>${w.title}</h3>
        <p>${w.description}</p>
      </div>`
  ).join('\n');

  const facilitiesHtml = FACILITIES.map(
    (f) => `
      <div class="info-card">
        <div class="kicker">${f.meta}</div>
        <h3>${f.title}</h3>
        <p>${f.detail}</p>
      </div>`
  ).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Government Engineering College, Bidar | KEA Code E292</title>
  <style>
    :root {
      --navy: #0F294A;
      --blue: #1D4ED8;
      --orange: #EA580C;
      --bg: #FFFFFF;
      --soft: #F8FAFC;
      --border: #E2E8F0;
      --text: #0F172A;
      --muted: #475569;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; color: var(--text); }
    body { background: var(--bg); line-height: 1.6; }
    .container { max-width: 1160px; margin: 0 auto; padding: 0 20px; }
    header { position: sticky; top: 0; z-index: 40; background: rgba(255,255,255,0.96); backdrop-filter: blur(8px); border-bottom: 1px solid var(--border); }
    .nav-wrap { display: flex; align-items: center; justify-content: space-between; gap: 24px; height: 72px; }
    .brand { font-weight: 800; font-size: 1.15rem; color: var(--navy); text-decoration: none; white-space: nowrap; }
    nav { display: flex; gap: 22px; flex-wrap: wrap; }
    nav a { text-decoration: none; color: var(--muted); font-weight: 500; font-size: 0.95rem; }
    nav a:hover { color: var(--blue); }
    .cta-btn { background: var(--orange); color: #fff; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-weight: 700; font-size: 0.9rem; white-space: nowrap; }
    .hero { background: linear-gradient(125deg, #081C3A 0%, #1D4ED8 65%, #EA580C 130%); color: #fff; padding: 88px 0; }
    .hero h1 { font-size: clamp(2rem, 4.5vw, 3.5rem); line-height: 1.12; margin-bottom: 16px; max-width: 780px; }
    .hero p { font-size: 1.1rem; color: #E2E8F0; margin-bottom: 28px; }
    .strip { background: var(--navy); color: #fff; padding: 18px 0; font-size: 0.92rem; }
    .strip-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 16px; }
    section { padding: 72px 0; }
    section.alt { background: var(--soft); }
    h2 { font-size: 2rem; color: var(--navy); margin-bottom: 10px; }
    .lead { color: var(--muted); max-width: 680px; margin-bottom: 36px; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
    .course-card { border: 1px solid var(--border); border-radius: 14px; overflow: hidden; background: #fff; }
    .course-head { padding: 20px 24px; color: #fff; }
    .accent-0 .course-head { background: #1D4ED8; }
    .accent-1 .course-head { background: #EA580C; }
    .accent-2 .course-head { background: #0284C7; }
    .accent-3 .course-head { background: #0F294A; }
    .course-code { font-size: 0.8rem; font-weight: 700; opacity: 0.9; display: block; margin-bottom: 6px; }
    .course-head h3 { font-size: 1.25rem; line-height: 1.3; }
    .course-body { padding: 22px 24px; }
    .course-desc { color: var(--muted); font-size: 0.95rem; margin-bottom: 18px; }
    .course-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; padding: 14px 0; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); margin-bottom: 14px; }
    .course-stats small { display: block; font-size: 0.75rem; color: var(--muted); }
    .course-stats strong { font-size: 0.98rem; color: var(--navy); }
    .course-route { font-size: 0.88rem; font-weight: 700; color: var(--orange); }
    .info-card { background: #fff; border: 1px solid var(--border); border-radius: 12px; padding: 22px; }
    .info-card .kicker { font-size: 0.78rem; font-weight: 700; color: var(--orange); margin-bottom: 6px; }
    .info-card h3 { font-size: 1.1rem; color: var(--navy); margin-bottom: 8px; }
    .info-card p { font-size: 0.93rem; color: var(--muted); }
    .principal-box { background: #fff; border: 1px solid var(--border); border-radius: 16px; padding: 36px; }
    .principal-box blockquote { font-size: 1.12rem; color: var(--navy); margin-bottom: 18px; }
    footer { background: var(--navy); color: #CBD5E1; padding: 40px 0; font-size: 0.9rem; }
  </style>
</head>
<body>
  <header>
    <div class="container nav-wrap">
      <a href="#home" class="brand">GEC Bidar</a>
      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#courses">Courses</a>
        <a href="#facilities">Facilities</a>
        <a href="#principal">Principal</a>
        <a href="#contact">Contact</a>
      </nav>
      <a href="#contact" class="cta-btn">Admission 2026</a>
    </div>
  </header>
  <section id="home" class="hero">
    <div class="container">
      <h1>Government Engineering College, Bidar</h1>
      <p>Affiliated to VTU Belagavi | Approved by AICTE | KEA Code E292</p>
      <a href="#contact" class="cta-btn">Admission Open 2026</a>
    </div>
  </section>
  <div class="strip">
    <div class="container strip-grid">
      <div><strong>Established 2022</strong> · Mailoor, Bidar</div>
      <div><strong>210 Total Seats</strong> · 4 B.E. Programmes</div>
      <div><strong>Total Fee ₹1,63,440</strong> · 4 Years</div>
      <div><strong>Admission via KCET</strong> · KEA Code E292</div>
    </div>
  </div>
  <section id="about">
    <div class="container">
      <h2>About College</h2>
      <p class="lead">Established in 2022 by the Government of Karnataka in Mailoor, Bidar, Government Engineering College Bidar provides high-quality, affordable technical education affiliated to VTU Belagavi and approved by AICTE.</p>
    </div>
  </section>
  <section id="courses" class="alt">
    <div class="container">
      <h2>Our Courses</h2>
      <p class="lead">Four-year Bachelor of Engineering (B.E.) programmes with transparent KCET admission and total programme fees of ₹1,63,440.</p>
      <div class="grid-2">${courseCardsHtml}</div>
    </div>
  </section>
  <section id="why-us">
    <div class="container">
      <h2>Why Choose Us</h2>
      <p class="lead">Public-sector engineering excellence in Bidar combining low tuition, experienced mentors, and VTU academic standards.</p>
      <div class="grid-3">${whyChooseHtml}</div>
    </div>
  </section>
  <section id="facilities" class="alt">
    <div class="container">
      <h2>Campus Facilities</h2>
      <p class="lead">Purpose-built academic, digital, athletic, and student welfare facilities at Mailoor, Bidar.</p>
      <div class="grid-3">${facilitiesHtml}</div>
    </div>
  </section>
  <section id="principal">
    <div class="container">
      <h2>Principal's Message</h2>
      <div class="principal-box">
        <blockquote>"At Government Engineering College, Bidar, our mission is to nurture analytical thinkers and ethical engineers from every background through rigorous VTU academics, practical lab training, and affordable government higher education."</blockquote>
        <p><strong>Office of the Principal</strong> · Government Engineering College, Mailoor, Bidar</p>
      </div>
    </div>
  </section>
  <section id="contact" class="alt">
    <div class="container">
      <h2>Contact &amp; Admissions 2026</h2>
      <p class="lead">Mailoor Road, Bidar – 585403, Karnataka · KEA Code: E292 · Admissions through KCET Counseling</p>
    </div>
  </section>
  <footer>
    <div class="container">
      <p>Government Engineering College, Bidar · Mailoor, Bidar, Karnataka · Affiliated to VTU Belagavi · Approved by AICTE · KEA Code E292</p>
    </div>
  </footer>
</body>
</html>`;
}
