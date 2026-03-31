function GeneralInfo({ formData, setFormData }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h3>General Info</h3>

      <label>Full Name</label>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Enter your name"
      />

      <label>Title</label>
      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="e.g. Frontend Developer"
      />

      <label>Email</label>
      <input
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Enter your email"
      />

      <label>Phone</label>
      <input
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Enter your phone"
      />

      <label>Summary</label>
      <textarea
        name="summary"
        value={formData.summary}
        onChange={handleChange}
        placeholder="Write a short professional summary"
        rows="4"
      />
    </form>
  );
}

export default GeneralInfo;