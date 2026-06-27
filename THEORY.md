# Theory Questions — Student Management System

## Question 1: How do you manage form state and the student list without them interfering with each other?

**Difficulty:** When building the form, it is easy to mix up the temporary form inputs with the permanent student records. If both are stored in one object or updated incorrectly, submitting the form might overwrite existing students or fail to reset the inputs after submission.

**Solution:** Use separate `useState` hooks — one for `formData` (current input values) and one for `students` (the list of saved records). On successful submission, append a new student object to the `students` array and reset `formData` back to empty strings. This keeps form input and stored data clearly separated.

---

## Question 2: How do you prevent invalid or empty data from being added to the student list?

**Difficulty:** Without validation, users can submit empty fields, non-numeric marks, or duplicate roll numbers. React will still re-render and add bad data because `useState` updates whatever you pass to `setState`.

**Solution:** Create a `validateForm()` function that runs before adding a student. Check that all fields are non-empty (using `.trim()`), that marks is a valid number between 0 and 100, and that the roll number is not already in the list. If validation fails, set an `error` message and return early without updating `students`. Use conditional rendering (`{error && <p>...</p>}`) to show the message to the user.

---

## Question 3: How do you correctly delete a student record without mutating the original state array?

**Difficulty:** Directly modifying the `students` array (e.g., using `splice` or `delete`) mutates state in place. React relies on immutability to detect changes, so the UI may not re-render after deletion.

**Solution:** Use the functional form of `setStudents` with `filter()` to create a new array that excludes the deleted student:

```javascript
setStudents((prev) => prev.filter((student) => student.id !== id))
```

Each student gets a unique `id` (e.g., `Date.now()`) when created, so deletion targets the correct record even if roll numbers were reused before validation was added.

---

**Submission Date:** 26th June 2026
