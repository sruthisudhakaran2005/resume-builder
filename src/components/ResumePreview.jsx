export default function ResumePreview({ data }) {
  const fullName = data.fullName?.trim();
  const role = data.role?.trim();
  const contactItems = [
    data.email?.trim(),
    data.phone?.trim(),
    data.location?.trim(),
  ].filter(Boolean);

  const summary = data.summary?.trim();
  const skills = data.skills?.trim();
  const experience = data.experience?.trim();
  const projectTitle = data.projectTitle?.trim();
  const projectDesc = data.projectDesc?.trim();
  const education = data.education?.trim();

  const hasHeader = fullName || role || contactItems.length > 0;

  return (
    <div className="a4-sheet">
      {hasHeader && (
        <header className="resume-header">
          {fullName && <h1>{fullName}</h1>}
          {role && <p className="subtitle">{role}</p>}
          {contactItems.length > 0 && (
            <p className="contact">{contactItems.join(" | ")}</p>
          )}
        </header>
      )}

      {summary && (
        <section>
          <h3>Professional Summary</h3>
          <p>{summary}</p>
        </section>
      )}

      {skills && (
        <section>
          <h3>Skills</h3>
          <p>{skills}</p>
        </section>
      )}

      {experience && (
        <section>
          <h3>Experience</h3>
          <p>{experience}</p>
        </section>
      )}

      {(projectTitle || projectDesc) && (
        <section>
          <h3>Projects</h3>
          {projectTitle && <strong>{projectTitle}</strong>}
          {projectDesc && <p>{projectDesc}</p>}
        </section>
      )}

      {education && (
        <section>
          <h3>Education</h3>
          <p>{education}</p>
        </section>
      )}
    </div>
  );
}