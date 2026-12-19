# Assignment & Review Dashboard
Live demo: https://nitin-joineazy-dashboard-2vcx.netlify.app

## Features
- Student and Professor roles with a mock login
- Two-step submission confirmation and progress tracking
- Create, edit, delete and assign assignments to all or selected students
- Per-student status and class completion progress bars
- Status filter and overdue highlighting
- Responsive layout, data saved in localStorage

## Setup
Needs Node 18+. Run `npm install`, then `npm run dev`. Build with `npm run build`.

## Folder structure
    src/
      components/  Login, StudentView, AdminView, AssignmentForm, Modal, ProgressBar
      data/        seeded users and assignments
      hooks/       useStore (mock API + localStorage)
      App.jsx      session and role routing

## Component architecture
App holds the session and the store. It renders StudentView or AdminView by role.
AdminView uses AssignmentForm; both views share Modal and ProgressBar.

## Design decisions
- One hook owns all data, so it can later be swapped for a real API.
- Submissions are a `{ studentId: timestamp }` map on each assignment.
- Native `<dialog>` handles focus and Escape.
- Saving waits for loading to finish, so stored data isn't overwritten.
- "All students" means the current seeded students.

## Limitations
Mock login only: filtering happens in the browser, so it is not real security.
