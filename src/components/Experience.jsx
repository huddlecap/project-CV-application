function Experience({ formData, setFormData }) {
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
      company: "",
      position: "",
      duration: "",
      description: "",
    };

    setFormData([...formData, newItem]);

    setTimeout(() => {
      document.getElementById(`company-${newItem.id}`)?.focus();
    }, 0);
  };

  const handleDelete = (id) => {
    if (formData.length === 1) return;
    setFormData(formData.filter((item) => item.id !== id));
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h3>Experience</h3>

      {formData.map((exp, index) => (
        <div key={exp.id}>
          <h4>Experience {index + 1}</h4>

          <label>Company</label>
          <input
            id={`company-${exp.id}`}
            name="company"
            value={exp.company}
            onChange={(e) => handleChange(exp.id, e)}
            placeholder="Enter company"
          />

          <label>Position</label>
          <input
            name="position"
            value={exp.position}
            onChange={(e) => handleChange(exp.id, e)}
            placeholder="Enter position"
          />

          <label>Duration</label>
          <input
            name="duration"
            value={exp.duration}
            onChange={(e) => handleChange(exp.id, e)}
            placeholder="Enter duration"
          />

          <label>Description</label>
          <textarea
            name="description"
            value={exp.description}
            onChange={(e) => handleChange(exp.id, e)}
            placeholder="Describe your work"
            rows="3"
          />

          <button type="button" onClick={() => handleDelete(exp.id)}>
            Delete
          </button>
        </div>
      ))}

      <button type="button" onClick={handleAdd}>
        Add Experience
      </button>
    </form>
  );
}

export default Experience;