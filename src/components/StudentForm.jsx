function StudentForm({ formData, onChange, onSubmit, error }) {
  function handleChange(e) {
    const { name, value } = e.target
    onChange({ ...formData, [name]: value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <div className="card-header">
        <div className="card-icon form-icon">📝</div>
        <div>
          <h2>Add New Student</h2>
          <p>Fill in the details below to register a student</p>
        </div>
      </div>

      {error && (
        <div className="error-message" role="alert">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      <div className="form-group">
        <label htmlFor="rollNumber">Roll Number</label>
        <input
          id="rollNumber"
          name="rollNumber"
          type="text"
          placeholder="e.g. 101"
          value={formData.rollNumber ?? ''}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter full name"
          value={formData.name ?? ''}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="marks">Marks (0–100)</label>
        <input
          id="marks"
          name="marks"
          type="number"
          min="0"
          max="100"
          placeholder="Enter marks"
          value={formData.marks ?? ''}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Add Student
      </button>
    </form>
  )
}

export default StudentForm
