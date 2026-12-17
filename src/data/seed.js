export const users = [
  { id: 'a1', name: 'Prof. Rao', role: 'admin' },
  { id: 'a2', name: 'Prof. Sen', role: 'admin' },
  { id: 's1', name: 'Aisha', role: 'student' },
  { id: 's2', name: 'Rahul', role: 'student' },
  { id: 's3', name: 'Meera', role: 'student' },
  { id: 's4', name: 'Kabir', role: 'student' },
  { id: 's5', name: 'Divya', role: 'student' },
]
const everyone = ['s1', 's2', 's3', 's4', 's5']
export const seedAssignments = [
  { id: '3', createdBy: 'a1', title: 'React portfolio', description: 'Build a responsive one-page portfolio.',
    due: '2026-12-28', link: 'https://drive.google.com/', assignedTo: everyone, submitted: { s2: '2026-12-16', s3: '2026-12-16' } },
  { id: '4', createdBy: 'a1', title: 'Database design', description: 'Draw an ER diagram for a library system.',
    due: '2026-12-12', link: 'https://drive.google.com/', assignedTo: everyone, submitted: { s1: '2026-12-10', s4: '2026-12-11' } },
  { id: '1', createdBy: 'a1', title: 'Linked list lab', description: 'Implement reversal and cycle detection.',
    due: '2026-12-22', link: 'https://drive.google.com/', assignedTo: everyone, submitted: { s1: '2026-12-15' } },
  { id: '2', createdBy: 'a2', title: 'Regression report', description: 'Fit a line to the dataset and discuss residuals.',
    due: '2026-12-14', link: 'https://drive.google.com/', assignedTo: ['s1', 's2', 's3'], submitted: {} },
]
