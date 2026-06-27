import { useState } from 'react'
import StudentForm from './components/StudentForm'
import StudentTable from './components/StudentTable'
import AttendanceSection from './components/AttendanceSection'
import RulesSection from './components/RulesSection'

const EMPTY_FORM = { rollNumber: '', name: '', marks: '' }

function App() {
  const [students, setStudents] = useState([])
  const [formData, setFormData] = useState({ ...EMPTY_FORM })
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('students')
  const [attendanceByDate, setAttendanceByDate] = useState({})
  const [attendanceDate, setAttendanceDate] = useState(
    () => new Date().toISOString().split('T')[0]
  )

  const currentAttendance = attendanceByDate[attendanceDate] || {}

  function validateForm() {
    const roll = String(formData.rollNumber).trim()
    const name = String(formData.name).trim()
    const marksStr = String(formData.marks).trim()

    if (!roll || !name || !marksStr) {
      return 'All fields are required. Please fill in Roll Number, Name, and Marks.'
    }

    const marks = Number(marksStr)
    if (Number.isNaN(marks) || marks < 0 || marks > 100) {
      return 'Marks must be a valid number between 0 and 100.'
    }

    const duplicate = students.some(
      (s) => s.rollNumber.toLowerCase() === roll.toLowerCase()
    )
    if (duplicate) {
      return `Roll Number "${roll}" is already registered.`
    }

    return ''
  }

  function handleAddStudent() {
    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }

    const newStudent = {
      id: Date.now(),
      rollNumber: formData.rollNumber.trim(),
      name: formData.name.trim(),
      marks: Number(formData.marks),
    }

    setStudents((prev) => [...prev, newStudent])
    setAttendanceByDate((prev) => ({
      ...prev,
      [attendanceDate]: {
        ...(prev[attendanceDate] || {}),
        [newStudent.id]: 'present',
      },
    }))
    setFormData({ ...EMPTY_FORM })
    setError('')
  }

  function handleDeleteStudent(id) {
    setStudents((prev) => prev.filter((student) => student.id !== id))
    setAttendanceByDate((prev) => {
      const next = {}
      for (const [date, records] of Object.entries(prev)) {
        next[date] = { ...records }
        delete next[date][id]
      }
      return next
    })
  }

  function handleFormChange(data) {
    setFormData(data)
    if (error) setError('')
  }

  function handleAttendanceChange(studentId, status) {
    setAttendanceByDate((prev) => ({
      ...prev,
      [attendanceDate]: {
        ...(prev[attendanceDate] || {}),
        [studentId]: status,
      },
    }))
  }

  const avgMarks =
    students.length > 0
      ? Math.round(students.reduce((sum, s) => sum + s.marks, 0) / students.length)
      : 0

  const tabs = [
    { id: 'students', label: '👨‍🎓 Students' },
    { id: 'attendance', label: '📅 Attendance' },
    { id: 'rules', label: '📜 Rules' },
  ]

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="navbar-brand">
            <div className="navbar-logo">🎓</div>
            Student Management System
          </div>
          <span className="navbar-tag">React · useState · Components</span>
        </div>
      </nav>

      <div className="page-wrapper">
        <header className="app-header">
          <h1>Student Management System</h1>
          <p className="subtitle">
            Manage student records, track daily attendance, and view school rules — all in one place.
          </p>
        </header>

        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-value">{students.length}</div>
            <div className="stat-label">Total Students</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{avgMarks}</div>
            <div className="stat-label">Average Marks</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {students.filter((s) => s.marks >= 75).length}
            </div>
            <div className="stat-label">Distinction (≥75)</div>
          </div>
        </div>

        <div className="tab-bar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab-btn${activeTab === tab.id ? ' tab-btn--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'students' && (
          <main className="app-main">
            <StudentForm
              formData={formData}
              onChange={handleFormChange}
              onSubmit={handleAddStudent}
              error={error}
            />
            <StudentTable students={students} onDelete={handleDeleteStudent} />
          </main>
        )}

        {activeTab === 'attendance' && (
          <section className="section-card">
            <AttendanceSection
              students={students}
              attendance={currentAttendance}
              attendanceDate={attendanceDate}
              onAttendanceChange={handleAttendanceChange}
              onDateChange={setAttendanceDate}
            />
          </section>
        )}

        {activeTab === 'rules' && (
          <section className="section-card">
            <RulesSection />
          </section>
        )}

        <footer className="app-footer">
          <p>
            <strong>Student Management System</strong> — Built with React components, JSX, props,
            useState, event handling &amp; form validation.
          </p>
        </footer>
      </div>
    </>
  )
}

export default App
