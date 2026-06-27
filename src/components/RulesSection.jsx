const RULES = [
  {
    category: '📚 Academic Rules',
    icon: '📚',
    color: 'blue',
    items: [
      'Students must complete all assignments before the deadline.',
      'A minimum of 75% attendance is required to appear in final examinations.',
      'Copying or plagiarism in any form will result in immediate disqualification.',
      'Students must carry their ID cards and required textbooks every day.',
      'Any academic grievance must be reported to the class teacher within 3 days.',
    ],
  },
  {
    category: '🏫 Conduct & Discipline',
    icon: '🏫',
    color: 'purple',
    items: [
      'Maintain silence and discipline inside classrooms and the library.',
      'Use of mobile phones during class hours is strictly prohibited.',
      'Respect all teachers, staff, and fellow students at all times.',
      'Ragging, bullying, or harassment of any kind will lead to expulsion.',
      'Students are responsible for keeping the school premises clean.',
    ],
  },
  {
    category: '⏰ Attendance & Punctuality',
    icon: '⏰',
    color: 'orange',
    items: [
      'School hours are from 8:00 AM to 3:00 PM, Monday to Saturday.',
      'Students must be seated before the bell rings; late arrivals are marked "Late".',
      'Absence of more than 3 consecutive days requires a written explanation from parents.',
      "Medical leave must be supported by a doctor's certificate upon return.",
      'Habitual late-coming will be reported to parents and may affect grades.',
    ],
  },
  {
    category: '👔 Uniform & Appearance',
    icon: '👔',
    color: 'green',
    items: [
      'Full uniform must be worn on all school days.',
      'Sports uniform is allowed only during Physical Education classes.',
      'Footwear must be clean, black, and closed-toe.',
      'Excessive jewelry, accessories, or heavy make-up is not permitted.',
      'Hair must be neatly groomed; colored or excessively styled hair is not allowed.',
    ],
  },
  {
    category: '💻 Technology & Devices',
    icon: '💻',
    color: 'teal',
    items: [
      'Personal laptops/tablets may only be used when permitted by the teacher.',
      'School computers must be used only for educational purposes.',
      'Sharing login credentials with other students is strictly prohibited.',
      "Any damage to school equipment will be the student's financial responsibility.",
      'Downloading or viewing inappropriate content on school networks is banned.',
    ],
  },
  {
    category: '🏥 Health & Safety',
    icon: '🏥',
    color: 'red',
    items: [
      'Students must inform the school nurse of any health conditions or allergies.',
      'Fighting or physical aggression of any kind will result in suspension.',
      'Fire drill instructions must be followed immediately and without exception.',
      'Bringing any weapon, harmful substance, or controlled item to school is forbidden.',
      'Students must wash hands regularly and follow hygiene guidelines at all times.',
    ],
  },
]

const PENALTY_TABLE = [
  { violation: 'Late arrival (3 times)', consequence: 'Written warning to parents' },
  { violation: 'Copying / Plagiarism', consequence: 'Zero marks + disciplinary note' },
  { violation: 'Mobile phone in class', consequence: 'Phone confiscated for 1 week' },
  { violation: 'Bullying or harassment', consequence: 'Suspension + counselling' },
  { violation: 'Uniform violation (3 times)', consequence: 'Fine + parental notice' },
  { violation: 'Damaging school property', consequence: 'Repair cost + suspension' },
]

function RulesSection() {
  return (
    <div className="rules-wrapper">
      {/* Header */}
      <div className="card-header">
        <div className="card-icon rules-icon">📜</div>
        <div>
          <h2>Rules &amp; Regulations</h2>
          <p>All students must read and adhere to the following rules</p>
        </div>
      </div>

      {/* Important Notice Banner */}
      <div className="rules-banner">
        <span className="rules-banner-icon">⚠️</span>
        <p>
          Violation of any rule may result in disciplinary action. Parents/guardians
          will be notified for repeated or serious offences.
        </p>
      </div>

      {/* Rule Categories */}
      <div className="rules-grid">
        {RULES.map((section) => (
          <div key={section.category} className={`rules-card rules-card--${section.color}`}>
            <div className="rules-card-title">
              <h3>{section.category}</h3>
            </div>
            <ol className="rules-list">
              {section.items.map((rule, idx) => (
                <li key={idx} className="rules-list-item">
                  {rule}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      {/* Penalty Table */}
      <div className="penalty-section">
        <h3 className="penalty-title">⚖️ Consequence Chart</h3>
        <table className="student-table penalty-table">
          <thead>
            <tr>
              <th>Violation</th>
              <th>Consequence</th>
            </tr>
          </thead>
          <tbody>
            {PENALTY_TABLE.map((row, idx) => (
              <tr key={idx}>
                <td>{row.violation}</td>
                <td>
                  <span className="consequence-badge">{row.consequence}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer acknowledgement */}
      <div className="rules-footer">
        <p>
          🖊️ By enrolling in this institution, students and their
          parents/guardians agree to abide by all the above rules and
          regulations.
        </p>
      </div>
    </div>
  )
}

export default RulesSection
