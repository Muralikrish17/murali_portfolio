type Project = {
  title: string;
  tag: string;
  stack: string;
  summary: string;
  highlights: string[];
};

const projects: Project[] = [
  {
    title: "Donation Management System",
    tag: "Web App",
    stack: "PHP • MySQL • JavaScript • Bootstrap",
    summary:
      "Tracks donors, campaigns, and contribution records with structured database storage.",
    highlights: [
      "Maintains donor profiles and campaign-level totals",
      "Supports record lookups and status tracking",
    ],
  },
  {
    title: "Student Performance Management System",
    tag: "Diploma Capstone",
    stack: "PHP • MySQL • JavaScript • Bootstrap",
    summary:
      "Role-based academic portal with attendance, achievements, CSV bulk upload, and analytics.",
    highlights: [
      "Bulk CSV ingestion with validation checks",
      "Dashboards for faculty and student views",
    ],
  },
  {
    title: "Automated REST API Test Suite",
    tag: "QA / Backend",
    stack: "Python • PyTest • FastAPI • HTTPX",
    summary:
      "9-case test suite covering auth, CRUD, and 401/404/422 responses with isolated fixtures.",
    highlights: [
      "Resets state between test runs via TestClient fixtures",
      "Verifies status codes and payload contracts",
    ],
  },
  {
    title: "NLP Complaint & Feedback Triage Tool",
    tag: "Applied ML",
    stack: "Python • scikit-learn • Pandas • FastAPI • Joblib",
    summary:
      "Classifies category and priority via CLI and POST /triage with confidence scores.",
    highlights: [
      "TF-IDF + Logistic Regression dual pipeline",
      "Saved artifacts loaded for inference",
    ],
  },
  {
    title: "Print-Spec Validator Utility",
    tag: "CLI Tooling",
    stack: "Python • Pillow • Argparse",
    summary:
      "Pre-flight checker for DPI, aspect ratio, orientation, and RGB/CMYK presets.",
    highlights: [
      "Validates standard poster and print dimensions",
      "Flags format mismatches before production",
    ],
  },
  {
    title: "Deepfake Detection System",
    tag: "In Progress",
    stack: "Python • Machine Learning",
    summary:
      "Preprocessing and evaluation pipeline for detecting manipulated media.",
    highlights: [
      "Prepares frame/sample inputs for model evaluation",
      "Structured for future web or mobile integration",
    ],
  },
];

const skills = [
  { group: "Languages", items: "Python, Java, C, SQL, JavaScript, PHP" },
  {
    group: "Web & Testing",
    items: "HTML, CSS, Bootstrap, MySQL, FastAPI, PyTest, HTTPX",
  },
  {
    group: "Data & ML",
    items: "scikit-learn, Pandas, Joblib, Pillow, Argparse",
  },
  {
    group: "Core CS",
    items: "Data Structures, OOP, DBMS, OS, Computer Networks, Software Testing",
  },
  {
    group: "Mobile & Design",
    items: "Flutter, Android Studio, Figma, CorelDRAW, Canva, Blender",
  },
  {
    group: "Languages Spoken",
    items: "English (Professional), Tamil (Native), Kannada (Native)",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <div className="max-w-4xl mx-auto px-6 py-12 space-y-16">
        <header className="space-y-4">
          <p className="text-sm font-medium text-sky-400 tracking-wide uppercase">
            Coimbatore, Tamil Nadu • Pre-Final Year B.E. CSE
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Murali Krishna R
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
            Computer Science &amp; Engineering undergraduate (2024–2028, Lateral
            Entry, CGPA 7.60/10) with a Diploma in Information Technology
            (2022–2025, 83.12%). Building reliable web apps, automated API test
            suites, and ML/NLP tools — and running{" "}
            <span className="text-white font-semibold">PosterPit</span>.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/Murali_Krishna_R_Resume.pdf"
              download
              className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition"
            >
              Download Resume
            </a>
            <a
              href="#projects"
              className="px-4 py-2 rounded-lg border border-slate-700 hover:border-slate-500 text-sm transition"
            >
              Projects
            </a>
            <a
              href="mailto:murali200707@gmail.com"
              className="px-4 py-2 rounded-lg border border-slate-700 hover:border-slate-500 text-sm transition"
            >
              Email
            </a>
          </div>
        </header>

        <section id="projects" className="space-y-6">
          <h2 className="text-2xl font-semibold border-b border-slate-800 pb-2">
            Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {projects.map((p) => (
              <div
                key={p.title}
                className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-white">{p.title}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-sky-300 whitespace-nowrap">
                    {p.tag}
                  </span>
                </div>
                <p className="text-xs text-sky-400 font-medium">{p.stack}</p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {p.summary}
                </p>
                <ul className="list-disc list-inside text-xs text-slate-300 space-y-1 pt-1">
                  {p.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="space-y-4">
          <h2 className="text-2xl font-semibold border-b border-slate-800 pb-2">
            Experience
          </h2>
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="flex flex-wrap justify-between gap-2">
              <h3 className="font-semibold text-white">
                Founder &amp; Designer — PosterPit
              </h3>
              <span className="text-xs text-slate-400">Ongoing • Coimbatore</span>
            </div>
            <p className="text-sm text-slate-300">
              Poster retail and visual design venture. Designed print-ready
              posters in CorelDRAW and Canva and managed catalog curation,
              quality checks, and end-to-end order fulfillment.
            </p>
          </div>
        </section>

        <section id="skills" className="space-y-4">
          <h2 className="text-2xl font-semibold border-b border-slate-800 pb-2">
            Technical Skills
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {skills.map((s) => (
              <div
                key={s.group}
                className="p-4 rounded-lg bg-slate-900/60 border border-slate-800"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                  {s.group}
                </p>
                <p className="text-sm text-slate-200 mt-1">{s.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="education" className="space-y-4">
          <h2 className="text-2xl font-semibold border-b border-slate-800 pb-2">
            Education
          </h2>
          <div className="space-y-3 text-sm">
            <div className="p-4 rounded-lg bg-slate-900/60 border border-slate-800 flex flex-wrap justify-between gap-2">
              <div>
                <p className="font-semibold text-white">
                  Sri Krishna College of Engineering and Technology (SKCET)
                </p>
                <p className="text-slate-300">
                  B.E. Computer Science &amp; Engineering (Lateral Entry) •
                  CGPA: 7.60/10
                </p>
              </div>
              <span className="text-slate-400">2024 – 2028</span>
            </div>
            <div className="p-4 rounded-lg bg-slate-900/60 border border-slate-800 flex flex-wrap justify-between gap-2">
              <div>
                <p className="font-semibold text-white">
                  PSG Polytechnic College
                </p>
                <p className="text-slate-300">
                  Diploma in Information Technology • 83.12%
                </p>
              </div>
              <span className="text-slate-400">2022 – 2025</span>
            </div>
            <div className="p-4 rounded-lg bg-slate-900/60 border border-slate-800 flex flex-wrap justify-between gap-2">
              <div>
                <p className="font-semibold text-white">
                  St. Joseph&apos;s Matriculation Higher Secondary School
                </p>
                <p className="text-slate-300">
                  SSLC (Class X) • Ondipudur, Coimbatore
                </p>
              </div>
              <span className="text-slate-400">2022</span>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b border-slate-800 pb-2">
            Certifications, Awards &amp; Volunteering
          </h2>
          <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
            <li>
              <strong className="text-white">Certifications:</strong> Machine
              Learning (Infosys), NLP (NPTEL), Ethical Hacking (NPTEL)
            </li>
            <li>
              <strong className="text-white">Award:</strong> 2nd Prize,
              Technical MCQ Competition — Christ King College, Othakalmandapam
            </li>
            <li>
              <strong className="text-white">NSS:</strong> 10-day residential
              camp at Anaikatti (Diploma); awareness rallies and campus events
            </li>
          </ul>
        </section>

        <footer className="pt-6 border-t border-slate-800 text-xs text-slate-500 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} Murali Krishna R</span>
          <span>+91 97919 99070 • murali200707@gmail.com</span>
        </footer>
      </div>
    </main>
  );
}
