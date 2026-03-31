function Preview({ data, onEdit }) {
  return (
    <div className="cv-preview">
      <header className="cv-header">
        <h1>{data.general.name || "-"}</h1>
        <div className="contact-info">
          <span>Email: {data.general.email || "-"}</span>
          <span>Phone: {data.general.phone || "-"}</span>
        </div>
        <h2>{data.general.title || "-"}</h2>
        <p>{data.general.summary || "-"}</p>
        
      </header>

      <section className="cv-section">
        <h3>Education</h3>
        {data.education.map((edu, idx) => (
          <div key={edu.id} className="cv-item">
            <strong>{edu.degree || "-"}</strong> at {edu.school || "-"} (
            {edu.date || "-"}) - CGPA: {edu.cgpa || "-"}
          </div>
        ))}
      </section>

      <section className="cv-section">
        <h3>Experience</h3>
        {data.experience.map((exp, idx) => (
          <div key={exp.id} className="cv-item">
            <strong>{exp.position || "-"}</strong> at {exp.company || "-"} (
            {exp.duration || "-"})
            {exp.description && <p>{exp.description}</p>}
          </div>
        ))}
      </section>

      <section className="cv-section">
        <h3>Projects</h3>
        {data.projects.map((proj, idx) => (
          <div key={proj.id} className="cv-item">
            <strong>{proj.title || "-"}</strong> ({proj.tech || "-"})
            {proj.description && <p>{proj.description}</p>}
          </div>
        ))}
      </section>

      <button className="edit-btn" onClick={onEdit}>
        Edit
      </button>
    </div>
  );
}

export default Preview;