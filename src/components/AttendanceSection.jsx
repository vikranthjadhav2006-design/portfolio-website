import { getMarksClass } from '../utils/marks'

function AttendanceSection({ students, attendance, attendanceDate, onAttendanceChange, onDateChange }) {
  const total = students.length
  const statuses = students.map((student) => attendance[student.id] || 'present')
  const presentCount = statuses.filter((s) => s === 'present').length
  const absentCount = statuses.filter((s) => s === 'absent').length
  const lateCount = statuses.filter((s) => s === 'late').length
  const attendancePercent = total > 0 ? Math.round((presentCount / total) * 100) : 0

  return (
    <div className="attendance-wrapper">
      {/* Header */}
      <div className="card-header">
        <div className="card-icon attendance-icon">📅</div>
        <div>
          <h2>Attendance Register</h2>
          <p>Mark daily attendance for all enrolled students</p>
        </div>
      </div>

      {/* Date Picker */}
      <div className="attendance-date-row">
        <label htmlFor="att-date">📆 Date:</label>
        <input
          id="att-date"
          type="date"
          value={attendanceDate}
          onChange={(e) => onDateChange(e.target.value)}
          className="att-date-input"
        />
      </div>

      {/* Summary Cards */}
      <div className="att-summary-grid">
        <div className="att-card att-card--total">
          <span className="att-card-count">{total}</span>
          <span className="att-card-label">Total</span>
        </div>
        <div className="att-card att-card--present">
          <span className="att-card-count">{presentCount}</span>
          <span className="att-card-label">Present</span>
        </div>
        <div className="att-card att-card--absent">
          <span className="att-card-count">{absentCount}</span>
          <span className="att-card-label">Absent</span>
        </div>
        <div className="att-card att-card--late">
          <span className="att-card-count">{lateCount}</span>
          <span className="att-card-label">Late</span>
        </div>
        <div className="att-card att-card--percent">
          <span className="att-card-count">{attendancePercent}%</span>
          <span className="att-card-label">Attendance</span>
        </div>
      </div>

      {/* Progress Bar */}
      {total > 0 && (
        <div className="att-progress-bar-wrapper">
          <div className="att-progress-bar">
            <div
              className="att-progress-fill"
              style={{ width: `${attendancePercent}%` }}
            />
          </div>
          <span className="att-progress-label">{attendancePercent}% class attendance today</span>
        </div>
      )}

      {/* Student Attendance Table */}
      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h2>No Students Enrolled</h2>
          <p>Go to the Students tab and add students to mark attendance.</p>
        </div>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>Roll Number</th>
              <th>Name</th>
              <th>Marks</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => {
              const status = attendance[student.id] || 'present'
              return (
                <tr key={student.id} className={`att-row att-row--${status}`}>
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
                    <div className="att-toggle-group">
                      {['present', 'absent', 'late'].map((s) => (
                        <button
                          key={s}
                          type="button"
                          className={`att-toggle-btn att-toggle-btn--${s}${status === s ? ' att-toggle-btn--selected' : ''}`}
                          onClick={() => onAttendanceChange(student.id, s)}
                        >
                          {s === 'present' && '✅ Present'}
                          {s === 'absent' && '❌ Absent'}
                          {s === 'late' && '⏰ Late'}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default AttendanceSection
