import React, { useState } from "react";
import { addStudent, updateStudent } from "../services/studentService";

export default function StudentForm({ selected, setScreen }) {
  const [name, setName] = useState(selected?.name || "");
  const [section, setSection] = useState(selected?.section || "");
  const [marks, setMarks] = useState(selected?.marks ?? "");
  const [grade, setGrade] = useState(selected?.grade || "");
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    if (!name.trim()) { alert("Name is required"); return false; }
    if (!section.trim()) { alert("Section is required"); return false; }
    if (marks === "" || marks === null) { alert("Marks required"); return false; }
    const m = Number(marks);
    if (Number.isNaN(m)) { alert("Marks must be a number"); return false; }
    if (m < 0 || m > 100) { alert("Marks must be between 0 and 100"); return false; }
    if (!grade.trim()) { alert("Grade is required"); return false; }
    return true;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      name: name.trim(),
      section: section.trim(),
      marks: Number(marks),
      grade: grade.trim()
    };

    try {
      setSubmitting(true);
      if (selected && selected.id) {
        await updateStudent(selected.id, payload);
        alert("Student updated — click 'Load Students' to refresh.");
      } else {
        await addStudent(payload);
        alert("Student added — click 'Load Students' to refresh.");
      }
      setScreen("list");
    } catch (err) {
      alert("Save failed: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card card-hero p-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">{selected ? "Edit Student" : "Add Student"}</h5>
        <div className="small text-muted">Fill the form and press Save</div>
      </div>

      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input className="form-control" value={name} onChange={e => setName(e.target.value)} placeholder="Student name" />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Section</label>
            <input className="form-control" value={section} onChange={e => setSection(e.target.value)} placeholder="e.g. A" />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Marks</label>
            <input type="number" className="form-control" value={marks} onChange={e => setMarks(e.target.value)} placeholder="0 - 100" />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Grade</label>
          <input className="form-control" value={grade} onChange={e => setGrade(e.target.value)} placeholder="e.g. A" />
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Saving...
              </>
            ) : (
              <>Save</>
            )}
          </button>

          <button type="button" className="btn btn-outline-secondary" onClick={() => setScreen("list")}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
