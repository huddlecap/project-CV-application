function Education({ formData, setFormData }) {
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
      school: "",
      degree: "",
      date: "",
      cgpa: "",
    };

    setFormData([...formData, newItem]);

    setTimeout(() => {
      document.getElementById(`school-${newItem.id}`)?.focus();
    }, 0);
  };

  const handleDelete = (id) => {
    if (formData.length === 1) return;
    setFormData(formData.filter((item) => item.id !== id));
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h3>Education</h3>

      {formData.map((edu, index) => (
        <div key={edu.id}>
          <h4>Education {index + 1}</h4>

          <label>School</label>
          <input
            id={`school-${edu.id}`}
            name="school"
            value={edu.school}
            onChange={(e) => handleChange(edu.id, e)}
            placeholder="Enter school"
          />

          <label>Degree</label>
          <input
            name="degree"
            value={edu.degree}
            onChange={(e) => handleChange(edu.id, e)}
            placeholder="Enter degree"
          />

          <label>Date</label>
          <input
            name="date"
            value={edu.date}
            onChange={(e) => handleChange(edu.id, e)}
            placeholder="Enter date"
          />

          <label>CGPA</label>
          <input
            name="cgpa"
            value={edu.cgpa}
            onChange={(e) => handleChange(edu.id, e)}
            placeholder="Enter CGPA"
          />

          <button type="button" onClick={() => handleDelete(edu.id)}>
            Delete
          </button>
        </div>
      ))}

      <button type="button" onClick={handleAdd}>
        Add Education
      </button>
    </form>
  );
}

export default Education;