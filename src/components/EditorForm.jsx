export default function EditorForm({ data, onChange, activeTab }) {
  return (
    <form className="editor-form" onSubmit={(e) => e.preventDefault()}>
      <label>Full Name</label>
      <input
        name="fullName"
        placeholder="e.g. Sruthi Sudhakaran"
        value={data.fullName}
        onChange={onChange}
      />

      <label>Target Role</label>
      <input
        name="role"
        placeholder="e.g. Front-End Developer"
        value={data.role}
        onChange={onChange}
      />

      <div className="row">
        <div>
          <label>Email</label>
          <input
            name="email"
            placeholder="name@example.com"
            value={data.email}
            onChange={onChange}
          />
        </div>
        <div>
          <label>Phone</label>
          <input
            name="phone"
            placeholder="+91 98765 43210"
            value={data.phone}
            onChange={onChange}
          />
        </div>
      </div>

      <label>Location</label>
      <input
        name="location"
        placeholder="e.g. Palakkad, Kerala"
        value={data.location}
        onChange={onChange}
      />

      {activeTab === "resume" ? (
        <>
          <label>Professional Summary</label>
          <textarea
            name="summary"
            rows="3"
            placeholder="Write a short summary..."
            value={data.summary}
            onChange={onChange}
          />

          <label>Skills</label>
          <textarea
            name="skills"
            rows="2"
            placeholder="React.js, JavaScript, HTML5, CSS3..."
            value={data.skills}
            onChange={onChange}
          />

          <label>Experience</label>
          <textarea
            name="experience"
            rows="3"
            placeholder="Role, organization, duration, and key work..."
            value={data.experience}
            onChange={onChange}
          />

          <label>Project Title</label>
          <input
            name="projectTitle"
            placeholder="Project name"
            value={data.projectTitle}
            onChange={onChange}
          />

          <label>Project Description</label>
          <textarea
            name="projectDesc"
            rows="3"
            placeholder="What you built and key features..."
            value={data.projectDesc}
            onChange={onChange}
          />

          <label>Education</label>
          <input
            name="education"
            placeholder="Degree, institution, year"
            value={data.education}
            onChange={onChange}
          />
        </>
      ) : (
        <>
          <label>Company Name</label>
          <input
            name="companyName"
            placeholder="Target company name"
            value={data.companyName}
            onChange={onChange}
          />

          <label>Cover Letter Message</label>
          <textarea
            name="coverLetterBody"
            rows="7"
            placeholder="Write your cover letter message..."
            value={data.coverLetterBody}
            onChange={onChange}
          />
        </>
      )}
    </form>
  );
}