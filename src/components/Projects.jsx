function Projects({ formData, setFormData }) {
  const handleChange = (id, e) => {
    const { name, value } = e.target;

    const updated = formData.map((item) =>
      item.id === id ? { ...item, [name]: value } : item
    );

    setFormData(updated);
  };

  const handleAdd = () => {
    const newItem = {
      id: Date.now(),
      title: "",
      tech: "",
      description: "",
    };

    setFormData([...formData, newItem]);

    setTimeout(() => {
      document.getElementById(`project-${newItem.id}`)?.focus();
    }, 0);
  };

  const handleDelete = (id) => {
    if (formData.length === 1) return;
    setFormData(formData.filter((item) => item.id !== id));
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h3>Projects</h3>

      {formData.map((proj, index) => (
        <div key={proj.id}>
          <h4>Project {index + 1}</h4>

          <label>Title</label>
          <input
            id={`project-${proj.id}`}
            name="title"
            value={proj.title}
            onChange={(e) => handleChange(proj.id, e)}
            placeholder="Project title"
          />

          <label>Tech Stack</label>
          <input
            name="tech"
            value={proj.tech}
            onChange={(e) => handleChange(proj.id, e)}
            placeholder="Technologies used"
          />

          <label>Description</label>
          <textarea
            name="description"
            value={proj.description}
            onChange={(e) => handleChange(proj.id, e)}
            placeholder="Brief project description"
            rows="3"
          />

          <button type="button" onClick={() => handleDelete(proj.id)}>
            Delete
          </button>
        </div>
      ))}

      <button type="button" onClick={handleAdd}>
        Add Project
      </button>
    </form>
  );
}

export default Projects;