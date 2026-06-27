import { getGrade, getMarksClass } from '../utils/marks'

function StudentTable({ students, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🎓</div>
        <h2>No Students Yet</h2>
        <p>Use the form on the left to add your first student record.</p>
      </div>
    )
  }

  return (
    <div className="table-wrapper">
      <div className="card-header">
        <div className="card-icon table-icon">📋</div>
        <div>
          <h2>Student Records</h2>
          <p>{students.length} student{students.length !== 1 ? 's' : ''} enrolled</p>
        </div>
      </div>

      <table className="student-table">
        <thead>
          <tr>
            <th>Roll Number</th>
            <th>Name</th>
            <th>Marks</th>
            <th>Grade</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <span className="roll-badge">{student.rollNumber}</span>
              </td>
              <td>
                <span className="student-name">{student.name}</span>
              </td>
              <td>
                <span className={`marks-badge ${getMarksClass(student.marks)}`}>
                  {student.marks}
                </span>
              </td>
              <td>
                <span className={`grade-badge ${getMarksClass(student.marks)}`}>
                  {getGrade(student.marks)}
                </span>
              </td>
              <td>
                <button
                  type="button"
                  className="btn btn-delete"
                  onClick={() => onDelete(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StudentTable
