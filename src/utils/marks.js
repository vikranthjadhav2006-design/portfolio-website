export function getMarksClass(marks) {
  if (marks >= 75) return 'marks-high'
  if (marks >= 50) return 'marks-mid'
  return 'marks-low'
}

export function getGrade(marks) {
  if (marks >= 75) return 'A'
  if (marks >= 50) return 'B'
  return 'C'
}
