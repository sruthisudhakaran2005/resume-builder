import { useState } from "react";
import EditorForm from "./components/EditorForm";
import ResumePreview from "./components/ResumePreview";
import CoverLetter from "./components/CoverLetter";
import "./App.css";

export default function App() {
  const [view, setView] = useState("home");

  const [data, setData] = useState({
    fullName: "",
    role: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
    skills: "",
    experience: "",
    projectTitle: "",
    projectDesc: "",
    education: "",
    companyName: "",
    coverLetterBody: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="page-shell">
      <header className="top-bar no-print">
        <button
          type="button"
          className="brand-btn"
          onClick={() => setView("home")}
        >
          Resume Builder
        </button>
      </header>

      <main className="stage">
        {view === "home" && (
          <section className="hero-card no-print">
            <span className="badge">Create a Resume Tool</span>
            <h1>Craft a clean, modern resume & cover letter.</h1>
            <p className="hero-subtitle">
              Start blank, fill in what matters, switch between your resume and
              cover letter previews, and export a neat PDF without empty
              sections.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="primary-btn"
                onClick={() => setView("editor")}
              >
                Enter Details
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setView("preview")}
              >
                Resume Preview
              </button>
            </div>
          </section>
        )}

        {view === "editor" && (
          <section className="panel-card no-print">
            <div className="panel-header">
              <div>
                <h2>Enter Details</h2>
                <p className="muted-text">
                  Leave any field empty—blank sections stay hidden automatically.
                </p>
              </div>
              <button
                type="button"
                className="primary-btn"
                onClick={() => setView("preview")}
              >
                Resume Preview →
              </button>
            </div>
            <EditorForm data={data} onChange={handleChange} activeTab="resume" />
          </section>
        )}

        {view === "preview" && (
          <section className="doc-stage">
            <ResumePreview data={data} />
          </section>
        )}

        {view === "coverLetter" && (
          <section className="doc-stage">
            <div className="panel-card compact-editor no-print">
              <h3>Cover Letter Details</h3>
              <EditorForm
                data={data}
                onChange={handleChange}
                activeTab="coverLetter"
              />
            </div>
            <CoverLetter data={data} />
          </section>
        )}

        {view === "download" && (
          <section className="download-stage">
            <div className="download-box no-print">
              <h2>Print or PDF Download</h2>
              <p className="muted-text">
                Choose which document to print or save as a PDF. Empty fields are
                automatically omitted.
              </p>
              <div className="hero-actions centered">
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => window.print()}
                >
                  Print / Save PDF
                </button>
              </div>
            </div>
            <ResumePreview data={data} />
          </section>
        )}
      </main>

      <nav className="bottom-nav no-print" aria-label="Builder navigation">
        <button
          type="button"
          className={view === "editor" ? "nav-item active" : "nav-item"}
          onClick={() => setView("editor")}
        >
          Enter Details
        </button>
        <button
          type="button"
          className={view === "preview" ? "nav-item active" : "nav-item"}
          onClick={() => setView("preview")}
        >
          Resume Preview
        </button>
        <button
          type="button"
          className={view === "coverLetter" ? "nav-item active" : "nav-item"}
          onClick={() => setView("coverLetter")}
        >
          Cover Letter Preview
        </button>
        <button
          type="button"
          className={view === "download" ? "nav-item active" : "nav-item"}
          onClick={() => setView("download")}
        >
          Print / PDF Download
        </button>
      </nav>
    </div>
  );
}